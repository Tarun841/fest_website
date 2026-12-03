# Zeitgeist'26 — Website

Official website for **Zeitgeist'26**, a national-level technical carnival.
Built with React 19 and Vite.

## Getting started

```bash
npm install
npm run dev      # local dev server
npm run build    # production build in dist/
npm run preview  # serve the production build
npm run lint
```

## Structure

The whole fest lives on **one continuous page**. The navbar scrolls smoothly to each section and highlights the section in view:

`#home` → `#about` → `#events` → `#hackathon` → `#cultivo` → `#schedule` / `#gallery` → `#team` / `#sponsors` → `#contact` (with `#registration` and `#faqs`)

- **Event details** open on their own page: `/events/:slug` (with a back link to `#events`).
- The brief's sitemap paths (`/about`, `/events`, `/hackathon`, `/schedule`, `/gallery`, `/cultivo`, `/team`, `/sponsors`, `/contact`) still work. Each one redirects to its section.
- **Connected look:** a fixed `.atmosphere` layer (`styles/layout.css`) sits behind every section. The hero artwork fades into it, faint `.ribbon-echo` fragments of the hero ribbon recur down the page, and the footer fades in from it.
- The countdown appears automatically once `startDateISO` is set.

## Updating content (no code changes needed)

All facts live in `src/data/`. Following the brief, unconfirmed facts stay `null` and show as **"To be announced"**; empty sections hide themselves. Never fill in example values.

- `site.js`: dates, `startDateISO`, venue, **`registrationUrl`** (every Register button switches to it), email, address.
- `events.js`: the 12 activities. Fill each event's `facts` (date, venue, fee, team size, duration), and optionally a per-event `registrationUrl`. Eligibility, rules and judging are general drafts for committee review.
- `team.js`: add confirmed members; empty groups stay hidden.
- `socials.js`: add official profile URLs; icons appear only for entries with a URL.
- `faqs.js`: FAQ answers.
- Schedule, gallery and sponsor data arrays live at the top of `src/sections/UpdatesSection.jsx` and `PeopleSection.jsx`.

## Quality standards

- **Accessibility:** WCAG 2.1 A/AA and best practices pass with zero axe-core violations on desktop and mobile. That covers the skip link, keyboard-operable menus (Escape, and closing when focus moves away), visible focus states and semantic headings.
- **Navigation:** Back/Forward restores your exact scroll position. In-page menu clicks don't flood the browser history. The mobile menu locks page scrolling while open. Menus never animate on resize or rotation.
- **Motion:** subtle entrance reveals and a slow-drifting atmosphere. Both switch off under `prefers-reduced-motion`.
- **Sharing:** Open Graph and Twitter card tags, with a 1200×630 `og-image.jpg` and an `apple-touch-icon.png`. Once the site has a domain, make the `og:image` URL in `index.html` absolute.

## Deployment

This is a single-page app with client-side routes. On a static host, configure a fallback that serves `index.html` for unknown paths: Netlify `_redirects`, Vercel rewrites, or a copy of `index.html` saved as `404.html` on GitHub Pages.

## Project structure

```
src/
├── main.jsx                  # entry: global styles + <App />
├── App.jsx                   # page composition
├── assets/
│   ├── brand/                # logo shading (clipped by the vector outline in Logo/logoPaths.js)
│   └── images/               # hero-bg.webp (ambient background), hero-ribbon-1990/3980.webp (3D ribbon, 1x/2x)
├── components/
│   ├── common/               # reusable UI: Logo, Button, EventCard, QuickFacts, FaqList, ProfileCard, CtaBanner, …
│   └── layout/               # Layout, Navbar (with More menu), Footer
├── pages/                    # HomePage (all sections), EventDetailPage, NotFoundPage
├── sections/                 # Hero, About, Events, Hackathon, Cultivo, Updates, People, Contact
├── data/                     # all site content (see "Updating content")
├── hooks/useDesignScale.js   # keeps desktop layout proportional to the design
└── styles/
    ├── tokens.css            # colours (from the design spec), glass recipe, fonts, scale
    ├── glass.css             # shared .glass surface utility
    ├── layout.css            # container, sections, 3/2/1 grid, typography helpers
    └── global.css            # reset and base styles
```

## Design rules

- **Colours:** use only the tokens in `src/styles/tokens.css`. They come verbatim from the design spec (`../color codes.txt`).
- **Logo:** always use the `<Logo />` component (`variant="mark"` or `"full"`). It's an inline SVG: the vector outline traced from the official logo artwork (`123.png`) clips that artwork's original shading, AI-upscaled 4× (`src/assets/brand/zeitgeist-shading.webp`). The edges are vector-sharp at any resolution, including 4K. The colours are exactly the original's, the background is transparent (no black fill) and the glow is drawn from the vector shape. The same component is used in the navbar and the hero.
- **Glass:** every glass surface uses the shared `.glass` class (`src/styles/glass.css`), driven by the `--glass-*` tokens. That covers the navbar, the secondary button and the social chips; the mobile menu applies the same tokens directly. Change the look once in `tokens.css` and it updates everywhere. Browsers without `backdrop-filter` get a solid surface.
- **Desktop sizing:** above 900px, sizes are written in design pixels (`calc(N * var(--s))`, where the design is 995px wide). The layout then scales exactly like the mockup at any screen width. Below 900px, a normal responsive mobile layout applies.
- **Fonts** (matched to the reference images by overlaying candidates on their pixels): Inter for navigation, body and buttons; Play Bold slanted 13° (`--display-slant`) for the hero heading; Krona One for the navbar brand name.

## Notes

- The hero background and ribbon layers were extracted from the reference design (995px wide). The ribbon was upscaled 4× with Real-ESRGAN's illustration model (anime_6B), which gives clean gradients and crisp silk edges, then lightly sharpened on luminance only. The ambient layer is dithered to prevent colour banding. Desktop always loads the full 3980px ribbon. On mobile, `image-set()` serves the 1990px version on standard screens and the 3980px version on high-DPI screens. The ribbon is composited with `mix-blend-mode: screen` and animated gently with CSS. If the designer has the original high-resolution artwork, swap it in for the best quality.
