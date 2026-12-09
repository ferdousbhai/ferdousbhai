# ferdousbhai.com

Personal site on Cloudflare Workers static assets. Work published here
can be any form (apps, extensions, agentic tools, infographics, video), so pages may use
client-side JavaScript and web fonts. Both are served from this origin: the Content Security
Policy allows scripts and fonts from `'self'` only, so vendor a library or font under `public/`
rather than linking a CDN. Agents read the site through llms.txt and the markdown twins.

Design work follows the skills in `.claude/skills/` (`landing-page-design`,
`redesign-existing-projects`, `design-to-motion`).

## Code index

- `content/index.md` — canonical content and frontmatter. The build reads the `## ` sections in
  order (first is the project list, second is contact), and each entry must be a
  `- [label](url): blurb` line; a blurb ending in a parenthetical such as `(coming soon)` renders
  it as a tag beside the name. Entries in the project list sit under `### ` group headings,
  which become the labels on the page (a swipeable shelf per group on a phone, filter chips
  over one grid on a laptop); entries above any group heading are labelled with the section's
  own heading; a group heading may end in a link, shown beside its label (`### Omarchy [All Omarchy
  apps](https://ferdousbhai.com/omarchy)`); the section's heading is the homepage's headline. `{projects}` in any
  frontmatter value is replaced with the project names. A missing section fails the build. Each
  entry is a card in a gallery, showing `public/img/work/<slug>.webp` (slug: the label
  lowercased, runs of other characters as `-`) and, when present, the looping clip `<slug>.mp4`
  with that picture as its poster.
- `content/products.json` — the one catalog of the Omarchy products (id, what it's for, source,
  page, install command). A page line `{install:<id>}` becomes that product's install command and
  `{omarchy-apps}` the list on `/omarchy` (third-party entries are for agents only).
  `replaces` names the Mac apps a product stands in for. iCloud for Omarchy's `install` is `/icloud/install.sh`, which is `install-everything.sh` of its
  releases (every iCloud app, and Recall when asked; that script, not this site, holds what it
  installs), and its `alone` is one app's own installer: a page line `{install:icloud icloud-notes}`
  becomes `/icloud-notes/install.sh`.
  Ghost's `packages/daemon/src/products.json` (shown by `ghost help products`) is a copy for agents: change this one, then copy
  it there. Its `host` entry is Ghost itself, which that guide's table skips.
- `motion/<slug>.html` — a project's clip as a scene: a 1280×800 stage whose `render(t)` sets
  everything from the time alone (helpers in `motion/lib.js`, model in `motion/keep-going.html`).
  The recorded clips and posters in `public/img/work/` are tracked; the repo no longer has a
  recorder, so a changed scene must be recorded outside it (step `render(t)` at 30 fps, encode with
  ffmpeg). Scenes hold invented sample content only: never a real person, address, file, message
  or location.
- `content/<slug>.md` — any other file is a page served at `/<slug>` (and `/<slug>.md`), with
  `title` and `description` frontmatter and a body in plain markdown: headings, paragraphs,
  bullet lists, fenced code, images on their own line (PNG or WebP under `public/img/`,
  sized at build time), inline code and links. Blocks are separated by blank lines. A heading
  ending in `{#id}` gets that id, for links to a section.
- `scripts/build.js` — renders all generated public representations: the pages, their markdown
  twins, llms.txt (the homepage markdown plus a page list) and llms-full.txt (every page's
  markdown), robots.txt, sitemap.xml, the stylesheet inlined in every page (and the gallery's,
  on the homepage alone), and `_headers` (cache policy and discovery Link headers per page,
  cache policy for assets), and every page's Open Graph and Twitter tags. `pnpm cards` also
  draws each route's 1200×630 share card (title, description and the page's first screenshot)
  with a headless Chromium into `public/img/og/` (the `chromium` command, or the one `CHROMIUM` names, such as
  `CHROMIUM=google-chrome-stable pnpm cards` on a machine without Chromium). The deploy has no browser, so the cards are
  tracked, and each name carries a hash of what the card shows: after a new page, title,
  description or first screenshot, the build fails until you run `pnpm cards` and commit
  `public/img/og/`.
- `public/favicon.svg`, `public/favicon.ico` (the same sun for Safari, which asks for it by name) and
  `public/img/` (with the drawn share cards in `public/img/og/` and the recorded project
  pictures and clips in `public/img/work/`) and `public/fonts/` (Geist and Geist Mono, OFL) —
  the tracked static assets
- Install commands in `content/products.json` are one line that always installs the latest release:
  `curl -fsSL https://ferdousbhai.com/<slug>/install.sh | sudo bash` (a product's `alone`, for one package,
  has `{package}` where its name goes). The address is this site's, and `public/_redirects` sends it to the
  script attached to the project's latest release, so a release never needs an edit here; the build fails
  when a command's address has no line in `_redirects`. Each project's own README may pin a version and
  SHA-256 for its own reasons (the Omarchy listing); the site does not.
- `public/_redirects` — each project's `/<slug>/install.sh` (the address earlier pages gave) to the install script attached to that project's latest release,
  `/icloud/install.sh`, which the build wrote until 2026-12, to `install-everything.sh` of iCloud for Omarchy's latest release,
  retired install paths to their replacement's script, and retired page paths to where their content moved
- `public/cloudmail-oauth/index.html` and `public/cloudmail-oauth.js` — Cloudmail's Cloudflare OAuth redirect
  page (its registered client's one redirect URL), which hands the code on to the person's own Worker and never to
  this site's server. They are copies of cloud-mail's `site/`: change them there, then copy them here
- `src/worker.js` — the only script, run for `/img/work/*.mp4` alone: static assets are served
  without byte ranges, and Safari plays video only from a server that answers a Range request
  with 206, so it slices the clip. Everything else is served by the assets directly.
- `cloudflare.config.ts` — Worker settings (name, compatibility date, the script, which paths run
  it first); `vite.config.ts` — what `cf dev` and `cf deploy` build through (Cloudflare's Vite
  plugin): it runs `scripts/build.js`, then Vite copies `public/` whole into the Worker's assets

Generated and gitignored outputs are every `public/*.html` and `public/*.md`, `public/llms.txt`,
`public/llms-full.txt`, `public/robots.txt`, `public/sitemap.xml`, and `public/_headers`. Do not
edit them directly.

## Commands

```sh
pnpm build
pnpm cards   # redraw share cards, then build
pnpm dev
```

Production deploys from `main` through Workers Builds; do not run the manual deploy script unless explicitly requested.

## Cloudflare CLI

Use the `cf` CLI alone for Cloudflare work in this repository: deploys, builds and
their logs, secrets, D1, R2, Tunnels and network routes. No Wrangler, as a command,
a config file or a dependency. Find commands with
`cf cli search "<what you want to do>"`, then check `<command> --help`.
