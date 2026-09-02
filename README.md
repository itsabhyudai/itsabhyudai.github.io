# Portfolio — Abhyudai Shrivastava

Personal site for **Abhyudai Shrivastava**, AI/ML Engineer — RAG pipelines,
local LLM inference, medical imaging models, and the services that carry them
to production.

🔗 **[itsabhyudai.github.io/portfolio](https://itsabhyudai.github.io/portfolio/)**

---

## Design

An editorial, print-inspired layout rather than the usual card-and-shadow
dashboard look:

- **Serif body copy** (Newsreader, 18px/1.65) for long-form readability
- **A grotesque display face** (Bricolage Grotesque 800) set tight at
  `-0.035em` for the name and page titles
- **Mono labels** (JetBrains Mono, uppercase, `0.14em` tracking) for metadata,
  nav, and section rules
- **Near-zero radii** — structure comes from 1px rules and whitespace, not
  shadows or cards
- **Light and dark themes** on a warm cream / near-black palette, with a deep
  blue accent

## Stack

| Concern   | Choice                                            |
| --------- | ------------------------------------------------- |
| Framework | React 19 + Vite 7                                 |
| Routing   | React Router 7 (`HashRouter`)                     |
| Styling   | CSS custom properties on a Tailwind base          |
| Motion    | Lenis (momentum scroll) + Framer Motion (Pipeline scroll-scrub) + hand-rolled canvas/rAF effects |
| Icons     | lucide-react + inline brand SVGs                  |
| Fonts     | Bricolage Grotesque · Newsreader · JetBrains Mono |

The home page is built as an inference pipeline you scroll through —
ingest → embed → retrieve → generate → ship — with a cursor-reactive node
field behind the hero, name text that decodes in like streaming tokens, and
count-up metrics pulled from shipped projects. Every effect is gated on
`prefers-reduced-motion`, and every scroll reveal is armed only once JS runs
(`.js .reveal`), so a script failure never leaves content hidden.

### Effect components (`src/components/fx/`)

| File            | What it does                                                    |
| --------------- | -------------------------------------------------------------- |
| `NodeField.jsx` | Canvas vector-space background; nodes lean toward the pointer  |
| `DecodeText.jsx`| Scramble-then-lock text, fires once on scroll into view        |
| `Counter.jsx`   | Count-up number, fires once on scroll into view                |
| `Reveal.jsx`    | CSS fade/lift on first viewport entry (IntersectionObserver)   |
| `Intro.jsx`     | One-per-session boot overlay; skippable, `sessionStorage`      |

`src/components/Pipeline.jsx` is the scroll-scrubbed five-stage rail.
`src/data/pipeline.js` holds the stage narration and the metric numbers —
edit copy there, same as `site.js` for everything else.

## Quick start

```bash
npm install
```

```bash
npm run dev
```

Then open <http://localhost:5173>.

## Commands

| Command           | What it does                            |
| ----------------- | --------------------------------------- |
| `npm run dev`     | Start the Vite dev server with HMR      |
| `npm run build`   | Production build into `dist/`           |
| `npm run preview` | Serve the built output locally          |
| `npm run lint`    | Run ESLint across the project           |

## Editing content

**All copy lives in [`src/data/site.js`](src/data/site.js)** — profile, nav,
experience, projects, skills, education, and achievements. Every page renders
from that module, so updating the résumé means editing one file, not the JSX.

To swap the résumé PDF, replace `public/abhyudai-shrivastava-resume.pdf` and
keep `profile.resume` pointing at it.

## Structure

```
src/
  components/
    Header.jsx     Fixed header, nav, theme toggle, mobile slide menu
    Footer.jsx     Identity, Explore links, Connect icons
    Layout.jsx     Shell + SmoothScroll + Intro + scroll-reset on route change
    Pipeline.jsx   Scroll-scrubbed five-stage inference rail
    fx/            NodeField · DecodeText · Counter · Reveal · Intro
    ui/
      BrandIcons.jsx
  pages/
    Home.jsx       Hero → pipeline → metrics → deployed work → beliefs → track record → CTA
    About.jsx      Long-form bio
    Resume.jsx     Experience timeline, education, skills
    Work.jsx       Full project index as "deployed models"
    Contact.jsx    Contact channels
  data/
    site.js        Single source of content (profile, experience, projects, skills…)
    pipeline.js    Pipeline stage narration + metric numbers
  lib/
    SmoothScroll.jsx / lenisContext.js   Lenis provider + hook
  index.css        Design tokens + every component class
```

## Design notes

- **Tokens** live in `:root` in `src/index.css`; `[data-theme="dark"]`
  overrides colours only. Nothing references a raw hex outside that block, so
  retheming means editing one place.
- **Theme** is resolved by an inline script in `index.html` before first paint,
  so the page never flashes the wrong palette. The choice persists in
  `localStorage` and defaults to the OS preference.
- **`HashRouter`** lets the site deploy to GitHub Pages without server-side
  rewrite rules — every route resolves from `index.html`.
- **Reduced motion** is honoured via a `prefers-reduced-motion` block that
  collapses transitions and animations.
- **Responsive** from 375px up: the portrait moves above the text, the nav
  collapses into a full-screen menu, and the work grid stacks to one column.

## Deploying

Pushes to `main` build and deploy automatically via
[`.github/workflows/deploy.yml`](.github/workflows/deploy.yml) to GitHub
Pages. In the repo's **Settings → Pages**, set **Source** to
**GitHub Actions** (one-time setup).

This repo is served as a **project page** — `itsabhyudai.github.io/portfolio/`,
not the root domain — so [`vite.config.js`](vite.config.js) sets
`base: '/portfolio/'`. Every root-absolute asset reference in the app (the
favicon, the résumé PDF, `og:url`, etc.) depends on that base being correct;
if the repo is ever renamed, update `base` to match, or the build will
404 on its own JS/CSS bundle and render a blank white screen.

To deploy manually instead:

```bash
npm run build
```

Publish the generated `dist/` directory to any static host that serves it
at `/portfolio/` (or update `base` in `vite.config.js` to match wherever
it's actually hosted).
