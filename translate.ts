// =============================================
// 🌐 Translation Utility — Google Translate API
// =============================================

const TRANSLATE_BASE = "https://translation.googleapis.com/language/translate/v2";

// ── Translate single text ──────────────────────────
export async function translateText(
  text: string,
  targetLang: "hi" | "en" = "hi"
): Promise<string> {
  if (!text || text.trim() === "") return text;

  try {
    const res = await fetch(`${TRANSLATE_BASE}?key=${process.env.GOOGLE_TRANSLATE_API_KEY}`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ q: text, target: targetLang, format: "text" }),
    });
    const data = await res.json();
    return data?.data?.translations?.[0]?.translatedText || text;
  } catch (err) {
    console.error("Translation error:", err);
    return text; // fallback — original text return करें
  }
}

// ── Detect language ────────────────────────────────
export async function detectLanguage(text: string): Promise<string> {
  try {
    const res = await fetch(
      `https://translation.googleapis.com/language/translate/v2/detect?key=${process.env.GOOGLE_TRANSLATE_API_KEY}`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ q: text }),
      }
    );
    const data = await res.json();
    return data?.data?.detections?.[0]?.[0]?.language || "en";
  } catch {
    return "en";
  }
}

// ── Translate full article (title + description) ──
export async function translateArticle(article: any): Promise<any> {
  const [translatedTitle, translatedDesc] = await Promise.all([
    translateText(article.title, "hi"),
    translateText(article.description, "hi"),
  ]);
  return { ...article, translatedTitle, translatedDesc };
}
