# Portfolio: Abhyudai Shrivastava

Personal site for **Abhyudai Shrivastava**, AI Engineer: LLM pipelines, RAG
systems, AI agents, and the services that carry them to production.

🔗 **[itsabhyudai.github.io](https://itsabhyudai.github.io/)**

---

## What it is

The portfolio is a small, pretend operating system ("PortfolioOS"):

- **Wide screens (≥ 768px)** get a macOS-style desktop with a menu bar, a dock
  that magnifies on hover, and windows you can drag, resize, minimise and
  maximise. It also has Spotlight (`Ctrl/⌘ + K`), a right-click menu,
  About/Force Quit dialogs, and boot, sleep, lock and shut-down screens.
- **Phones** get an iPhone-style home screen with widgets. Apps zoom out of
  their icons. Swipe up to go home, or swipe up and hold for the app switcher.
  Pull down from the top-left for Notification Centre and from the top-right
  for Control Centre.

Both layouts read the same content and the same URL, so a link like
`#/notes/projects` opens the same thing on a laptop and on a phone.

### Apps

| App             | What it shows                                                        |
| --------------- | -------------------------------------------------------------------- |
| Notes           | The main write-up: about me, experience, projects, skills, …         |
| Finder / Files  | A pretend file system; on the phone it is an iPhone-style Files app  |
| Terminal        | A fake zsh: `help`, `ls`, `cd`, `cat`, `open`, `neofetch`, `projects` |
| Claude          | Chat with pre-written answers about my work (no model is called)     |
| LinkedIn        | A read-only copy of my LinkedIn profile                              |
| Messages        | Short conversations, with an automatic reply                         |
| Photos · Music  | Photo grid and playlists                                             |
| System Settings | Wallpaper and light / dark / auto appearance (saved locally)         |
| TextEdit        | Opens `.txt` files from Finder or Terminal (not listed in Applications) |
| Preview         | The résumé PDF                                                       |
| Mail            | Writes an email and opens it in your mail app via `mailto:`          |

## Stack

| Concern   | Choice                                                         |
| --------- | -------------------------------------------------------------- |
| Framework | React 19 + Vite 7                                              |
| Routing   | React Router 7 (`HashRouter`, so GitHub Pages needs no rewrites) |
| Styling   | Plain CSS split by area, on a Tailwind 4 base                  |
| Motion    | Framer Motion (windows, dock, iOS gestures)                    |
| Icons     | Hand-drawn app icons, Heroicons, lucide-react, brand SVGs (no emoji) |
| Fonts     | System UI font, then Inter; JetBrains Mono for the Terminal    |

## Quick start

```bash
npm install
npm run dev
```

Then open <http://localhost:5173>.

| Command           | What it does                         |
| ----------------- | ------------------------------------ |
| `npm run dev`     | Start the Vite dev server with HMR   |
| `npm run build`   | Production build into `dist/`        |
| `npm run preview` | Serve the built output locally       |
| `npm run lint`    | Run ESLint across the project        |

## Project structure

```
index.html              Page shell, meta tags, font links
public/                 Copied as-is: favicon, résumé PDF
src/
  main.jsx              Entry: router + global styles
  App.jsx               Picks the desktop or the phone layout by screen width

  core/                 State and config shared by both layouts
    WindowManager.jsx     Windows, focus, appearance, wallpaper, power, dialogs
    registry.jsx          Every app: id, name, icon, URL prefix, window size
    wallpapers.js         Photo wallpapers (from assets/) + gradient extras

  desktop/              macOS layout
    Desktop.jsx           Desktop area, icons, and URL ↔ window syncing
    Window.jsx            Draggable, resizable window frame
    MenuBar.jsx · Dock.jsx
    System.jsx            Power screens, dialogs, Spotlight, right-click menu

  mobile/               iPhone layout
    Phone.jsx             Shell, app open/close animation, gestures
    HomeScreen.jsx        Widgets, icon pages, dock, Spotlight
    Overlays.jsx          Lock screen, Notification/Control Centre, app switcher
    StatusBar.jsx · IosNotes.jsx · IosMessages.jsx · IosFiles.jsx

  apps/                 One component per app (used by both layouts)
    NoteBody.jsx          Shared renderer for a note's content

  icons/
    AppIcons.jsx          App icons and the system logo
    BrandIcons.jsx        GitHub / LinkedIn marks

  data/                 All the content (edit these, not the components)
    site.js               Profile, experience, projects, skills, certifications
    notes.js · fs.js · claude.js · messages.js · music.js · photos.js · linkedin.js

  styles/
    index.css             Imports every file below, in cascade order
    base.css              Theme tokens (dark + light) and resets
    desktop.css · shared.css · window-chrome.css · menus.css · dialogs.css
    power.css · reduced-motion.css · mobile.css
    apps/                 One stylesheet per app

  assets/
    wallpapers/           Photo wallpapers (see CREDITS.md inside)
    linkedin/             Optional photo/banner for the LinkedIn app
```

## Editing content

- **Profile, experience, projects, skills:** [`src/data/site.js`](src/data/site.js).
  Notes, Finder, Terminal and the Claude app all build from it.
- **Notes text:** [`src/data/notes.js`](src/data/notes.js).
- **Claude answers:** [`src/data/claude.js`](src/data/claude.js). A question
  is matched to the entry with the most keyword hits.
- **LinkedIn copy:** [`src/data/linkedin.js`](src/data/linkedin.js). Drop
  `photo.jpg` and/or `banner.jpg` into `src/assets/linkedin/` to use them;
  without them the GitHub avatar and a plain banner are shown.
- **Wallpapers:** add or delete images in `src/assets/wallpapers/`. They are
  sorted by filename, the first one is the default, and a number prefix like
  `01-` sets the order and is hidden from the name.
- **Photos:** put images in `public/photos/` and set `file` in
  [`src/data/photos.js`](src/data/photos.js).
- **Résumé:** replace `public/abhyudai-shrivastava-resume.pdf` and keep the
  same filename, or update `profile.resume`.

## Adding an app

1. Create `src/apps/MyApp.jsx` and, if it needs styles,
   `src/styles/apps/myapp.css` (import it in `src/styles/index.css`).
2. Add an icon to `src/icons/AppIcons.jsx`.
3. Register it in `APPS` in [`src/core/registry.jsx`](src/core/registry.jsx),
   and add its id to `DOCK` if it belongs there. For the phone, add it to
   `PAGE1` / `DOCK` in `src/mobile/HomeScreen.jsx`.

## Design notes

- **Theme:** tokens are custom properties on `.desktop` / `.ios`, and
  `[data-theme="light"]` overrides them. Appearance defaults to dark and can
  follow the OS setting.
- **URLs drive the windows:** opening a URL focuses that app, and focusing an
  app updates the URL, so the Back button and shared links work.
- **Storage:** appearance and wallpaper live in `localStorage`; "already
  booted" and "phone unlocked" live in `sessionStorage`. Every access is
  wrapped, so private browsing can't break the page.
- **Reduced motion:** `prefers-reduced-motion` turns off transitions and
  animations.

## Deploying

Pushes to `main` build and deploy to GitHub Pages through
[`.github/workflows/deploy.yml`](.github/workflows/deploy.yml). In the repo's
**Settings → Pages**, set **Source** to **GitHub Actions** (a one-time setup).

The site is a **user site** at `https://itsabhyudai.github.io/`, so the repo
must be named `itsabhyudai.github.io` and [`vite.config.js`](vite.config.js)
sets `base: '/'`.

To deploy by hand, run `npm run build` and publish `dist/` to any static host
that serves it at the root path.
