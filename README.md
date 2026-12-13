# Arpit Yadav — Portfolio

**Live:** https://arpit-yadav-dev.github.io/

My portfolio, built like a streaming app: a featured-title hero, content rails, project "episode pages", career "seasons" and an end-credits screen. The whole site works with the arrow keys like a TV remote (press `?` on the site for all controls).

Built with Vite, React, TypeScript, Tailwind CSS and Motion. No tracking.

## Run it locally

Needs Node.js 20.19+ (or 22.12+).

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # production build into dist/
npm run preview    # serve the production build
npm run lint       # ESLint
npm run format     # Prettier
```

## Edit the content

All text lives in `src/data/`. Edit these files; you should not need to touch any components.

| File           | What it controls                                                                                                                                   |
| -------------- | -------------------------------------------------------------------------------------------------------------------------------------------------- |
| `profile.ts`   | Name, title, location, email, GitHub, LinkedIn, the hero meta row and one-line tagline, About text (search previews), education, optional headshot |
| `projects.ts`  | Featured work cards and each episode page (synopsis, episodes, cast, behind the scenes)                                                            |
| `seasons.ts`   | Experience, newest first                                                                                                                           |
| `stack.ts`     | Tech stack signal chain: each stage and the tools under it                                                                                         |
| `platforms.ts` | Devices in the hero player (TV / Desktop / Web) and their platforms                                                                                |
| `labs.ts`      | Labs: side-project "pilot episodes" and the transcoder pipeline stages                                                                             |
| `credits.ts`   | The credit roll at the end of the page and the footer note                                                                                         |
| `site.ts`      | Site URL, top-bar sections, remote controls list, and the search / link-preview text (`seo`)                                                       |

Notes:

- **Resume:** replace `public/Arpit-Yadav-Resume.pdf` with the real file (keep the same name).
- **Headshot:** put an optimized image in `public/` (for example `headshot.webp`) and set `headshot` in `profile.ts`.
- **A new project:** add an entry to `projects.ts`. Its `art` must be one of the existing illustrations (`src/components/art/ProjectArt.tsx`); add a new drawing there if needed. Leave out `behindTheScenes`, or leave `cast` empty, to hide those blocks.
- **Search and link previews:** the page title, description, Open Graph / Twitter tags and structured data are generated from `site.ts` and `profile.ts` at build time (see `vite.config.ts`). The share image is `public/og-image.png` (1200×630); update `public/sitemap.xml`'s `lastmod` when content changes.

## How deployment works

Every push to `main` runs `.github/workflows/deploy.yml` on GitHub Actions:

1. Install with `npm ci`, then lint, check formatting and build.
2. Upload `dist/` with `actions/upload-pages-artifact`.
3. Publish it with `actions/deploy-pages`.

The site updates about a minute after a push. Watch progress in the repo's **Actions** tab; a failed lint, format check or build stops the deploy and the live site stays as it was. You can also re-run a deploy from the Actions tab ("Run workflow").

GitHub Pages is set to **Settings → Pages → Source: GitHub Actions**. Project pages use hash links (`#/work/<slug>`), so no single-page-app fallback is needed; `public/404.html` is the "No signal" page for mistyped URLs.

## Project layout

```
src/
  data/         all editable content
  components/   page sections, cards, dialogs and original SVG art (components/art)
  nav/          D-pad engine: zones, focus ring, input-mode tracking, remote hint
  hooks/        hash route for episode pages, hotkeys, scroll state
  styles/       design tokens (Tailwind @theme), global styles, self-hosted fonts
public/         static files copied as-is (resume, OG image, icons, robots, sitemap, 404)
```

### D-pad navigation in one paragraph

Mark a group of focusable things with `<FocusZone kind="row|column|grid">` and each item with `data-nav-item`. Arrow keys move along a zone; past its end they jump to the nearest zone in that direction and restore that zone's last-focused item, like TV rails. Each zone has one Tab stop (roving tabindex), and a single animated ring follows focus in keyboard mode. See `src/nav/engine.ts`.
