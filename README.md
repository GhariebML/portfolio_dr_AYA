# Assoc. Prof. Aya Hossam · Academic & Clinical AI Portfolio

Bilingual (English / Arabic · LTR & RTL) academic, research, and executive leadership portfolio for **Assoc. Prof. Aya Hossam El-dien Mahmoud Ahmed** — Associate Professor of Electrical Engineering at Shoubra Faculty of Engineering, Benha University; Director of CISU Shoubra; and Track Head of Applied AI & Data Analytics (MCIT Digilians).

## Highlights

- **Sovereign Clinical AI Visual Identity:** Luminous Porcelain Pearl (Light) & Obsidian Cosmos (Dark) palette accented with Midnight Sapphire, Clinical Teal, and Burnished Champagne Gold, featuring Aurora mesh backdrops, frosted glass surfaces, and cursor-tracking `SpotlightCard` interactions.
- **Full Bilingual Purity (EN / AR):** Seamless English (LTR) and Arabic (RTL) editions verified by automated unit tests ensuring zero cross-language leakage.
- **Interactive Research Archive & Analytics:** 33 peer-reviewed publications with interactive filtering/sorting, gradient SVG publication & citation analytics, and one-click **APA / IEEE / BibTeX** citation export (`.bib` download included).
- **Global Command Palette (`Ctrl+K` / `⌘K`):** Instant keyboard-driven search across publications, monograph chapters, and quick actions (Download CV, Copy Official Bio, Toggle Theme/Language, Print Dossier).
- **AI Academic Assistant:** Built-in Gemini-powered bilingual portfolio chatbot (`server.ts` + `PortfolioChatbot.tsx`) with contextual route recommendations.
- **Interactive Collaboration Composer & Press Kit:** Structured inquiry builder with live preview, one-click mailto launch, and copy-ready speaker biographies.

## Tech Stack

- **Frontend:** React 19, TypeScript, Vite 8, Tailwind CSS v4, Lucide Icons
- **Backend & AI:** Express, `@google/genai` (Gemini Interactions API)
- **Testing:** Node Test Runner (`tsx --test`) with strict bilingual purity & citation format coverage

## Local Development

### Prerequisites
- Node.js 20+

### Setup & Run
```bash
# 1. Install dependencies
npm install --legacy-peer-deps

# 2. Configure environment variables (optional, required for live AI chatbot)
cp .env.example .env
# Add GEMINI_API_KEY=... inside .env

# 3. Start the development server
npm run dev
```

## Scripts

| Command | Description |
| :--- | :--- |
| `npm run dev` | Run Express + Vite development server |
| `npm run lint` | Run TypeScript type checking (`tsc --noEmit`) |
| `npx tsx --test src/utils/portfolio.test.ts` | Run unit & bilingual purity test suite |
| `npm run build` | Build production client bundle into `dist/` |
| `npm run preview` | Preview production build locally |
