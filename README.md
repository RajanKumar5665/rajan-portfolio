# Rajan Mandal — Portfolio

A cinematic, editorial portfolio built with React 19, Framer Motion 12, Lucide icons and plain CSS (Vite build).

## Commands

```bash
npm install
npm run dev       # local dev server
npm run build     # production build → dist/
npm run preview   # serve the built site
npm run check     # lint + build
npm run images    # re-generate optimized WebP images from src/assets
```

## Where to edit

| What | File |
| --- | --- |
| Name, headline, intro, about, location, availability, metrics, email, socials, résumé, domain | `src/config/site.js` |
| Projects (grid, filters, dialog) | `src/data/projects.js` |
| Experience, education, skills, process | `src/data/experience.js` |
| Colours, fonts, spacing | tokens at the top of `src/styles.css` |

`<head>` metadata (title, description, Open Graph, JSON-LD and — once `websiteUrl` is set — canonical) is generated from `site.js` by the small plugin in `vite.config.js`.

### Adding a project

1. Put the screenshot in `src/assets/projects/`, add it to the list in `scripts/optimize-images.mjs`, and run `npm run images`.
2. Add an entry to `src/data/projects.js` (use the `cover("name")` helper). Leave `coverImage` empty to get a typographic cover instead.

## Features

- Sticky header with active-section indicator, scroll progress bar and an accessible mobile menu (Escape closes it).
- Scroll animations throughout: the hero name splits apart, the portrait sinks, a ticker speeds up with scroll, headings slide up from a mask, About text lights up word by word, the timeline line draws itself and the footer name rises. All of it switches off when the visitor's OS asks for reduced motion.
- Projects: a featured spotlight plus a numbered list with a cursor-following preview, category filters, search, Load More and a native `<dialog>` case-study view (focus trap, Escape/backdrop close, focus returns to the card).
- Expandable experience and education timeline.
- Contact form that validates input and opens a pre-filled draft in the visitor's email app (`mailto:`). Nothing is sent from the page itself.

## Deploy

Any static host works (Vercel, Netlify, GitHub Pages). Build command `npm run build`, output directory `dist`. After choosing a domain, set `websiteUrl` in `src/config/site.js`.
