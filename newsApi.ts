// =============================================
// 📡 News API Utility — NewsAPI.org + GNews
// =============================================

import axios from "axios";
import { Article, SearchFilters, GeoQuery } from "@/types";

const NEWS_API_BASE = "https://newsapi.org/v2";
const GNEWS_BASE = "https://gnews.io/api/v4";

// Article normalize करें (दोनों APIs का format same करें)
function normalizeNewsAPI(raw: any): Article {
  return {
    id: btoa(raw.url || Math.random().toString()),
    title: raw.title || "",
    description: raw.description || "",
    content: raw.content || raw.description || "",
    url: raw.url || "#",
    imageUrl: raw.urlToImage || raw.image,
    source: { name: raw.source?.name || "Unknown" },
    publishedAt: raw.publishedAt || new Date().toISOString(),
    language: "en",
    isBookmarked: false,
  };
}

// ── Top Headlines ──────────────────────────────────
export async function fetchTopHeadlines(category = "general"): Promise<Article[]> {
  try {
    const { data } = await axios.get(`${NEWS_API_BASE}/top-headlines`, {
      params: {
        country: "in",
        category,
        pageSize: 20,
        apiKey: process.env.NEWS_API_KEY,
      },
    });
    return (data.articles || []).map(normalizeNewsAPI);
  } catch (err) {
    console.error("NewsAPI headlines error:", err);
    return [];
  }
}

// ── Search by Query ────────────────────────────────
export async function searchNews(filters: Partial<SearchFilters>): Promise<Article[]> {
  const { query, category, sortBy = "publishedAt" } = filters;

  try {
    const { data } = await axios.get(`${NEWS_API_BASE}/everything`, {
      params: {
        q: query || "India",
        language: "en",
        sortBy,
        pageSize: 20,
        apiKey: process.env.NEWS_API_KEY,
      },
    });
    return (data.articles || []).map(normalizeNewsAPI);
  } catch (err) {
    console.error("NewsAPI search error:", err);
    return [];
  }
}

// ── Geo Search (State / District) ─────────────────
export async function searchNewsByGeo(geo: GeoQuery): Promise<Article[]> {
  // District/State को query में include करें
  const geoQuery = [geo.district, geo.state, "India"]
    .filter(Boolean)
    .join(" ");

  try {
    const { data } = await axios.get(`${NEWS_API_BASE}/everything`, {
      params: {
        q: geoQuery,
        language: "en",
        sortBy: "publishedAt",
        pageSize: 20,
        apiKey: process.env.NEWS_API_KEY,
      },
    });
    return (data.articles || []).map(normalizeNewsAPI);
  } catch (err) {
    console.error("Geo search error:", err);
    return [];
  }
}

// ── Indian States List ─────────────────────────────
export const INDIAN_STATES = [
  "Andhra Pradesh", "Arunachal Pradesh", "Assam", "Bihar",
  "Chhattisgarh", "Goa", "Gujarat", "Haryana", "Himachal Pradesh",
  "Jharkhand", "Karnataka", "Kerala", "Madhya Pradesh", "Maharashtra",
  "Manipur", "Meghalaya", "Mizoram", "Nagaland", "Odisha",
  "Punjab", "Rajasthan", "Sikkim", "Tamil Nadu", "Telangana",
  "Tripura", "Uttar Pradesh", "Uttarakhand", "West Bengal",
  "Delhi", "Jammu & Kashmir", "Ladakh",
];
