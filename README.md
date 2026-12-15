# NOVOBUDOWA — layout clone (Next.js)

A Next.js (App Router) recreation of the layout and visual language of
[novobudowa.pl](https://novobudowa.pl) — a premium window and glazing
manufacturer from Kraków.

This is a **layout / front-end demo**, not an official site.

## Stack

- Next.js 15 (App Router) + React 19 + TypeScript
- Prettier for formatting (`.prettierrc.json`, VS Code settings included)
- GSAP + ScrollTrigger for scroll choreography
- Lenis for smooth inertial scrolling
- Three.js for the real 3D process model (GLB + baked texture atlases + HDR glass)
- Hand-written global CSS (no UI framework)
- `next/font` with Archivo (grotesque standing in for the original Brockmann font)
- `next/image` for optimised local imagery
- Small client components for the menu, accordions, sliders and forms

## Getting started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

Production build:

```bash
npm run build
npm start
```

Formatting:

```bash
npm run format        # format the whole project
npm run format:check  # verify formatting in CI
```

## Pages

| Route                 | Description                                                                                                               |
| --------------------- | ------------------------------------------------------------------------------------------------------------------------- |
| `/`                   | Full homepage: hero, about, solutions accordion, architect zone, process, realisations carousel, management, testimonials |
| `/o-firmie`           | Company story and values                                                                                                  |
| `/rozwiazania`        | All nine solution categories                                                                                              |
| `/rozwiazania/[slug]` | Solution detail + related realisations                                                                                    |
| `/realizacje`         | Realisation grid                                                                                                          |
| `/realizacje/[slug]`  | Realisation detail                                                                                                        |
| `/jak-pracujemy`      | Six-step process timeline                                                                                                 |
| `/strefa-architekta`  | Architect support offer                                                                                                   |
| `/kontakt`            | Contact details + demo form                                                                                               |
| `/polityka-cookies`   | Cookie policy                                                                                                             |

## Scroll choreography

The original site is built around smooth, scroll-driven animation. This clone
recreates the main beats:

- Lenis smooth scrolling (also paused while the fullscreen menu is open)
- Hero entrance timeline + scroll parallax on the headline and gradient band
- Clip-path reveals for large headings and inner-page heroes
- Parallax on about/management/process/testimonial imagery
- Scroll-reactive `novobudowa` marquee
- Pinned process story: the visual sticks while the six stages advance
- Real 3D process scene built from the original GLB, with baked textures,
  HDR glass, numbered hotspots and a working 2D / 3D camera toggle
- Horizontal realisation gallery driven by vertical scroll
- Scroll-driven testimonial slider with progress indicator
- Header hide/reveal on scroll direction
- Gradient scroll-progress bar
- `prefers-reduced-motion` fallbacks that disable sticky scroll tracks

The pinned sequences use CSS `position: sticky` tracks (not GSAP pinning), so
route transitions remain safe with React's DOM ownership.

## Notes

- Original copy, data, photos, icons and video clips were collected from the
  public site for the purpose of this layout clone. Replace them with your own
  licensed assets before using this commercially.
- The original process visual is now rendered from the site's own
  `home_export.glb`, `Scene_Texture.webp`, `Floor_Texture.webp` and
  `envMap_1.hdr`, with the same material split (baked scene/floor + physical
  glass). The hero remains a gradient/CSS composition rather than the original
  WebGL intro scene. Hover videos are reused for the realisations carousel.
- The contact form and cookie choices are demo-only (local state /
  `localStorage`), with no backend.
- Scripts in `scripts/` document how the content/assets were extracted.

Designed & developed as a study of the original layout.

## SEO

- Per-route titles, descriptions, canonical URLs and `en` / `fa` / `x-default` hreflang pairs for both locales.
- Open Graph and Twitter cards with a 1200�630 branded `public/media/ista/og-cover.jpg`.
- `sitemap.xml`, `robots.txt` and `manifest.webmanifest` generated as static metadata routes.
- JSON-LD for the organization, website, breadcrumbs, services, projects, journal articles, FAQ, contact page and collection pages.
- One H1 per page, descriptive image alt text, semantic header/main/footer landmarks.
- Set `NEXT_PUBLIC_SITE_URL` in production (see `.env.example`); search-console verification tokens are optional.
- `npm run build:pages` copies the static export from `.next-export` to `out/`, including the SEO files.
