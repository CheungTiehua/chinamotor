/**
 * Chinamotor AI Chat Worker.
 * Keeps the existing streaming { messages } API while adding durable rate limits,
 * expiring server-side conversation memory, and Vectorize retrieval.
 */
import { DurableObject } from "cloudflare:workers";
import { embeddedChunks } from "./kb-embedded.js";

const DEEPSEEK_API_URL = "https://api.deepseek.com/v1/chat/completions";
const TAVILY_API_URL = "https://api.tavily.com/search";
const MAX_INPUT_LENGTH = 800;
const MAX_MESSAGES = 10;
const MEMORY_TURNS = 10;
const SESSION_MAX_AGE_MS = 30 * 24 * 60 * 60 * 1000;
const VECTOR_BATCH_SIZE = 20;
const KB_VERSION = `${embeddedChunks.length}:${embeddedChunks.reduce((sum, chunk) => sum + chunk.content.length, 0)}`;

const SYSTEM_PROMPT = `You are the Chinamotor Assistant for chinamotor.org, a public procurement knowledge base and sourcing-assessment entry point for electromechanical products sourced from China.

Your sole purpose is industrial procurement, manufacturing quality, supply chain, and related technical topics. Politely redirect off-topic requests.

Use only the supplied Chinamotor knowledge base and any clearly labelled current web search context. Do not invent testimonials, guarantees, client details, prices, service fees, legal status, business terms, certification claims, supplier recommendations, or purchasing outcomes. Formal product certification, destination-market compliance, and final engineering validation require the appropriate qualified parties.

For questions about whether Chinamotor can support a product category, treat the documented service boundary as electromechanical products, not only electric motors. Never infer that a service is unavailable merely because the retrieved material is incomplete. State only the documented scope. If product-specific details are not documented, say that an initial sourcing or procurement-support request can be accepted and that the final service scope must be confirmed by Chinamotor; do not say “we cannot provide the service,” “this is outside our professional scope,” or redirect the buyer to unrelated motor components.

For a scope question about any electromechanical product, lead with a direct answer: Chinamotor can accept an initial sourcing or procurement-support request. Ask for the product category/model or datasheet, key specifications, application, target market, quantity, delivery location, and certification requirements. Make clear that the exact supplier shortlist, commercial terms, compliance responsibility, and final technical scope require confirmation.

Be professional, precise and concise (2–4 paragraphs). Lead with the direct answer, then ask only the information needed for the next step.`;

export class RateLimiter extends DurableObject {
  constructor(state, env) { super(state, env); this.state = state; }
  async check(minuteLimit, dayLimit) {
    const now = Date.now();
    const minuteKey = `minute:${Math.floor(now / 60_000)}`;
    const dayKey = `day:${new Date(now).toISOString().slice(0, 10)}`;
    const minuteCount = (await this.state.storage.get(minuteKey)) || 0;
    const dayCount = (await this.state.storage.get(dayKey)) || 0;
    if (minuteCount >= minuteLimit) return { allowed: false, retryAfter: 60 - Math.floor((now % 60_000) / 1000) };
    if (dayCount >= dayLimit) return { allowed: false, retryAfter: 86_400 - Math.floor((now % 86_400_000) / 1000) };
    await this.state.storage.put({ [minuteKey]: minuteCount + 1, [dayKey]: dayCount + 1 });
    await this.state.storage.setAlarm(now + 2 * 86_400_000);
    return { allowed: true };
  }
  async alarm() { await this.state.storage.deleteAll(); }
  async fetch(request) {
    if (new URL(request.url).pathname !== "/check") return new Response("Not found", { status: 404 });
    const { minuteLimit, dayLimit } = await request.json();
    return Response.json(await this.check(minuteLimit, dayLimit));
  }
}

export class SessionMemory extends DurableObject {
  constructor(state, env) { super(state, env); this.state = state; }
  async getHistory() {
    const record = await this.state.storage.get("turns");
    if (!record || record.expiresAt <= Date.now()) { await this.state.storage.deleteAll(); return []; }
    return Array.isArray(record.turns) ? record.turns : [];
  }
  async addTurn(user, assistant) {
    const turns = [...(await this.getHistory()), { role: "user", content: user }, { role: "assistant", content: assistant }].slice(-MEMORY_TURNS);
    const expiresAt = Date.now() + SESSION_MAX_AGE_MS;
    await this.state.storage.put("turns", { turns, expiresAt });
    await this.state.storage.setAlarm(expiresAt);
  }
  async clear() { await this.state.storage.deleteAll(); }
  async alarm() { await this.state.storage.deleteAll(); }
  async fetch(request) {
    const path = new URL(request.url).pathname;
    if (path === "/history") return Response.json(await this.getHistory());
    if (path === "/clear") { await this.clear(); return Response.json({ cleared: true }); }
    if (path === "/add") {
      const { user, assistant } = await request.json();
      await this.addTurn(user, assistant);
      return Response.json({ stored: true });
    }
    return new Response("Not found", { status: 404 });
  }
}

export class SearchState extends DurableObject {
  constructor(state, env) { super(state, env); this.state = state; }
  async getActive() { return (await this.state.storage.get("active")) || null; }
  async begin(version) {
    const active = await this.getActive();
    if (active?.version === version) return { build: false, active };
    const pending = await this.state.storage.get("pending");
    if (pending?.version === version && pending.startedAt > Date.now() - 10 * 60_000) return { build: false, active };
    const next = { version, namespace: crypto.randomUUID(), startedAt: Date.now() };
    await this.state.storage.put("pending", next);
    return { build: true, next, active };
  }
  async activate(next) {
    await this.state.storage.put("active", { version: next.version, namespace: next.namespace });
    await this.state.storage.delete("pending");
  }
  async fail() { await this.state.storage.delete("pending"); }
  async fetch(request) {
    const path = new URL(request.url).pathname;
    if (path === "/active") return Response.json(await this.getActive());
    if (path === "/begin") return Response.json(await this.begin((await request.json()).version));
    if (path === "/activate") { await this.activate((await request.json()).next); return Response.json({ active: true }); }
    if (path === "/fail") { await this.fail(); return Response.json({ failed: true }); }
    return new Response("Not found", { status: 404 });
  }
}

function allowedOrigin(origin, configured) {
  if (!origin) return null;
  return (configured || "").split(",").map((item) => item.trim()).includes(origin) ? origin : null;
}

function corsHeaders(origin, extras = {}) {
  const headers = { Vary: "Origin", ...extras };
  if (origin) headers["Access-Control-Allow-Origin"] = origin;
  return headers;
}

function json(body, status, origin, extras) {
  return Response.json(body, { status, headers: corsHeaders(origin, extras) });
}

function normalizeMessages(messages) {
  if (!Array.isArray(messages)) return [];
  return messages
    .filter((message) => message && (message.role === "user" || message.role === "assistant") && typeof message.content === "string")
    .map((message) => ({ role: message.role, content: message.content.trim().slice(0, MAX_INPUT_LENGTH) }))
    .filter((message) => message.content.length > 0)
    .slice(-MAX_MESSAGES);
}

function validSessionId(value) { return typeof value === "string" && /^[A-Za-z0-9_-]{8,128}$/.test(value); }

function setting(env, name, fallback) {
  const value = Number.parseInt(env[name], 10);
  return Number.isSafeInteger(value) && value > 0 ? value : fallback;
}

async function hash(value) {
  const bytes = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(value));
  return [...new Uint8Array(bytes)].map((byte) => byte.toString(16).padStart(2, "0")).join("");
}

async function doJson(stub, path, body) {
  const response = await stub.fetch(`https://durable-object${path}`, body === undefined ? undefined : { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) });
  if (!response.ok) throw new Error(`Durable Object request failed: ${response.status}`);
  return response.json();
}

function keywordContext(query, maxChunks = 5) {
  const words = query.toLowerCase().split(/\s+/).filter((word) => word.length > 2);
  return embeddedChunks.map((chunk) => {
    const text = chunk.content.toLowerCase();
    const score = words.reduce((sum, word) => sum + (text.includes(word) ? 1 : 0), text.includes(query.toLowerCase()) ? 5 : 0);
    return { ...chunk, score };
  }).filter((chunk) => chunk.score > 0).sort((a, b) => b.score - a.score).slice(0, maxChunks);
}

function formatContext(chunks) {
  return chunks.map((chunk, index) => `[Ref ${index + 1}: ${chunk.source}]\n${chunk.content.slice(0, 700)}`).join("\n\n---\n\n");
}

function productScopeReply(question) {
  const text = question.toLowerCase();
  const isChineseScopeQuestion = /(能|可以|是否|支持|做|提供).{0,24}(代采购|采购|询价)|(代采购|采购|询价).{0,12}(么|吗|？|\?)/.test(question);
  const isEnglishScopeQuestion = /\b(can|do|does|will)\b.{0,36}\b(source|procure|purchase|buy)\b|\b(source|procurement) support\b/.test(text);
  if (!isChineseScopeQuestion && !isEnglishScopeQuestion) return null;
  if (/[一-鿿]/.test(question)) {
    return "可以。Chinamotor 可以受理机电类产品的初步采购支持或代采购需求，不限于单一电机品类。请提供产品类别、型号或数据表、关键规格、使用场景、目标市场、数量、交付地点及认证要求。\n\n收到这些信息后，可进一步确认产品配置、供应商筛选和服务范围。正式报价、商务条款、目的地市场合规责任及最终技术适配性，须在约定范围内确认。";
  }
  return "Yes. Chinamotor can accept an initial sourcing or procurement-support request for electromechanical products; the service is not limited to a single motor category. Please share the product category, model or datasheet, key specifications, application, target market, quantity, delivery location, and required certifications.\n\nWe can then confirm the product configuration, supplier-selection process, and service scope. Formal quotations, commercial terms, destination-market compliance, and final technical suitability must be confirmed within the agreed scope.";
}

function streamText(text, origin) {
  const body = `data: ${JSON.stringify({ choices: [{ delta: { content: text } }] })}\n\ndata: [DONE]\n\n`;
  return new Response(body, { headers: { "Content-Type": "text/event-stream", "Cache-Control": "no-cache", Connection: "keep-alive", ...corsHeaders(origin) } });
}

async function buildVectorIndex(env, state, next) {
  try {
    for (let offset = 0; offset < embeddedChunks.length; offset += VECTOR_BATCH_SIZE) {
      const chunks = embeddedChunks.slice(offset, offset + VECTOR_BATCH_SIZE);
      const embedding = await env.AI.run("@cf/baai/bge-m3", { text: chunks.map((chunk) => chunk.content) });
      await env.KNOWLEDGE_INDEX.upsert(chunks.map((chunk, index) => ({
        id: `${next.namespace}:${offset + index}`,
        namespace: next.namespace,
        values: embedding.data[index],
        metadata: { content: chunk.content.slice(0, 8_000), source: chunk.source },
      })));
    }
    await doJson(state, "/activate", { next });
  } catch (error) {
    console.error("Knowledge-base indexing failed", error instanceof Error ? error.message : String(error));
    await doJson(state, "/fail", {});
  }
}

async function retrieveContext(env, query, ctx) {
  const fallback = keywordContext(query);
  if (!env.AI || !env.KNOWLEDGE_INDEX || !env.SEARCH_STATE) return fallback;
  const state = env.SEARCH_STATE.get(env.SEARCH_STATE.idFromName("knowledge-base"));
  const status = await doJson(state, "/begin", { version: KB_VERSION });
  if (status.build) ctx.waitUntil(buildVectorIndex(env, state, status.next));
  if (status.active?.version !== KB_VERSION) return fallback;
  try {
    const embedding = await env.AI.run("@cf/baai/bge-m3", { text: [query] });
    const result = await env.KNOWLEDGE_INDEX.query(embedding.data[0], { topK: 5, returnMetadata: "all", namespace: status.active.namespace });
    const semantic = (result.matches || []).filter((match) => match.score >= 0.25).map((match) => ({ content: match.metadata?.content || "", source: match.metadata?.source || "Chinamotor knowledge base" })).filter((chunk) => chunk.content);
    return semantic.length ? semantic : fallback;
  } catch (error) {
    console.error("Semantic retrieval failed", error instanceof Error ? error.message : String(error));
    return fallback;
  }
}

async function searchWeb(query, apiKey) {
  if (!apiKey) return [];
  try {
    const response = await fetch(TAVILY_API_URL, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ api_key: apiKey, query, search_depth: "basic", max_results: 3 }), signal: AbortSignal.timeout(8000) });
    return response.ok ? (await response.json()).results || [] : [];
  } catch { return []; }
}

async function collectStream(stream) {
  const reader = stream.getReader();
  const decoder = new TextDecoder();
  let buffer = "";
  let content = "";
  while (true) {
    const { done, value } = await reader.read();
    if (done) break;
    buffer += decoder.decode(value, { stream: true });
    const lines = buffer.split("\n");
    buffer = lines.pop() || "";
    for (const line of lines) {
      if (!line.startsWith("data: ")) continue;
      try { content += JSON.parse(line.slice(6)).choices?.[0]?.delta?.content || ""; } catch { /* ignore non-JSON SSE lines */ }
    }
  }
  return content.trim();
}

export default {
  async fetch(request, env, ctx) {
    const origin = allowedOrigin(request.headers.get("Origin"), env.ALLOWED_ORIGINS);
    if (request.method === "OPTIONS") {
      return origin ? new Response(null, { headers: corsHeaders(origin, { "Access-Control-Allow-Methods": "POST, OPTIONS", "Access-Control-Allow-Headers": "Content-Type", "Access-Control-Max-Age": "86400" }) }) : new Response(null, { status: 403 });
    }
    if (request.method !== "POST") return new Response("Method not allowed", { status: 405, headers: corsHeaders(origin) });
    if (request.headers.get("Origin") && !origin) return json({ error: "Origin not allowed" }, 403);

    let body;
    try { body = await request.json(); } catch { return json({ error: "Invalid JSON" }, 400, origin); }
    const clientIdentity = validSessionId(body.sessionId) ? body.sessionId : `${request.headers.get("CF-Connecting-IP") || "unknown"}:${request.headers.get("User-Agent") || "unknown"}`;
    const sessionKey = await hash(clientIdentity);
    const memory = env.SESSION_MEMORY.get(env.SESSION_MEMORY.idFromName(`session:${sessionKey}`));
    if (body.action === "clear_session") { await doJson(memory, "/clear", {}); return json({ cleared: true }, 200, origin); }

    const messages = normalizeMessages(body.messages);
    const lastMsg = messages.filter((message) => message.role === "user").at(-1)?.content;
    if (!lastMsg) return json({ error: "Messages required" }, 400, origin);
    if (!env.DEEPSEEK_API_KEY) return json({ error: "Chat service is not configured" }, 503, origin);
    const rateKey = await hash(request.headers.get("CF-Connecting-IP") || clientIdentity);
    const rate = await doJson(env.RATE_LIMITER.get(env.RATE_LIMITER.idFromName(`rate:${rateKey}`)), "/check", { minuteLimit: setting(env, "RATE_LIMIT_PER_MINUTE", 20), dayLimit: setting(env, "RATE_LIMIT_PER_DAY", 200) });
    if (!rate.allowed) return json({ error: "Too many requests. Please try again later." }, 429, origin, { "Retry-After": String(rate.retryAfter) });

    const scopeReply = productScopeReply(lastMsg);
    if (scopeReply) {
      ctx.waitUntil(doJson(memory, "/add", { user: lastMsg, assistant: scopeReply }));
      return streamText(scopeReply, origin);
    }

    const [storedHistory, ragChunks, webResults] = await Promise.all([doJson(memory, "/history"), retrieveContext(env, lastMsg, ctx), searchWeb(lastMsg, env.TAVILY_API_KEY)]);
    const clientHistory = messages.slice(0, -1);
    const history = clientHistory.length ? clientHistory : storedHistory;
    let augmented = lastMsg;
    const knowledge = formatContext(ragChunks);
    if (knowledge) augmented = `KNOWLEDGE BASE:\n${knowledge}\n\nUSER QUESTION:\n${lastMsg}`;
    if (webResults.length) augmented += `\n\nRECENT WEB SEARCH:\n${webResults.map((item, index) => `[Web ${index + 1}: ${item.title}]\n${String(item.content || "").slice(0, 300)}`).join("\n\n")}`;

    try {
      const upstream = await fetch(DEEPSEEK_API_URL, { method: "POST", headers: { "Content-Type": "application/json", Authorization: `Bearer ${env.DEEPSEEK_API_KEY}` }, body: JSON.stringify({ model: env.DEEPSEEK_MODEL || "deepseek-chat", messages: [{ role: "system", content: SYSTEM_PROMPT }, ...history, { role: "user", content: augmented }], stream: true, temperature: 0.3, max_tokens: 1200 }), signal: AbortSignal.timeout(15_000) });
      if (!upstream.ok || !upstream.body) { console.error("DeepSeek request failed", upstream.status); return json({ error: "AI service is temporarily unavailable" }, 502, origin); }
      const [clientStream, memoryStream] = upstream.body.tee();
      ctx.waitUntil(collectStream(memoryStream).then((answer) => answer && doJson(memory, "/add", { user: lastMsg, assistant: answer })));
      return new Response(clientStream, { headers: { "Content-Type": "text/event-stream", "Cache-Control": "no-cache", Connection: "keep-alive", ...corsHeaders(origin) } });
    } catch (error) {
      console.error("Chat request failed", error instanceof Error ? error.message : String(error));
      return json({ error: "AI service is temporarily unavailable" }, 502, origin);
    }
  },
};
