# ritik.cc

Portfolio of Ritik Jaiswal, Senior Software Engineer. React 19, TypeScript and Vite, prerendered to static HTML.

## Commands

Node 22.6 or newer is recommended (the token and résumé scripts run TypeScript directly).

| Command | What it does |
|---|---|
| `npm install` | Install the site and the UI library |
| `npm run dev` | Local development |
| `npm run check` | Lint, library tests and production build |
| `npm run build` | Static output in `dist/` |
| `npm run preview` | Serve the built site |
| `npm run resume` | Regenerate `scripts/resume.html` from the content file |

## Deploying on Cloudflare Pages

| Setting | Value |
|---|---|
| Build command | `npm run build` |
| Build output directory | `dist` |
| Node version | read from `.node-version` |
| `GOOGLE_SITE_VERIFICATION` (optional variable) | the `content` value of Search Console's HTML tag |

`public/_headers` sets caching and keeps `pages.dev` addresses out of search. `public/404.html` is served for unknown URLs.

## Mobile first

Base CSS targets a phone. Add room with `min-width` queries only, and keep touch targets at least 44px.

## Boot splash

Lives inline in `index.html`. It plays on every page load for about two seconds, a tap skips it,
and it is turned off for people who prefer reduced motion.

## Layout

- `packages/ui` is **@ritik/ui**, the design system and component library
- `src/content/profile.ts` holds every fact and line of copy
- `src/pages` has the home page and the live design system page (`/system/`, `npm run dev` only; left out of production builds)

## Updating content

Edit `src/content/profile.ts`. For the résumé, run `npm run resume`, open `scripts/resume.html` in a browser,
print to PDF (A4) and save it as `public/documents/resume.pdf`.

## Design system

Tokens live in `packages/ui/src/tokens.ts` and generate `tokens.css`. Change tokens there, never in the CSS.
Tests check WCAG AA contrast in both themes.

Components: Button, Container, Section, Cluster, Card, Tag, TagList, Stat, StatGroup, Timeline,
Tabs, SegmentedControl, NavBar, ThemeToggle, DotMeter.

While editing the library alongside the site, rebuild it with `npm run build:ui`.
