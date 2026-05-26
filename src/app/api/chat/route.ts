import { NextRequest } from "next/server";
import { retrieveContext, buildAugmentedPrompt } from "@/lib/rag/retriever";
import { searchWeb, formatWebResults } from "@/lib/rag/tavily";
import { SYSTEM_PROMPT } from "@/lib/rag/system-prompt";

const DEEPSEEK_API_URL = "https://api.deepseek.com/v1/chat/completions";
const API_TIMEOUT = 15000;
const RATE_LIMIT_WINDOW = 60_000; // 1 minute
const RATE_LIMIT_MAX = 20; // requests per window

// Simple in-memory rate limiter
const rateLimitMap = new Map<string, { count: number; resetAt: number }>();

function checkRateLimit(ip: string): boolean {
  const now = Date.now();
  const entry = rateLimitMap.get(ip);

  if (!entry || now > entry.resetAt) {
    rateLimitMap.set(ip, { count: 1, resetAt: now + RATE_LIMIT_WINDOW });
    return true;
  }

  if (entry.count >= RATE_LIMIT_MAX) return false;

  entry.count++;
  return true;
}

export const runtime = "edge";

export async function POST(req: NextRequest) {
  try {
    // Rate limit check
    const ip =
      req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
      req.headers.get("x-real-ip") ||
      "unknown";
    if (!checkRateLimit(ip)) {
      return Response.json(
        { error: "Too many requests. Please wait a moment." },
        { status: 429 }
      );
    }

    const { messages } = await req.json();

    if (!messages || !Array.isArray(messages) || messages.length === 0) {
      return Response.json({ error: "Messages required" }, { status: 400 });
    }

    const apiKey = process.env.DEEPSEEK_API_KEY;
    if (!apiKey) {
      return Response.json(
        { error: "API key not configured" },
        { status: 500 }
      );
    }

    interface ChatMessage {
      role: string;
      content: string;
    }
    const msgs = messages as ChatMessage[];
    // Keep only last 15 messages to stay within context window
    const recentMsgs = msgs.slice(-15);
    const userMessages = recentMsgs.filter((m) => m.role === "user");
    const lastUserMessage =
      userMessages[userMessages.length - 1]?.content || "";

    // RAG + Web search in parallel with timeout
    const [contextChunks, webResults] = await Promise.all([
      Promise.resolve(retrieveContext(lastUserMessage)),
      searchWeb(lastUserMessage),
    ]);

    let augmentedQuery = buildAugmentedPrompt(lastUserMessage, contextChunks);

    if (webResults.length > 0) {
      const webText = formatWebResults(webResults);
      augmentedQuery += `\n\n---\n\nRECENT WEB SEARCH RESULTS (use these for current/up-to-date information):\n${webText}`;
    }

    const augmentedMessages = [
      { role: "system", content: SYSTEM_PROMPT },
      ...recentMsgs
        .slice(0, -1)
        .map((m) => ({ role: m.role, content: m.content })),
      { role: "user", content: augmentedQuery },
    ];

    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), API_TIMEOUT);

    const response = await fetch(DEEPSEEK_API_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        model: "deepseek-chat",
        messages: augmentedMessages,
        stream: true,
        temperature: 0.3,
        max_tokens: 1200,
      }),
      signal: controller.signal,
    });

    clearTimeout(timeoutId);

    if (!response.ok) {
      const errorText = await response.text();
      console.error("DeepSeek API error:", response.status, errorText);
      return Response.json(
        { error: `DeepSeek API error: ${response.status}` },
        { status: 500 }
      );
    }

    return new Response(response.body, {
      headers: {
        "Content-Type": "text/event-stream",
        "Cache-Control": "no-cache",
        Connection: "keep-alive",
      },
    });
  } catch (error) {
    if (error instanceof DOMException && error.name === "AbortError") {
      return Response.json(
        { error: "Request timed out. Please try again." },
        { status: 504 }
      );
    }
    console.error("Chat API error:", error);
    return Response.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
