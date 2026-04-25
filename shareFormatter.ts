// =============================================
// 🤖 AI Share Formatter Agent
// Beautiful emoji-rich Hindi messages for sharing
// =============================================

import { Article, ShareMessage } from "@/types";
import { translateText } from "./translate";

// ── Category Emojis ────────────────────────────────
const CATEGORY_EMOJIS: Record<string, string> = {
  technology: "💻🚀",
  business: "💼📈",
  sports: "⚽🏏",
  health: "🏥💊",
  entertainment: "🎬🎭",
  science: "🔬🧪",
  politics: "🏛️📜",
  general: "📰🗞️",
  local: "📍🏘️",
};

// ── Source Emojis ──────────────────────────────────
function getSourceEmoji(sourceName: string): string {
  const s = sourceName.toLowerCase();
  if (s.includes("times")) return "⏰";
  if (s.includes("hindu")) return "🕉️";
  if (s.includes("bbc")) return "🌍";
  if (s.includes("ndtv")) return "📺";
  if (s.includes("india")) return "🇮🇳";
  return "📡";
}

// ── Time formatter ─────────────────────────────────
function getTimeAgo(dateStr: string): string {
  const diff = Date.now() - new Date(dateStr).getTime();
  const mins = Math.floor(diff / 60000);
  const hours = Math.floor(mins / 60);
  const days = Math.floor(hours / 24);
  if (mins < 60) return `${mins} मिनट पहले`;
  if (hours < 24) return `${hours} घंटे पहले`;
  return `${days} दिन पहले`;
}

// ── WhatsApp Format ────────────────────────────────
export async function formatWhatsApp(article: Article): Promise<string> {
  const catEmoji = CATEGORY_EMOJIS[article.category || "general"] || "📰";
  const srcEmoji = getSourceEmoji(article.source.name);
  const timeAgo = getTimeAgo(article.publishedAt);

  // Hindi translation
  const hiTitle = article.translatedTitle || await translateText(article.title, "hi");
  const hiDesc = article.translatedDesc || await translateText(article.description, "hi");

  return `${catEmoji} *ताज़ा खबर* ${catEmoji}
━━━━━━━━━━━━━━━━━━━
📌 *${hiTitle}*
━━━━━━━━━━━━━━━━━━━

📝 ${hiDesc}

${srcEmoji} *स्रोत:* ${article.source.name}
🕐 *${timeAgo}*

🔗 पूरी खबर पढ़ें 👇
${article.url}

━━━━━━━━━━━━━━━━━━━
🤖 _न्यूज़ एजेंट Pro द्वारा_
#ताजाखबर #NewsByAI 🇮🇳`;
}

// ── Telegram Format ────────────────────────────────
export async function formatTelegram(article: Article): Promise<string> {
  const catEmoji = CATEGORY_EMOJIS[article.category || "general"] || "📰";
  const timeAgo = getTimeAgo(article.publishedAt);

  const hiTitle = article.translatedTitle || await translateText(article.title, "hi");
  const hiDesc = article.translatedDesc || await translateText(article.description, "hi");

  return `${catEmoji} <b>${hiTitle}</b>

${hiDesc}

🕐 ${timeAgo} | ${article.source.name}
🔗 <a href="${article.url}">पूरी खबर पढ़ें</a>

#ताजाखबर #India 🇮🇳`;
}

// ── Twitter/X Format ───────────────────────────────
export async function formatTwitter(article: Article): Promise<string> {
  const catEmoji = CATEGORY_EMOJIS[article.category || "general"] || "📰";

  const hiTitle = article.translatedTitle || await translateText(article.title, "hi");

  // Twitter 280 chars limit
  const shortTitle = hiTitle.length > 180 ? hiTitle.slice(0, 177) + "..." : hiTitle;

  return `${catEmoji} ${shortTitle}

🔗 ${article.url}

#ताजाखबर #India #News 🇮🇳`;
}

// ── Master Formatter ───────────────────────────────
export async function formatAllPlatforms(article: Article): Promise<ShareMessage> {
  const [whatsapp, telegram, twitter] = await Promise.all([
    formatWhatsApp(article),
    formatTelegram(article),
    formatTwitter(article),
  ]);

  const hiTitle = article.translatedTitle || await translateText(article.title, "hi");

  return {
    whatsapp,
    telegram,
    twitter,
    plain: `${hiTitle}\n\n${article.url}`,
  };
}
