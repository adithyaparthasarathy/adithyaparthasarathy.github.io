# Adithya Parthasarathy — Portfolio

A personal portfolio built with **React + Vite**, a light glassmorphism theme,
**Plus Jakarta Sans**, and an animated background from
[React Bits](https://reactbits.dev) (Aurora).

## Quick start

```bash
npm install
npm run dev      # http://localhost:5173
```

## Edit your content

All text lives in **`src/data/content.js`**. See **`CONTENT.md`** for a guide.

## Build & deploy

```bash
npm run build    # outputs static files to /dist
npm run preview  # preview the production build locally
```

The build uses relative asset paths (`base: './'`), so `/dist` can be dropped
onto GitHub Pages, Netlify, Vercel, or any static host.

## Structure

```
src/
  App.jsx                 page composition + animated background
  index.css               design tokens + all styles
  data/content.js         ← edit this to fill in your site
  lib/useReveal.js         scroll-reveal hook
  components/
    Nav, Hero, About, Projects, Skills, Contact, Reveal, Icons
    reactbits/            Aurora, ShinyText, SpotlightCard (from reactbits.dev)
```

## Credits

Animated components adapted from [React Bits](https://reactbits.dev) (MIT).
