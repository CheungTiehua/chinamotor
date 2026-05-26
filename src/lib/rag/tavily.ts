const TAVILY_API_URL = "https://api.tavily.com/search";
const TAVILY_TIMEOUT = 8000;

interface TavilyResult {
  title: string;
  url: string;
  content: string;
  score: number;
}

export async function searchWeb(query: string): Promise<TavilyResult[]> {
  const apiKey = process.env.TAVILY_API_KEY;
  if (!apiKey) {
    console.warn("TAVILY_API_KEY not configured, skipping web search");
    return [];
  }

  try {
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), TAVILY_TIMEOUT);

    const response = await fetch(TAVILY_API_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        api_key: apiKey,
        query,
        search_depth: "basic",
        max_results: 3,
        include_answer: false,
      }),
      signal: controller.signal,
    });

    clearTimeout(timeoutId);

    if (!response.ok) {
      console.error("Tavily search error:", response.status);
      return [];
    }

    const data = await response.json();
    return data.results || [];
  } catch (error) {
    if (error instanceof DOMException && error.name === "AbortError") {
      console.warn("Tavily search timed out");
    } else {
      console.error("Tavily search failed:", error);
    }
    return [];
  }
}

export function formatWebResults(results: TavilyResult[]): string {
  if (results.length === 0) return "";

  return results
    .map(
      (r, i) =>
        `[Web Result ${i + 1}: "${r.title}" (${r.url})]\n${r.content.slice(0, 400)}`
    )
    .join("\n\n---\n\n");
}
