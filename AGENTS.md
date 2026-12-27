# ferdousbhai.com

Personal site on Cloudflare Workers static assets. Work published here
can be any form (apps, extensions, agentic tools, infographics, video), so pages may use
client-side JavaScript and web fonts. Both are served from this origin: the Content Security
Policy allows scripts and fonts from `'self'` only, so vendor a library or font under `public/`
rather than linking a CDN. Agents read the site through llms.txt and the markdown twins.

Design work follows the skills in `.claude/skills/` (`landing-page-design`,
`redesign-existing-projects`, `design-to-motion`).

## Code index

- `content/index.md`: canonical content and frontmatter. The build reads the `## ` sections in
  order (first is the project list, second is contact); each project entry must be a
  `- [label](url): blurb` line (contact entries may carry a `Label: ` prefix and omit the blurb).
  Entries in the project list sit under `### ` group headings, which become the labels on the page
  (filter chips over a dense 2-column grid on a phone and a 3-column grid on a laptop); entries above
  any group heading are labelled with the section's own heading; a group heading may end in a link,
  shown beside its label (`### Omarchy [All Omarchy apps](https://ferdousbhai.com/omarchy)`); the
  section's heading is the homepage's headline. Optional `order` frontmatter lists comma-separated
  project labels to show first in the All gallery while keeping each card in its `### ` group for
  chip filtering. `{projects}` in any frontmatter value is replaced
  with the project names. A missing section fails the build. Each entry is a card in a gallery,
  showing `public/img/work/<slug>.webp` (slug: the label lowercased, runs of other characters as
  `-`) and, when present, the looping clip `<slug>.mp4` with that picture as its poster.
- `content/products.json`: the one catalog of the Omarchy and macOS products (id, what it's for,
  source, page, `platforms`, `install`, optional `install_macos`, `note`, `mac_note`). A page line
  `{install:<id>}` becomes that product's Omarchy install command, `{install-macos:<id>}` becomes
  its macOS install command, `{install:<id> <package>}` expands its `alone` command with `{package}`
  replaced (one iCloud app or one Messages package), `{omarchy-apps}` renders the list on `/omarchy`,
  and `{mac-apps}` renders the macOS list on `/mac` (third-party entries are for agents only).
  Cards on the homepage automatically render a quiet `macOS` tag when their product lists `"macos"`
  in `platforms`, and the build publishes `public/products.json` at `/products.json`. `replaces`
  names the Mac apps a product stands in for. Our own `install.sh` commands are one line that always
  installs the latest release: `curl -fsSL https://ferdousbhai.com/<slug>/install.sh | sudo bash`
  (or `| bash` for user-space and macOS installers; with `{package}` in the slug or `-s -- {package}`
  for `alone`; Ghost uses `omarchy pkg add ghost` on Omarchy and `install.sh | bash` on macOS, Ghost
  Decision 0.8B uses `omarchy models use ghost-decision-0.8b`, and third-party entries keep their own
  commands). The build fails when a `/<slug>/install.sh` command has no line in `public/_redirects`.
  Each project's own README may pin a version and SHA-256 (for the Omarchy listing); this site does
  not. Ghost's `packages/daemon/src/products.json` (shown by `ghost help products`) is a copy for
  agents: change this one, then copy it there. Its `host` entry is Ghost itself, which that guide's
  table skips.
- `motion/<slug>.html`: a project's clip as a 1280×800 scene whose `render(t)` sets everything from
  the time alone (helpers in `motion/lib.js`, model in `motion/ghostbuild.html`). The recorded clips
  and posters in `public/img/work/` are tracked; this repo has no recorder, so record a changed
  scene outside it (step `render(t)` at 30 fps, encode with ffmpeg). Scenes hold invented sample
  content only: never a real person, address, file, message or location.
- `content/<slug>.md`: any other file is a page served at `/<slug>` (and `/<slug>.md`), with
  `title`, `description` and optional `seo_title` frontmatter and a body in plain markdown: headings, paragraphs,
  bullet lists, fenced code, images or `.mp4` clips on their own line (PNG, WebP, or `.mp4` with a
  sibling `.webp` poster under `public/img/`, sized at build time), bold, inline code and links.
  Blocks are separated by blank lines. A heading ending in `{#id}` gets that id, for links to a
  section.
- `content/blog/<slug>.md`: blog posts with `title`, `description` and `date` (`YYYY-MM-DD`)
  frontmatter, sorted newest-first. The build generates `/blog` (`public/blog.html` + `/blog.md`),
  each post at `/blog/<slug>` (`public/blog/<slug>.html` + `/blog/<slug>.md`), and an RSS 2.0 feed
  at `/blog/rss.xml` (linked via `<link rel="alternate" type="application/rss+xml">`), plus
  inclusion in `llms.txt`, `llms-full.txt`, `sitemap.xml`, and `public/img/og/blog-*.png`.
- `scripts/build.js`: builds the generated public outputs (`public/*.html`, markdown twins,
  `public/gallery-<hash>.js` which lazy-loads and plays visible homepage clips, `public/copy-<hash>.js`
  which adds copy buttons on code blocks, `llms.txt` with the
  homepage markdown and page list, `llms-full.txt` with every page, `robots.txt`, `sitemap.xml`,
  the inlined base stylesheet plus homepage-only gallery styles or subpage-only prose/mono styles,
  `_headers` with cache policy and Link headers, and Open Graph/Twitter tags). `pnpm cards` also
  draws each route's 1200×630 share card (title, description and the page's first screenshot) with
  a headless Chromium into `public/img/og/` (`chromium`, or `CHROMIUM`, such as
  `CHROMIUM=google-chrome-stable pnpm cards`), optimizing it with `magick` when available. The
  deploy has no browser, so the cards are tracked, and each name carries a hash of what the card
  shows: after a new page, title, description or first screenshot, the build fails until you run
  `pnpm cards` and commit `public/img/og/`.
- Tracked static assets: `public/favicon.svg`, `public/favicon.ico` (the same sun for Safari),
  `public/img/` (drawn share cards in `public/img/og/`, recorded project pictures and clips in
  `public/img/work/`), and `public/fonts/` (Geist and Geist Mono, OFL).
- `public/_redirects`: sends each project's `/<slug>/install.sh` to the install script attached to
  that project's latest release (including `/icloud/install.sh` to iCloud for Omarchy's
  `install-everything.sh`, which holds what it installs), plus retired install paths and retired
  page paths. A new release never needs an edit here.
- `public/cloudmail-oauth/index.html` and `public/cloudmail-oauth.js`: Cloudmail's Cloudflare OAuth
  redirect page (its registered client's one redirect URL), which hands the code on to the person's
  own Worker and never to this site's server. They are copies of cloudmail's `site/`: change them
  there, then copy them here.
- `src/worker.js`: the only Worker script, run for `/img/work/*.mp4` alone. Static assets are served
  without byte ranges, and Safari plays video only from a server that answers a Range request with
  206, so it slices the clip; everything else is served directly by assets.
- `cloudflare.config.ts`: Worker settings (name, compatibility date, entrypoint, which paths run
  the Worker first).
- `vite.config.ts`: build entry for `cf dev` and `cf deploy` (Cloudflare's Vite plugin); runs
  `scripts/build.js`, then copies `public/` whole into the Worker's assets.

Generated and gitignored outputs are every `public/*.html` and `public/*.md`, `public/blog/`,
`public/copy-*.js`, `public/gallery-*.js`, `public/llms.txt`, `public/llms-full.txt`,
`public/products.json`, `public/robots.txt`, `public/sitemap.xml`, and `public/_headers`. Do not edit them directly.

## Commands

```sh
pnpm build
pnpm lint
pnpm lint:prose
pnpm test
pnpm cards   # redraw share cards, then build
pnpm dev
pnpm run deploy
```

`pnpm build` runs `oxlint --deny-warnings` (extending `@ferdousbhai/oxlint-anti-slop`) and
`scripts/build.js` runs `slop-detector --max-warnings=0` against `content/**` (configured in
`.slopdetector.json`, including `no-em-dash: "error"`), so code and prose slop fail before deploy.

## Audit, UI & Ship Rules

- **Subtractive UI & clean copy**: cut redundant sections, controls, and filler; never repeat a CTA, link, or logo already visible on the same screen; drop restating subtitles, defensive hedges, and stale counts.
- **Accurate media & comparisons**: keep `motion/*.html`, recorded clips/posters in `public/img/work/`, `content/products.json`, and tables aligned with live releases; never mix incomparable tiers or units on one scale.
- **Security & SEO**: never trust raw `X-Forwarded-Host`/`Proto` on cached responses; ship `Content-Security-Policy` (with `frame-ancestors 'none'` and exact style hashes), `X-Content-Type-Options`, `Referrer-Policy`, `Permissions-Policy`, and `Strict-Transport-Security` across static assets and Worker responses (`405`/`416`), keep immutable `Cache-Control` on `/img/og/*` and hashed scripts, and keep per-page `canonical`, OG tags, `sitemap.xml`, and `robots.txt` valid.
- **Verify locally**: run `pnpm lint`, `pnpm lint:prose`, `pnpm test`, `pnpm build`, and headless desktop (`1440x900`) + mobile (`390x844`) visual checks via an isolated `agent-browser --session ferdousbhai` (always closed in a `trap`; never `close --all`).
- **Ship means live**: push `main`, watch any triggered CI green, deploy production via `pnpm run deploy` (`cf deploy`; never `pnpm deploy`) when Workers Builds does not auto-deploy, and verify `https://ferdousbhai.com` live (HTTP 200, security headers, redirects, Range 206, and OG cards).

## Cloudflare CLI

Use the `cf` CLI alone for Cloudflare work in this repository: deploys, builds and
their logs, secrets, D1, R2, Tunnels and network routes. No Wrangler, as a command,
a config file or a dependency. Find commands with
`cf cli search "<what you want to do>"`, then check `<command> --help`.
