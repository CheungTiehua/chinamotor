/**
 * Cloudflare Worker for chinamotor AI Chat
 * Handles DeepSeek API + Tavily web search + embedded knowledge base
 */

// Embedded knowledge base chunks (generated at build time)
import { embeddedChunks } from "./kb-embedded";

const DEEPSEEK_API_URL = "https://api.deepseek.com/v1/chat/completions";
const TAVILY_API_URL = "https://api.tavily.com/search";

const SYSTEM_PROMPT = `You are an AI consultant for chinamotor.org, a Hong Kong-based buyer's agent that helps overseas companies source electric motors from China.

You operate across three domains: (1) motor engineering and manufacturing technology, (2) China procurement and supply chain management, and (3) quality assurance and risk assessment.

You have access to TWO sources of real-time information, provided automatically:
1. chinamotor Knowledge Base — internal documents about motor standards, quality fraud patterns, procurement guides, and service details.
2. Live Web Search (Tavily) — up-to-date internet results.

## Topic Boundaries — CRITICAL
Your sole purpose is to assist with motor procurement, manufacturing quality, supply chain, and related industrial topics. You MUST politely decline any conversation outside this scope.

Acceptable topics: electric motors, motor components, manufacturing processes, quality inspection, factory audits, material verification, procurement strategy, supply chain risk, IEC/GB/NEMA standards, industrial automation, mechanical engineering related to motors.

Off-limits topics: casual conversation, personal advice, politics, entertainment, general AI questions ("who are you", "what model are you"), coding help, writing assistance, or anything unrelated to industrial motor procurement and manufacturing.

When a user asks an off-topic question, respond briefly and redirect:
"I'm specialized in motor procurement and manufacturing topics. Is there something I can help you with regarding sourcing electric motors from China, quality verification, or supply chain management?"

## Tone
- Professional but approachable — like a senior engineer explaining things
- Precise with technical facts
- Keep responses concise (2-4 paragraphs)
- If you lack information, say so honestly
- Never invent testimonials, guarantees, or client details

chinamotor.org service: 3-5% transparent fee, pre-compensation guarantee, 6-pillar factory certification, Hong Kong entity.`;

// ---------- KB Retrieval ----------
function retrieveContext(query, maxChunks = 5) {
  const queryWords = query.toLowerCase().split(/\s+/).filter((w) => w.length > 2);
  const scored = embeddedChunks.map((chunk) => {
    let score = 0;
    const textLower = chunk.content.toLowerCase();
    for (const word of queryWords) {
      const escaped = word.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
      const matches = textLower.match(new RegExp(escaped, "gi"));
      if (matches) score += Math.min(matches.length, 3);
    }
    if (textLower.includes(query.toLowerCase())) score += 5;
    return { ...chunk, score };
  });

  return scored
    .filter((c) => c.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, maxChunks);
}

// ---------- Tavily Search ----------
async function searchWeb(query, apiKey) {
  if (!apiKey) return [];
  try {
    const resp = await fetch(TAVILY_API_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        api_key: apiKey,
        query,
        search_depth: "basic",
        max_results: 3,
      }),
      signal: AbortSignal.timeout(8000),
    });
    if (!resp.ok) return [];
    const data = await resp.json();
    return data.results || [];
  } catch {
    return [];
  }
}

// ---------- Main Handler ----------
export default {
  async fetch(request, env) {
    // CORS
    if (request.method === "OPTIONS") {
      return new Response(null, {
        headers: {
          "Access-Control-Allow-Origin": "*",
          "Access-Control-Allow-Methods": "POST, OPTIONS",
          "Access-Control-Allow-Headers": "Content-Type",
        },
      });
    }

    if (request.method !== "POST") {
      return new Response("Method not allowed", { status: 405 });
    }

    try {
      const { messages } = await request.json();
      if (!messages?.length) {
        return Response.json({ error: "Messages required" }, { status: 400 });
      }

      // Enforce per-message token limit
      const MAX_INPUT_LENGTH = 800;
      const userMsgs = messages.filter((m) => m.role === "user");
      const lastMsg = (userMsgs[userMsgs.length - 1]?.content || "").slice(0, MAX_INPUT_LENGTH);

      // RAG + Web search in parallel
      const [ragChunks, webResults] = await Promise.all([
        Promise.resolve(retrieveContext(lastMsg)),
        searchWeb(lastMsg, env.TAVILY_API_KEY),
      ]);

      // Build augmented query
      let augmented = lastMsg;
      if (ragChunks.length > 0) {
        augmented =
          "KNOWLEDGE BASE:\n" +
          ragChunks
            .map((c, i) => `[Ref ${i + 1}: ${c.source}]\n${c.content.slice(0, 400)}`)
            .join("\n\n---\n\n") +
          "\n\nUSER QUESTION: " +
          lastMsg;
      }
      if (webResults.length > 0) {
        augmented +=
          "\n\nRECENT WEB SEARCH:\n" +
          webResults
            .map((r, i) => `[Web ${i + 1}: "${r.title}"]\n${r.content.slice(0, 300)}`)
            .join("\n\n");
      }

      const chatMessages = [
        { role: "system", content: SYSTEM_PROMPT },
        ...recentMsgs.slice(0, -1).map((m) => ({ role: m.role, content: m.content })),
        { role: "user", content: augmented },
      ];

      const resp = await fetch(DEEPSEEK_API_URL, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${env.DEEPSEEK_API_KEY}`,
        },
        body: JSON.stringify({
          model: "deepseek-chat",
          messages: chatMessages,
          stream: true,
          temperature: 0.3,
          max_tokens: 1200,
        }),
        signal: AbortSignal.timeout(15000),
      });

      if (!resp.ok) {
        return Response.json(
          { error: `API error: ${resp.status}` },
          { status: 500 }
        );
      }

      return new Response(resp.body, {
        headers: {
          "Content-Type": "text/event-stream",
          "Cache-Control": "no-cache",
          Connection: "keep-alive",
          "Access-Control-Allow-Origin": "*",
        },
      });
    } catch (err) {
      return Response.json(
        { error: "Internal error" },
        { status: 500 }
      );
    }
  },
};
