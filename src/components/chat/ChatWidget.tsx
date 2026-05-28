"use client";

import { useState, useRef, useEffect, useCallback } from "react";

interface Message {
  id: string;
  role: "user" | "assistant";
  content: string;
}

const MAX_INPUT_CHARS = 800;
const CHAT_ENDPOINT = "https://chinamotor-chat.chinamotor-org.workers.dev";
const WELCOME_MESSAGE =
  "Hello. I can help you review motor sourcing questions, supplier information, sample-to-production consistency, and pre-shipment risk points before a purchasing decision is made. I do not recommend specific suppliers or provide formal certification advice.";

let msgCounter = 0;
function nextId() {
  return `msg-${++msgCounter}-${Date.now()}`;
}

export default function ChatWidget() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    { id: nextId(), role: "assistant", content: WELCOME_MESSAGE },
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [streaming, setStreaming] = useState("");
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const scrollToBottom = useCallback(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, []);

  useEffect(() => {
    scrollToBottom();
  }, [messages, streaming, scrollToBottom]);

  useEffect(() => {
    if (open) inputRef.current?.focus();
  }, [open]);

  const handleSend = async () => {
    const trimmed = input.trim().slice(0, MAX_INPUT_CHARS);
    if (!trimmed || loading) return;

    const userMsg: Message = { id: nextId(), role: "user", content: trimmed };
    const newMessages: Message[] = [...messages, userMsg].slice(-10);
    setMessages(newMessages);
    setInput("");
    setLoading(true);
    setStreaming("");

    try {
      const response = await fetch(CHAT_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          messages: newMessages.map((m) => ({ role: m.role, content: m.content.slice(0, MAX_INPUT_CHARS) })),
        }),
      });

      if (!response.ok) {
        const errData = await response.json().catch(() => ({}));
        const errMsg =
          response.status === 429
            ? "Too many requests. Please wait a moment and try again."
            : errData.error || `API error: ${response.status}`;
        throw new Error(errMsg);
      }

      const reader = response.body?.getReader();
      if (!reader) throw new Error("No response body");

      const decoder = new TextDecoder();
      let fullContent = "";
      let buffer = "";

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;

        buffer += decoder.decode(value, { stream: true });
        const lines = buffer.split("\n");
        buffer = lines.pop() || "";

        for (const line of lines) {
          const trimmedLine = line.trim();
          if (!trimmedLine || !trimmedLine.startsWith("data: ")) continue;

          const data = trimmedLine.slice(6);
          if (data === "[DONE]") continue;

          try {
            const parsed = JSON.parse(data);
            const content = parsed.choices?.[0]?.delta?.content || "";
            fullContent += content;
            setStreaming(fullContent);
          } catch {
            // Skip malformed JSON lines
          }
        }
      }

      const finalContent = fullContent || "I did not receive a usable answer. Please try again with a narrower sourcing question.";
      const assistantMsg: Message = { id: nextId(), role: "assistant", content: finalContent };
      setMessages((prev) => [...prev, assistantMsg].slice(-10));
      setStreaming("");
    } catch (error) {
      const errMessage =
        error instanceof Error
          ? error.message
          : "The assistant is temporarily unavailable. Please email contact@chinamotor.org for sourcing assessment requests.";
      const assistantMsg: Message = { id: nextId(), role: "assistant", content: errMessage };
      setMessages((prev) => [...prev, assistantMsg].slice(-10));
    } finally {
      setLoading(false);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <>
      <button
        onClick={() => setOpen(!open)}
        className="fixed bottom-6 right-6 z-50 w-14 h-14 rounded-full bg-brand-accent text-white shadow-lg hover:bg-brand-accent/90 transition-all flex items-center justify-center"
        aria-label={open ? "Close chat" : "Open chat"}
      >
        {open ? (
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M18 6L6 18M6 6l12 12" />
          </svg>
        ) : (
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M21 15a2 2 0 01-2 2H7l-4 4V5a2 2 0 012-2h14a2 2 0 012 2z" />
          </svg>
        )}
      </button>

      {open && (
        <div className="fixed bottom-24 right-6 z-50 w-[380px] max-w-[calc(100vw-3rem)] h-[560px] max-h-[calc(100vh-8rem)] bg-white rounded-2xl shadow-2xl border border-gray-200 flex flex-col overflow-hidden">
          <div className="bg-brand-dark text-white px-5 py-4 flex items-start justify-between shrink-0">
            <div>
              <h3 className="font-semibold text-sm">Chinamotor Assistant</h3>
              <p className="text-xs text-gray-400">Motor sourcing and verification questions</p>
            </div>
            <button onClick={() => setOpen(false)} className="text-gray-400 hover:text-white transition-colors" aria-label="Close chat">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M18 6L6 18M6 6l12 12" />
              </svg>
            </button>
          </div>

          <div className="flex-1 overflow-y-auto px-4 py-4 space-y-4">
            {messages.map((msg) => (
              <div key={msg.id} className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}>
                <div className={`max-w-[85%] rounded-2xl px-4 py-2.5 text-sm leading-relaxed whitespace-pre-wrap ${msg.role === "user" ? "bg-brand-accent text-white rounded-br-md" : "bg-gray-100 text-brand-body rounded-bl-md"}`}>
                  {msg.content}
                </div>
              </div>
            ))}

            {streaming && (
              <div className="flex justify-start">
                <div className="max-w-[85%] rounded-2xl px-4 py-2.5 text-sm leading-relaxed bg-gray-100 text-brand-body rounded-bl-md whitespace-pre-wrap">
                  {streaming}
                  <span className="inline-block w-1.5 h-4 bg-brand-accent ml-0.5 animate-pulse align-middle" />
                </div>
              </div>
            )}

            {loading && !streaming && (
              <div className="flex justify-start">
                <div className="bg-gray-100 rounded-2xl rounded-bl-md px-4 py-3">
                  <div className="flex gap-1.5">
                    <span className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: "0ms" }} />
                    <span className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: "150ms" }} />
                    <span className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: "300ms" }} />
                  </div>
                </div>
              </div>
            )}

            <div ref={messagesEndRef} />
          </div>

          <div className="border-t border-gray-200 px-4 py-3 shrink-0">
            <p className="mb-2 text-[11px] leading-relaxed text-gray-500">
              General sourcing information only. No supplier recommendation, formal certification advice, legal advice, or guarantee of outcome.
            </p>
            <div className="flex gap-2">
              <input
                ref={inputRef}
                type="text"
                value={input}
                maxLength={MAX_INPUT_CHARS}
                onChange={(e) => setInput(e.target.value.slice(0, MAX_INPUT_CHARS))}
                onKeyDown={handleKeyDown}
                placeholder="Ask about motor sourcing risks..."
                disabled={loading}
                className="flex-1 border border-gray-200 rounded-xl px-3 py-2 text-sm focus:outline-none focus:border-brand-accent transition-colors disabled:opacity-50"
              />
              <button onClick={handleSend} disabled={loading || !input.trim()} className="bg-brand-accent text-white rounded-xl px-4 py-2 text-sm font-medium hover:bg-brand-accent/90 transition-colors disabled:opacity-50 shrink-0">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M22 2L11 13M22 2l-7 20-4-9-9-4 20-7z" />
                </svg>
              </button>
            </div>
            <p className="mt-1 text-right text-[10px] text-gray-400">{input.length} / {MAX_INPUT_CHARS}</p>
          </div>
        </div>
      )}
    </>
  );
}
