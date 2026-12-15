# Atlaspro Home · Version 3

React prototype of Moin's Figma frame **Version 6** (node `271:1759`), built with the same stack as `v2/`
(Vite + React + TypeScript, Hugeicons, Fontsource). Fonts: Inter Tight (UI) and Geist Mono (numbers).

```bash
cd v3
npm install
npm run dev          # local dev server
npm run build        # production build in dist/
npm run build:single # one self-contained HTML file in dist-single/
```

Preview states: add `?state=loading`, `?state=empty` or `?state=error` to the URL.

What works: report currency (GEL/USD/EUR), export menu, ⌘K search, ⌘J / "Ask a question" AI panel,
notifications, KPI shortcuts (Overdue jumps to the overdue tab), week chart tooltips and 1/2-month range,
Upcoming tabs, search, Responsible/Branch/type/due filters, paging, Pay and Review dialogs with undo,
Key lease dates open their lease decision, responsive down to phone width.

Deploying on Vercel: import the repo and set **Root Directory** to `v3`.
