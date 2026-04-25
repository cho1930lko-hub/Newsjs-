// =============================================
// 🗞️ News Agent Pro — TypeScript Types
// =============================================

export interface Article {
  id: string;
  title: string;
  description: string;
  content: string;
  url: string;
  imageUrl?: string;
  source: { name: string; url?: string };
  publishedAt: string;
  category?: NewsCategory;
  language: string;
  // AI-generated fields
  summary?: string;           // LLM 2-3 line summary
  translatedTitle?: string;   // Hindi translation
  translatedDesc?: string;
  formattedShare?: ShareMessage; // AI formatted share message
  isBookmarked?: boolean;
}

export type NewsCategory =
  | "general" | "technology" | "business"
  | "sports" | "health" | "entertainment"
  | "science" | "politics" | "local";

// Geo search
export interface GeoQuery {
  district?: string;  // e.g. "Lucknow"
  state?: string;     // e.g. "Uttar Pradesh"
  coordinates?: { lat: number; lng: number };
}

// Agent
export interface AgentAction {
  tool: AgentTool;
  input: string;
  output?: string;
  status: "pending" | "running" | "done" | "error";
  timestamp: Date;
}

export type AgentTool =
  | "search_news"
  | "translate_text"
  | "summarize"
  | "format_share"
  | "recommend"
  | "geo_search";

export interface AgentMessage {
  id: string;
  role: "user" | "assistant";
  content: string;
  actions?: AgentAction[];
  articles?: Article[];
  timestamp: Date;
}

// Share
export interface ShareMessage {
  whatsapp: string;   // Emoji-rich Hindi formatted
  telegram: string;
  twitter: string;    // Short with hashtags
  plain: string;      // Clean copy
}

export interface SharePlatform {
  id: "whatsapp" | "telegram" | "twitter" | "copy";
  label: string;
  icon: string;
  color: string;
  getUrl: (message: string, articleUrl: string) => string;
}

// User
export interface UserPreferences {
  language: "hi" | "en";
  preferredCategories: NewsCategory[];
  preferredState?: string;
  preferredDistrict?: string;
  autoTranslate: boolean;
  autoSummarize: boolean;
  darkMode: boolean;
}

export interface SearchFilters {
  query: string;
  category?: NewsCategory;
  state?: string;
  district?: string;
  language: "hi" | "en" | "all";
  sortBy: "publishedAt" | "relevancy" | "popularity";
  fromDate?: string;
}
