# 🗞️ न्यूज़ एजेंट Pro

> AI-powered Hindi News Dashboard — खोजो, पढ़ो, अनुवाद करो, शेयर करो

---

## ✨ Features

| Feature | Details |
|---------|---------|
| 📰 News Feed | NewsAPI.org से live news |
| 🔍 Smart Search | Keyword, Category, State, District |
| 🎤 Voice Search | बोलकर खोजें — हिंदी / English |
| 🌐 Auto Translate | English → Hindi (Google Translate) |
| 📤 AI Share | WhatsApp, Telegram, X — emoji-rich Hindi format |
| 🔖 Bookmarks | LocalStorage में सेव |
| 🤖 AI Agent | Chat-based news search (ReAct pattern) |
| 📍 Geo News | State/District wise news |
| 🌙 Dark Mode | Full dark UI |
| 📱 PWA | Mobile पर install करें |

---

## 🚀 Setup (5 मिनट में ready)

```bash
# 1. Dependencies install करें
npm install

# 2. API Keys डालें
cp .env.local .env.local
# नीचे दिए steps से keys लें और .env.local में डालें

# 3. Dev server start करें
npm run dev

# 4. Browser में खोलें
# http://localhost:3000
```

---

## 🔑 API Keys कैसे लें

### 1. NEWS_API_KEY (जरूरी)
1. [newsapi.org/register](https://newsapi.org/register) पर जाएं
2. Free account बनाएं
3. API key copy करें

### 2. GOOGLE_TRANSLATE_API_KEY (Translation के लिए)
1. [console.cloud.google.com](https://console.cloud.google.com) खोलें
2. New project बनाएं
3. "Cloud Translation API" enable करें
4. Credentials → Create API Key

### 3. OPENAI_API_KEY (AI Summarize के लिए — optional)
1. [platform.openai.com](https://platform.openai.com) पर जाएं
2. API Keys section में new key बनाएं

---

## 📁 Project Structure

```
src/
├── app/
│   ├── page.tsx              ← 🏠 Home (Headlines + Search)
│   ├── news/page.tsx         ← 🔍 Search page
│   ├── saved/page.tsx        ← 🔖 Bookmarks
│   ├── settings/page.tsx     ← ⚙️ Settings
│   ├── layout.tsx            ← Root layout
│   ├── globals.css           ← Design tokens + animations
│   └── api/
│       ├── news/route.ts     ← GET  /api/news
│       ├── share/route.ts    ← POST /api/share
│       ├── translate/route.ts← POST /api/translate
│       └── agent/route.ts    ← POST /api/agent
│
├── components/
│   ├── news/
│   │   ├── NewsCard.tsx      ← Individual article card
│   │   ├── NewsGrid.tsx      ← Grid layout + skeleton
│   │   ├── SearchBar.tsx     ← Search + Voice + Geo
│   │   └── CategoryFilter.tsx← Category pills
│   ├── share/
│   │   └── ShareModal.tsx    ← WhatsApp/Telegram/Twitter share
│   ├── agent/
│   │   └── AgentChatBox.tsx  ← Floating AI chat
│   └── layout/
│       └── Navbar.tsx        ← Navigation
│
├── lib/
│   ├── agents/
│   │   └── orchestrator.ts   ← ReAct agent + 5 tools
│   └── utils/
│       ├── newsApi.ts        ← NewsAPI client
│       ├── translate.ts      ← Google Translate wrapper
│       ├── shareFormatter.ts ← AI emoji share formatter ⭐
│       └── storage.ts        ← LocalStorage bookmarks
│
├── hooks/
│   ├── useNews.ts            ← News fetch hook
│   └── useVoiceSearch.ts     ← 🎤 Web Speech API
│
├── store/
│   └── newsStore.ts          ← Zustand global state
│
└── types/
    └── index.ts              ← TypeScript interfaces
```

---

## 📤 Share Feature (AI-formatted)

जब कोई खबर शेयर करें तो AI automatically:

1. **हिंदी में translate** करता है
2. **Emojis add** करता है (category के हिसाब से)
3. **Platform-specific format** बनाता है:

**WhatsApp:**
```
💻🚀 *ताज़ा खबर* 💻🚀
━━━━━━━━━━━━━━━━━━━
📌 *[Hindi Title]*
━━━━━━━━━━━━━━━━━━━

📝 [Hindi Description]

📡 *स्रोत:* TechCrunch
🕐 *2 घंटे पहले*

🔗 पूरी खबर पढ़ें 👇
https://...

🤖 _न्यूज़ एजेंट Pro द्वारा_
```

**Twitter/X:** Short + hashtags
**Telegram:** HTML-formatted

---

## 🎤 Voice Search

- हिंदी में बोलें: "दिल्ली की खबरें दिखाओ"
- English में बोलें: "show technology news"
- Chrome/Edge browser में best काम करता है
- iOS Safari पर भी support है

---

## 🤖 AI Agent (Chat)

Bottom-right corner पर 🤖 button दबाएं:

```
आप: "UP की ताज़ा खबरें दिखाओ"
Agent: 🔍 सोच रहा है...
       → Tool: geo_search
       → Input: state:Uttar Pradesh
       📰 25 खबरें मिलीं!
```

---

## 📱 PWA Install

1. Chrome में `http://localhost:3000` खोलें
2. Address bar में install icon दबाएं
3. या: Menu → "Add to Home Screen"

---

## 🛠️ Tech Stack

- **Next.js 15** (App Router)
- **TypeScript** + **Zod**
- **Tailwind CSS** + **Framer Motion**
- **Zustand** (state management)
- **LangChain.js** (AI agent)
- **Vercel AI SDK** (streaming)
- **NewsAPI.org** (news data)
- **Google Translate API**
- **Web Speech API** (voice)

---

## 📋 .env.local Template

```env
NEWS_API_KEY=your_key_here
GNEWS_API_KEY=your_key_here
OPENAI_API_KEY=your_key_here
GOOGLE_TRANSLATE_API_KEY=your_key_here
NEXT_PUBLIC_APP_URL=http://localhost:3000
```

---

बनाया: **न्यूज़ एजेंट Pro** 🤖🇮🇳
