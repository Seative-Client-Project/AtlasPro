# Atlaspro — Home, Version 2

React prototype of the Figma frame **Version 2** (node `5:29509`).
Live: https://atlas-pro-two.vercel.app/

```bash
npm install
npm run dev          # local dev server
npm run build        # production build → dist/
npm run build:single # one self-contained HTML file → dist-single/index.html
```

## What's in it
- Top navigation, workspace switcher, search (⌘K), Atlaspro AI (⌘J), notifications, help, account menu
- KPI tiles with count-up, **Monthly costs** band chart (hover / arrow keys move the month tooltip)
- **Left to pay** — figures come from the open December payments; overdue bill cards open the right action
- **Upcoming** — tabs, search, Responsible / Branch / Filter menus, pagination, View all,
  Add amount → Pay → Undo, lease Review
- Portfolio setup, Key lease dates carousel, Branches to finish, Team + Ask AI bar
- Responsive from phone (≈360px) to large screens (1920px+)

## Preview states
Add `?state=loading`, `?state=empty` or `?state=error` to the URL.

## Icons
Exact Hugeicons Pro icons exported from Figma live in `src/icons/pro.ts`
(regenerate with `node scripts/gen-icons.mjs`).

## Deploying on Vercel
Import the repo and set **Root Directory** to `v2`. The Vite preset is detected automatically.
