import test from "node:test";
import assert from "node:assert/strict";
import worker, { RateLimiter, SearchState, SessionMemory } from "./chat.js";

function state() {
  const data = new Map();
  return { storage: { get: async (key) => data.get(key), put: async (key, value) => { if (typeof key === "object") Object.entries(key).forEach(([name, item]) => data.set(name, item)); else data.set(key, value); }, delete: async (key) => data.delete(key), deleteAll: async () => data.clear(), setAlarm: async () => {} } };
}
function namespace(Class) {
  const objects = new Map();
  return { idFromName: (name) => name, get: (id) => {
    if (!objects.has(id)) objects.set(id, new Class(state()));
    const instance = objects.get(id);
    return { fetch: (url, init) => instance.fetch(new Request(url, init)) };
  } };
}
function environment(overrides = {}) {
  return { DEEPSEEK_API_KEY: "test", ALLOWED_ORIGINS: "https://chinamotor.org", RATE_LIMIT_PER_MINUTE: "20", RATE_LIMIT_PER_DAY: "200", RATE_LIMITER: namespace(RateLimiter), SESSION_MEMORY: namespace(SessionMemory), ...overrides };
}
function context() { const pending = []; return { pending, waitUntil: (promise) => pending.push(promise) }; }
function request(body, origin = "https://chinamotor.org") { return new Request("https://worker.test", { method: "POST", headers: { Origin: origin, "Content-Type": "application/json", "CF-Connecting-IP": "203.0.113.9", "User-Agent": "test" }, body: JSON.stringify(body) }); }
function sse(answer = "Test answer") {
  const data = `data: ${JSON.stringify({ choices: [{ delta: { content: answer } }] })}\n\ndata: [DONE]\n\n`;
  return new Response(new TextEncoder().encode(data), { status: 200 });
}

test("keeps the existing SSE protocol and persists an answer", async () => {
  const env = environment();
  const ctx = context();
  const calls = [];
  const originalFetch = globalThis.fetch;
  globalThis.fetch = async (_url, options) => { calls.push(JSON.parse(options.body)); return sse("Persisted answer"); };
  try {
    const first = await worker.fetch(request({ sessionId: "visitor-session_123", messages: [{ role: "user", content: "What risks matter?" }] }), env, ctx);
    assert.match(await first.text(), /Persisted answer/);
    await Promise.all(ctx.pending);
    const nextCtx = context();
    const second = await worker.fetch(request({ sessionId: "visitor-session_123", messages: [{ role: "user", content: "What did you just say?" }] }), env, nextCtx);
    await second.text();
    assert.equal(calls[1].messages.some((item) => item.content === "Persisted answer"), true);
  } finally { globalThis.fetch = originalFetch; }
});

test("answers any electromechanical procurement scope from the confirmed internal policy", async () => {
  const env = environment();
  const ctx = context();
  const calls = [];
  const originalFetch = globalThis.fetch;
  globalThis.fetch = async (_url, options) => { calls.push(JSON.parse(options.body)); return sse("Initial assessment accepted"); };
  try {
    const response = await worker.fetch(request({ sessionId: "electromechanical_123", messages: [{ role: "user", content: "柴油发电机组能代采购么" }] }), env, ctx);
    const body = await response.text();
    assert.match(body, /可以。Chinamotor 可以受理机电类产品/);
    assert.doesNotMatch(body, /柴油发电机组的初步采购/);
    assert.equal(calls.length, 0);
    await Promise.all(ctx.pending);
  } finally { globalThis.fetch = originalFetch; }
});

test("gives the model a non-rejecting policy for ordinary electromechanical questions", async () => {
  const env = environment();
  const ctx = context();
  const calls = [];
  const originalFetch = globalThis.fetch;
  globalThis.fetch = async (_url, options) => { calls.push(JSON.parse(options.body)); return sse("Assessment needed"); };
  try {
    const response = await worker.fetch(request({ sessionId: "scope-policy_123", messages: [{ role: "user", content: "How should I assess an electromechanical product not listed here?" }] }), env, ctx);
    await response.text();
    const system = calls[0].messages.find((message) => message.role === "system").content;
    assert.match(system, /Never infer that a service is unavailable merely because the retrieved material is incomplete/);
  } finally { globalThis.fetch = originalFetch; }
});

test("rejects an unapproved browser origin", async () => {
  const response = await worker.fetch(request({ messages: [{ role: "user", content: "hello" }] }, "https://other.example"), environment(), context());
  assert.equal(response.status, 403);
});

test("limits a caller and lets it clear its own stored memory", async () => {
  const env = environment({ RATE_LIMIT_PER_MINUTE: "1" });
  const originalFetch = globalThis.fetch;
  globalThis.fetch = async () => sse();
  try {
    await worker.fetch(request({ sessionId: "visitor-session_456", messages: [{ role: "user", content: "one" }] }), env, context());
    const blocked = await worker.fetch(request({ sessionId: "visitor-session_456", messages: [{ role: "user", content: "two" }] }), env, context());
    assert.equal(blocked.status, 429);
    const cleared = await worker.fetch(request({ action: "clear_session", sessionId: "visitor-session_456" }), env, context());
    assert.equal(cleared.status, 200);
  } finally { globalThis.fetch = originalFetch; }
});

test("builds then queries a versioned Vectorize namespace", async () => {
  const vectors = [];
  const env = environment({ SEARCH_STATE: namespace(SearchState), AI: { run: async (_model, { text }) => ({ data: text.map(() => Array.from({ length: 1024 }, () => 0.01)) }) }, KNOWLEDGE_INDEX: { upsert: async (batch) => vectors.push(...batch), query: async (_vector, options) => ({ matches: vectors.filter((vector) => vector.namespace === options.namespace).map((vector) => ({ score: 0.9, metadata: vector.metadata })) }) } });
  const originalFetch = globalThis.fetch;
  globalThis.fetch = async () => sse();
  try {
    const firstCtx = context();
    const first = await worker.fetch(request({ sessionId: "visitor-session_789", messages: [{ role: "user", content: "motor procurement" }] }), env, firstCtx);
    await first.text();
    await Promise.all(firstCtx.pending);
    assert.ok(vectors.length > 0);
    const second = await worker.fetch(request({ sessionId: "another-session_789", messages: [{ role: "user", content: "motor procurement" }] }), env, context());
    assert.equal(second.status, 200);
  } finally { globalThis.fetch = originalFetch; }
});
