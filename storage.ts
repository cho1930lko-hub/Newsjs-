// =============================================
// 💾 Local Storage — Bookmarks & History
// =============================================

import { Article } from "@/types";

const BOOKMARKS_KEY = "newsagent_bookmarks";
const HISTORY_KEY = "newsagent_history";
const PREFS_KEY = "newsagent_prefs";

// ── Bookmarks ──────────────────────────────────────
export function getBookmarks(): Article[] {
  if (typeof window === "undefined") return [];
  try {
    return JSON.parse(localStorage.getItem(BOOKMARKS_KEY) || "[]");
  } catch { return []; }
}

export function addBookmark(article: Article): void {
  const bookmarks = getBookmarks();
  const exists = bookmarks.find((b) => b.id === article.id);
  if (!exists) {
    bookmarks.unshift({ ...article, isBookmarked: true });
    localStorage.setItem(BOOKMARKS_KEY, JSON.stringify(bookmarks.slice(0, 100)));
  }
}

export function removeBookmark(articleId: string): void {
  const bookmarks = getBookmarks().filter((b) => b.id !== articleId);
  localStorage.setItem(BOOKMARKS_KEY, JSON.stringify(bookmarks));
}

export function isBookmarked(articleId: string): boolean {
  return getBookmarks().some((b) => b.id === articleId);
}

export function toggleBookmark(article: Article): boolean {
  if (isBookmarked(article.id)) {
    removeBookmark(article.id);
    return false;
  } else {
    addBookmark(article);
    return true;
  }
}

// ── Reading History ────────────────────────────────
export function addToHistory(article: Article): void {
  if (typeof window === "undefined") return;
  try {
    const history = JSON.parse(localStorage.getItem(HISTORY_KEY) || "[]");
    const filtered = history.filter((h: Article) => h.id !== article.id);
    filtered.unshift({ ...article, readAt: new Date().toISOString() });
    localStorage.setItem(HISTORY_KEY, JSON.stringify(filtered.slice(0, 50)));
  } catch { }
}

export function getHistory(): Article[] {
  if (typeof window === "undefined") return [];
  try {
    return JSON.parse(localStorage.getItem(HISTORY_KEY) || "[]");
  } catch { return []; }
}

// ── User Preferences ───────────────────────────────
export function getPrefs(): any {
  if (typeof window === "undefined") return {};
  try {
    return JSON.parse(localStorage.getItem(PREFS_KEY) || "{}");
  } catch { return {}; }
}

export function savePrefs(prefs: any): void {
  localStorage.setItem(PREFS_KEY, JSON.stringify({ ...getPrefs(), ...prefs }));
}
