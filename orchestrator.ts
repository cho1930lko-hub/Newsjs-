// =============================================
// 🤖 Agent Orchestrator — ReAct Pattern
// 5 Tools: search, translate, summarize, format_share, geo_search
// =============================================

import { Article, AgentAction, ShareMessage } from "@/types";
import { searchNews, searchNewsByGeo, fetchTopHeadlines } from "../utils/newsApi";
import { translateText } from "../utils/translate";
import { formatAllPlatforms } from "../utils/shareFormatter";

// ── Tool Definitions ───────────────────────────────
export const AGENT_TOOLS = {
  // Tool 1: News Search
  search_news: {
    name: "search_news",
    description: "Search latest news by keyword, category, or topic",
    execute: async (input: string) => {
      return await searchNews({ query: input });
    },
  },

  // Tool 2: Geo Search (State/District)
  geo_search: {
    name: "geo_search",
    description: "Search news for a specific Indian state or district",
    execute: async (input: string) => {
      // Input format: "district:Lucknow" or "state:UP"
      const [type, value] = input.split(":");
      if (type === "district") return await searchNewsByGeo({ district: value });
      if (type === "state") return await searchNewsByGeo({ state: value });
      return await searchNewsByGeo({ state: input });
    },
  },

  // Tool 3: Translate
  translate_text: {
    name: "translate_text",
    description: "Translate text from English to Hindi",
    execute: async (text: string) => {
      return await translateText(text, "hi");
    },
  },

  // Tool 4: Summarize (uses OpenAI)
  summarize: {
    name: "summarize",
    description: "Generate a 2-3 line summary of a news article",
    execute: async (content: string) => {
      // OpenAI call via /api/agent
      return `${content.slice(0, 150)}...`;  // Fallback — implement with OpenAI
    },
  },

  // Tool 5: Format Share Message
  format_share: {
    name: "format_share",
    description: "Format article for beautiful sharing on WhatsApp/Telegram/Twitter",
    execute: async (article: Article): Promise<ShareMessage> => {
      return await formatAllPlatforms(article);
    },
  },
};

// ── Intent Parser ──────────────────────────────────
// User की query से intent समझें
export function parseIntent(query: string): {
  tool: keyof typeof AGENT_TOOLS;
  input: string;
} {
  const q = query.toLowerCase();

  // Geo search patterns
  if (q.includes(" में ") || q.includes(" की खबर") || q.includes(" news")) {
    const stateMatch = INDIAN_STATE_KEYWORDS.find((s) =>
      q.includes(s.toLowerCase())
    );
    if (stateMatch) return { tool: "geo_search", input: `state:${stateMatch}` };
  }

  // Translation
  if (q.includes("hindi") || q.includes("हिंदी") || q.includes("translate")) {
    return { tool: "translate_text", input: query };
  }

  // Share
  if (q.includes("share") || q.includes("शेयर") || q.includes("whatsapp")) {
    return { tool: "format_share", input: query };
  }

  // Default: search
  return { tool: "search_news", input: query };
}

const INDIAN_STATE_KEYWORDS = [
  "Delhi", "Mumbai", "Bangalore", "Chennai", "Hyderabad",
  "Kolkata", "Pune", "Uttar Pradesh", "UP", "Maharashtra",
  "Gujarat", "Rajasthan", "Bihar", "Karnataka", "Tamil Nadu",
  "Kerala", "Madhya Pradesh", "West Bengal", "Punjab", "Haryana",
];
