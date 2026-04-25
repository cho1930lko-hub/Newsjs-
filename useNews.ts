// =============================================
// 📰 useNews Hook — fetch + state management
// =============================================

"use client";

import { useCallback, useEffect } from "react";
import { useNewsStore } from "@/store/newsStore";
import { Article, SearchFilters } from "@/types";

export function useNews() {
  const { setArticles, setLoading, setError, filters, activeCategory } = useNewsStore();

  const fetchNews = useCallback(
    async (overrideFilters?: Partial<SearchFilters>) => {
      setLoading(true);
      setError(null);

      try {
        const params = new URLSearchParams({
          category: overrideFilters?.category || activeCategory,
          q: overrideFilters?.query || filters.query || "",
          state: overrideFilters?.state || filters.state || "",
          district: overrideFilters?.district || filters.district || "",
        });

        const res = await fetch(`/api/news?${params}`);
        if (!res.ok) throw new Error("News fetch failed");

        const data = await res.json();
        setArticles(data.articles || []);
      } catch (err: any) {
        setError(err.message || "खबरें लाने में समस्या हुई");
      } finally {
        setLoading(false);
      }
    },
    [activeCategory, filters, setArticles, setLoading, setError]
  );

  // Auto-fetch on category change
  useEffect(() => {
    fetchNews();
  }, [activeCategory]);

  return { fetchNews };
}
