# Atlaspro — Home (Version 4) in React

Built from Figma: Atlaspro › Junayed Versions › **Version 4** (node 214-515). Layout, colours (Direction B tokens), type (Anek Latin, Junayed Version 2 styles) and icons (Hugeicons) follow the design.

## Run
```bash
npm install
npm run dev           # local dev server
npm run build         # production build → dist/
npm run build:single  # one self-contained HTML → dist-single/index.html
```

## States & interactions
- **Loading** — skeleton shimmer for KPI cards, table rows and side cards; thin progress bar on the Upcoming card while tabs/filters/sort/pages change; spinner on Export and Pay.
- **Empty** — "Nothing overdue" (Overdue tab), "No items match these filters" (+ Clear filters), "You're all caught up".
- **Error** — Upcoming card error with "Try again".
- **Hover / focus / pressed / disabled** on every control (keyboard focus rings, Notifications nav disabled with tooltip).
- **Animation** — KPI numbers count up, Branches-to-finish step bars grow in, rows fade in, menus/modals/toasts/drawer animate. Respects `prefers-reduced-motion`.
- **Upcoming** — tabs with live counts, search, Responsible & Branch filters, due-date sort, pagination, Pay (confirm → paying → paid + Undo, KPI updates) and Review (mark as reviewed).
- **Top bar** — workspace switcher, ⌘K search palette, help menu, notifications (mark read), AI readings, account menu.
- **Sidebar** — active state, collapse/expand with tooltips, Ask a question / ⌘J opens the AI panel (typing indicator).
- **Report in** — GEL / USD / EUR (demo rates in `src/data/mock.ts`).

Preview other states without any on-screen controls: add `?state=loading`, `?state=empty` or `?state=error` to the URL (or `#loading`, `#empty`, `#error`).

## Data
`src/data/mock.ts` — page-1 values match the live admin (14 Dec 2026). Items after page 1 are placeholders for pagination/filters; replace with the API.

## Photos
See `src/assets/photos/README.md`.
