# How to fill in your portfolio

Everything on the site is driven by **one file**:

```
src/data/content.js
```

Open it and replace the values marked `// FILL`. You don't need to touch any
other file. Save, and the page updates instantly while `npm run dev` is running.

---

## What each part controls

### `profile`
- **name** — the big name in the hero.
- **tagline** — the shiny line under your name (keep it short).
- **intro** — 1–2 sentences under the tagline.
- **location** — shown in the hero pill and the browser tab.

### `about`
- **body** — a short paragraph (2–4 sentences) about you.
- **quickFacts** — small pill labels next to the bio (e.g. `"Redmond, WA"`).

### `projects` (a list — each item is one card)
- **title** — project name.
- **description** — one or two sentences.
- **tags** — the little tech pills, e.g. `['React', 'Node']`.
- **link** — a URL (GitHub or live site). Leave as `''` to hide the arrow button.

Add a card by copying a `{ ... }` block; remove one by deleting its block.
There are starter ideas (Meridian, StudyAce, Arc, BriefD, Fantasy Cricket,
JARVIS, Bhagavad Gita) listed as a comment inside the file.

### `skills` (grouped pills)
Each group is `{ group: 'Languages', items: ['JavaScript', ...] }`.
Rename groups or add your own.

### `contact`
- **email** — your email (already set).
- **socials** — GitHub / LinkedIn / X. Add the `url` for each; empty ones are hidden.

---

## Running it

```bash
npm install      # first time only
npm run dev      # start the local site (opens on http://localhost:5173)
npm run build    # produce a deployable /dist folder
```

## Design notes
- **Font:** Plus Jakarta Sans (same as the Meridian app), loaded in `index.html`.
- **Theme colors** live at the top of `src/index.css` under `:root` — tweak
  `--accent`, `--bg-1`, `--bg-2` to shift the whole palette.
- **Animated background:** the Aurora effect is React Bits
  (`src/components/reactbits/Aurora.jsx`); change its `colorStops` in `src/App.jsx`.
- Motion automatically turns off for visitors who prefer reduced motion.
