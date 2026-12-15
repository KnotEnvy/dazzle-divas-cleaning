# Dazzle Divas Cleaning

Marketing site for **Dazzle Divas Cleaning LLC**, a vacation-rental turnover and residential cleaning company in Volusia County, Florida. Live at https://www.dazzledivascleaning.com.

## Docs

| File | What it covers |
|---|---|
| [`handoff.json`](handoff.json) | Current state, invariants that must not be undone, gotchas, and next actions |
| [`AGENTS.md`](AGENTS.md) | Architecture, file map, conventions, and authoritative copy decisions |
| [`docs/motion.md`](docs/motion.md) | Home versions (`golden` / `flight`), motion engine, and animation rules |
| [`docs/agents.md`](docs/agents.md) | Agent-readiness endpoints (`/llms.txt`, `.md`, `proxy.js`, `/mcp`, ARD), WebMCP, smoke test |
| [`docs/contact-delivery.md`](docs/contact-delivery.md) | Quote form delivery (EmailJS / `LEAD_WEBHOOK_URL`) and Turnstile setup |
| [`docs/review-engine.md`](docs/review-engine.md) | Owner playbook for collecting Google reviews |
| [`REVAMP-PLAN.md`](REVAMP-PLAN.md) | Historical Phase 0–4 plan and baseline measurements |

## Stack

- Next.js 16.5.1 / React 19.3.1 (App Router), JavaScript, Tailwind CSS, framer-motion, lucide-react, `@modelcontextprotocol/server`
- Hosted on Vercel behind Cloudflare. **Pushing to `master` deploys to production.**
- Node.js 24 (pinned in `package.json` `engines` and `.nvmrc`)

## Quick start

```bash
npm ci
npm run dev     # local dev server on http://localhost:3000 (default version in site.version.js)
npm run build   # production build with Webpack
npm start       # serve the production build locally
```

Builds and development explicitly use Webpack because Turbopack rejects the existing favicon encoding and `next.config.js` aliases `#version/*` via Webpack.

## Site versions (`golden` and `flight`)

The site shares inner marketing pages while [`site.version.js`](site.version.js) selects which home page ships (`golden` = Golden Hour calm editorial, `flight` = Full Flight scroll film).

Golden Hour is the live version (the owner's choice, December 2026). Full Flight is kept on purpose: the owner wants to reuse its motion for the reviews and photos later, so do not delete `app/versions/flight/` or its assets as unused code.

Preview or run either version in dev:

```bash
NEXT_PUBLIC_SITE_VERSION=golden npm run dev
NEXT_PUBLIC_SITE_VERSION=flight npm run dev
```

Build both versions side by side into separate `NEXT_DIST_DIR` folders and serve them on separate ports:

```bash
NEXT_PUBLIC_SITE_VERSION=golden NEXT_DIST_DIR=.next-golden npx next build --webpack
NEXT_PUBLIC_SITE_VERSION=flight NEXT_DIST_DIR=.next-flight npx next build --webpack

NEXT_DIST_DIR=.next-golden npx next start -p 4481
NEXT_DIST_DIR=.next-flight npx next start -p 4482
```

(Only `site.version.js` sets the default when `NEXT_PUBLIC_SITE_VERSION` is unset.)

## Checks

```bash
npm run lint                                    # ESLint 9 flat config
npm test                                        # facts drift tests + quote-handler tests
npm run check:prices                            # after build: fails on dollar amounts outside policy
npm run check:seo -- http://localhost:4520      # against running server: sitemap, titles, JSON-LD, links
npm run smoke:agents -- http://localhost:4500   # against running server (optional Playwright): agent/WebMCP checks
npm run indexnow -- --dry-run                   # manual post-deploy IndexNow submission preview
```

## Environment

See [`handoff.json`](handoff.json) (`environment`) and [`docs/contact-delivery.md`](docs/contact-delivery.md) for server-side EmailJS variables, `LEAD_WEBHOOK_URL`, Turnstile, `NEXT_PUBLIC_GA_MEASUREMENT_ID`, `NEXT_PUBLIC_SITE_URL`, and `WEBMCP_OT_TOKEN`.

## Adding a page

Add new services or cities to `app/lib/business-facts.mjs` (updates `llms.txt`, Markdown, JSON-LD, and agent tools), then update `app/sitemap.js`, `app/components/home/ServicesSection.js` or `AreasSection.js`, `app/components/shell/SiteHeader.js`, and `app/components/Footer.js` (and `proxy.js` if adding a new route prefix). New guides only need a `GUIDES` entry in `app/components/guides/guides.js` and a `page.jsx`.
