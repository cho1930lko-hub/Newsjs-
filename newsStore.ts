// =============================================
// 🗃️ Zustand Global Store
// =============================================

import { create } from "zustand";
import { Article, SearchFilters, UserPreferences, AgentMessage } from "@/types";

interface NewsStore {
  // ── State ──────────────────────────────────
  articles: Article[];
  bookmarks: Article[];
  agentMessages: AgentMessage[];
  isLoading: boolean;
  isAgentThinking: boolean;
  filters: SearchFilters;
  preferences: UserPreferences;
  activeCategory: string;
  voiceActive: boolean;
  error: string | null;

  // ── Actions ────────────────────────────────
  setArticles: (articles: Article[]) => void;
  setBookmarks: (bookmarks: Article[]) => void;
  toggleBookmark: (article: Article) => void;
  setLoading: (loading: boolean) => void;
  setAgentThinking: (thinking: boolean) => void;
  setFilters: (filters: Partial<SearchFilters>) => void;
  setPreferences: (prefs: Partial<UserPreferences>) => void;
  setActiveCategory: (cat: string) => void;
  setVoiceActive: (active: boolean) => void;
  addAgentMessage: (msg: AgentMessage) => void;
  clearAgentMessages: () => void;
  setError: (err: string | null) => void;
  updateArticle: (id: string, updates: Partial<Article>) => void;
}

export const useNewsStore = create<NewsStore>((set, get) => ({
  // ── Initial State ──────────────────────────
  articles: [],
  bookmarks: [],
  agentMessages: [],
  isLoading: false,
  isAgentThinking: false,
  voiceActive: false,
  error: null,
  activeCategory: "general",

  filters: {
    query: "",
    language: "all",
    sortBy: "publishedAt",
  },

  preferences: {
    language: "hi",
    preferredCategories: ["general", "technology"],
    autoTranslate: true,
    autoSummarize: true,
    darkMode: true,
  },

  // ── Actions ────────────────────────────────
  setArticles: (articles) => set({ articles }),
  setBookmarks: (bookmarks) => set({ bookmarks }),

  toggleBookmark: (article) => {
    const { bookmarks } = get();
    const exists = bookmarks.find((b) => b.id === article.id);
    if (exists) {
      set({ bookmarks: bookmarks.filter((b) => b.id !== article.id) });
    } else {
      set({ bookmarks: [{ ...article, isBookmarked: true }, ...bookmarks] });
    }
    // Update in articles list too
    get().updateArticle(article.id, { isBookmarked: !exists });
  },

  updateArticle: (id, updates) =>
    set((s) => ({
      articles: s.articles.map((a) => (a.id === id ? { ...a, ...updates } : a)),
    })),

  setLoading: (isLoading) => set({ isLoading }),
  setAgentThinking: (isAgentThinking) => set({ isAgentThinking }),
  setFilters: (filters) => set((s) => ({ filters: { ...s.filters, ...filters } })),
  setPreferences: (prefs) =>
    set((s) => ({ preferences: { ...s.preferences, ...prefs } })),
  setActiveCategory: (activeCategory) => set({ activeCategory }),
  setVoiceActive: (voiceActive) => set({ voiceActive }),
  addAgentMessage: (msg) =>
    set((s) => ({ agentMessages: [...s.agentMessages, msg] })),
  clearAgentMessages: () => set({ agentMessages: [] }),
  setError: (error) => set({ error }),
}));
