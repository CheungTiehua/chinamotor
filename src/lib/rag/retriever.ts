import { embeddedChunks } from "./kb-embedded";

interface KBEntry {
  content: string;
  source: string;
}

interface Chunk extends KBEntry {
  score: number;
}

let cachedChunks: Chunk[] | null = null;

function getAllChunks(): Chunk[] {
  if (cachedChunks) return cachedChunks;

  cachedChunks = embeddedChunks.map((c) => ({ ...c, score: 0 }));
  return cachedChunks;
}

// Invalidate cache — call this if you dynamically load new KB data
export function invalidateKB() {
  cachedChunks = null;
}

// Simple relevance scoring: count overlapping significant words
function relevanceScore(query: string, text: string): number {
  const queryWords = query
    .toLowerCase()
    .split(/\s+/)
    .filter((w) => w.length > 2);

  const textLower = text.toLowerCase();
  let score = 0;

  for (const word of queryWords) {
    const escaped = word.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    const regex = new RegExp(escaped, "gi");
    const matches = textLower.match(regex);
    if (matches) {
      score += Math.min(matches.length, 3);
    }
  }

  if (textLower.includes(query.toLowerCase())) {
    score += 5;
  }

  return score;
}

export function retrieveContext(query: string, maxChunks = 5): Chunk[] {
  const chunks = getAllChunks();

  const scored = chunks.map((chunk) => ({
    ...chunk,
    score: relevanceScore(query, chunk.content),
  }));

  const relevant = scored
    .filter((c) => c.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, maxChunks);

  return relevant;
}

export function buildAugmentedPrompt(
  query: string,
  contextChunks: Chunk[]
): string {
  if (contextChunks.length === 0) return query;

  const contextText = contextChunks
    .map(
      (c, i) =>
        `[Reference ${i + 1} — from "${c.source}"]\n${c.content.slice(0, 400)}`
    )
    .join("\n\n---\n\n");

  return `The following information is from chinamotor.org's knowledge base. Use it to inform your answer, but explain in your own words. Cite specific details when relevant.

KNOWLEDGE BASE:
${contextText}

USER QUESTION: ${query}`;
}
