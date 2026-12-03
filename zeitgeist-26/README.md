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

## Project structure

```
src/
├── main.jsx                  # entry: global styles + <App />
├── App.jsx                   # page composition
├── assets/
│   ├── brand/                # logo shading (clipped by the vector outline in Logo/logoPaths.js)
│   └── images/               # hero-bg.webp (ambient background), hero-ribbon-1990/3980.webp (3D ribbon, 1x/2x)
├── components/
│   ├── common/               # reusable UI: Logo, Button, SocialLinks
│   └── layout/Navbar/        # site navigation (desktop + mobile menu)
├── sections/Hero/            # page sections, one folder each
├── data/                     # nav links, social links
├── hooks/useDesignScale.js   # keeps desktop layout proportional to the design
└── styles/
    ├── tokens.css            # colours (from the design spec), glass recipe, fonts, scale
    ├── glass.css             # shared .glass surface utility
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
- Social links in `src/data/socials.js` are placeholders (`#`).
