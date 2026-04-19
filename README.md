# ⚒️ StandupForge

> Turn your brain dump into a polished daily standup — instantly.

Paste your messy notes, hit **Forge standup**, and get a clean Yesterday / Today / Blockers breakdown ready to paste into Slack, Teams, or Jira.

---

## Getting started

### 1. Install dependencies

```bash
npm install
```

### 2. Add your OpenAI API key

```bash
cp .env.example .env.local
```

Open `.env.local` and replace `your_api_key_here` with your key from [platform.openai.com/api/keys](https://platform.openai.com/api/keys).

```
VITE_OPENAI_API_KEY=sk-proj-...
```

### 3. Run locally

```bash
npm run dev
```

Open [http://localhost:5173](http://localhost:5173).

---

## Deploy to Vercel

```bash
npm install -g vercel
vercel --prod
```

Set `VITE_OPENAI_API_KEY` in your Vercel project's environment variables.

---

## Project structure

```
src/
├── components/
│   ├── BrainDump.tsx          # Interactive to-do list + enrich button
│   ├── BrainDump.module.css
│   ├── StandupOutput.tsx      # Formatted result + copy buttons
│   ├── StandupOutput.module.css
│   ├── HistorySidebar.tsx     # Last 10 standups (localStorage)
│   └── HistorySidebar.module.css
├── hooks/
│   ├── useHistory.ts          # Persist standup history
│   └── useCopy.ts             # Clipboard helper
├── lib/
│   └── copilot.ts             # OpenAI API call + prompt
├── App.tsx
├── App.module.css
├── index.css
└── main.tsx
```

---

## Stretch goals

- [ ] Keyboard shortcut `⌘↵` to forge (already wired up)
- [ ] "Format for Jira / Linear" copy variants
- [ ] Editable items in the output before copying
- [ ] Daily browser notification reminder
- [ ] Export history as CSV

---

## Stack

- [Vite](https://vitejs.dev/) + [React](https://react.dev/) + TypeScript
- [OpenAI API](https://platform.openai.com/) (GPT-4o-mini)
- CSS Modules
- Google Fonts: Syne + JetBrains Mono
