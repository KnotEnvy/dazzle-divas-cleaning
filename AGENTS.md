# Dazzle Divas Cleaning — Agent Guide

> **Picking this up cold?** Read `handoff.json` first — it carries current status, the invariants you
> must not undo, known environment gotchas, and prioritized next actions. `docs/motion.md` covers the
> two home versions and motion rules, `docs/agents.md` covers agent-readiness endpoints and tools,
> and `REVAMP-PLAN.md` holds the historical Phase 0–4 record. This file is the architecture and
> conventions reference.

Purpose: Give LLM agents enough context to safely modify and extend this Next.js app without breaking deployment, linting, or UX.

## Project Summary
- Framework: Next.js 16.5.1 (App Router), React 19.3.1
- Styling: Tailwind CSS (custom brand colors), globals in `app/globals.css`
- UI libs: `framer-motion`, `lucide-react`, `@modelcontextprotocol/server`
- Hosting: Vercel (auto-deploy on GitHub push)
- Path: Project root is `dazzle-divas-cleaning/`

## Active Entry Points
- Home route: `app/page.js` (`revalidate = 86400`, computes `lastYear`) → imports `Home` from `#version/Home`, which `next.config.js` aliases to `app/versions/<active>/Home.js` (`golden` or `flight`, selected by `site.version.js` or `NEXT_PUBLIC_SITE_VERSION`).
- Layout (server): `app/components/Layout.js` wraps pages with `SmoothScroll` (client leaf) and server-rendered `Footer` (uses `Scene`, `Piece`, `MotionToggle`, `Perch`). Slim by design — no header (each top-level page owns its own header).
- Marketing pages route group: `app/(marketing)/layout.jsx` wraps inner marketing pages in server-rendered `PageShell` (`SiteHeader` + `Footer` + `StickyQuotePill`). Home does NOT use this group — both versions keep `home/HomeHeader.js`.
- Global App metadata: `app/layout.js` (App Router metadata API). One linked JSON-LD graph (`LocalBusiness` `/#business` + `WebSite` `/#website`) as a plain `<script>` tag (never `next/script`), built by `app/lib/structured-data.mjs` from `app/lib/business-facts.mjs`, with no `aggregateRating` or `review` markup (Google forbids ratings copied from another site; the visible reviews stay), plus `hasMap` and the Google Maps URL in `sameAs`. `/#business` is the one organisation node: there is no separate `/#organization`. Also emits `<link rel="ard" href="/.well-known/ard.json">`, pre-hydration `data-motion="off"` check (including `navigator.webdriver`), `ButterflyDefs`, `ButterflyCompanion`, `DisplayType`, `Analytics`, and `agent/WebMcpTools.js`. Static weight-400 `Fraunces` (normal + italic) and `Inter` with `DisplayType` deferring display serif downloads on home until after first paint.
- Dynamic OG cards: `app/opengraph-image.js` (1200×630) and `app/twitter-image.js` are file-based image conventions that auto-apply to all routes — do NOT set `openGraph.images` in per-page metadata or you'll override them.

## Key Components (active)
- `app/versions/golden/` & `app/versions/flight/` — the two home page versions (`golden` = Golden Hour calm editorial; `flight` = Full Flight scroll film with `Hud` chapter clock, `SheetFilm` frame sequence in `public/video/frames/sheet-drop/`, and `WarmImages`). Both share `HomeHeader`, `GallerySection`, `FAQ`, `MobileActions`, `Layout`/`Footer`, and import shared data arrays (`services`, `serviceAreas`, `getBenefits`, `testimonials`) from `app/components/home/`.
- `app/components/home/` — `HomeHeader.js` (untinted glass header), `DisplayType.js`, `GallerySection.js` (polaroid table + lightbox), `MobileActions.js` (call / quote bar below `lg`; shows once `#hero-actions` scrolls away and hides while the quote form card is on screen), `CompareServices.js` (lazy-loaded comparison dialog), `SecondaryService.js`, `FAQAccordion.js` (8 home panels), `guarantee.js`, plus shared data exports in `ServicesSection.js` (`services`), `AreasSection.js` (`serviceAreas`), `BenefitsSection.js` (`getBenefits`), and `TestimonialsSection.js` (`testimonials`: eight, five of them Google reviews).
- `app/components/butterfly/` — `Butterfly.js` (3D CSS-hinged wings + `wings.js`), `ButterflyDefs.js`, `ButterflyCompanion.js` (one companion flying between `[data-perch]` anchors), `Perch.js`.
- `app/components/motion/` — `engine.js` (shared rAF loop + `prefersReducedMotion`), `Scene.js` (`Scene` + keyframed `Piece`), `Reveal.js` (batched native `IntersectionObserver` + CSS transitions for `Reveal`/`StaggerGroup`/`StaggerItem` — moves via transform only and never changes opacity so text stays readable to agents and captures), `MagneticButton.js` (moves only its inner label span toward the pointer while the button/link click target stays fixed), `LoopVideo.js`, `MotionToggle.js`, `StickyQuotePill.js`. `ParallaxLayer.js` is gone. Zero `framer-motion` in initial page bundles; `framer-motion` is dynamically loaded only for the Polaroid gallery (`gallery/PolaroidGalleryLoader.js`) and service comparison modal (`home/CompareServices.js`).
- `app/components/inner/` — shared editorial art helpers for marketing pages: `Cutout.js` (sizes cutouts from `public/images/story/{pieces,scene}/manifest.json`), `SectionIntro.js`, `subjects.js`, `intensity.js`, `inner.module.css`.
- `app/components/inner-local/` — shared local/guide/404 art helpers: `LostButterfly.js` (interactive 404 bubble), `ReadingTrail.js` (guide TOC with moving butterfly perch), `guideArt.js`, `photos.js`, `towns.js`, `keepNames.js`, `intensity.js`, `lost.module.css`.
- `app/components/agent/` — `WebMcpTools.js` (idle-loads and registers `app/lib/agent-tools.mjs` via `webmcp-adapter.mjs` only when browser WebMCP is available).
- `app/components/FAQ.js`, `ContactForm.js`, `CompetitiveServices.js`, `PrivacyPolicy.js`, `TermsOfService.js`, `Footer.js`, `Layout.js`.
- `app/components/shell/` — `SiteHeader.js` (dark sticky header w/ scroll progress + dropdown nav), `PageShell.js` (wraps marketing pages), `Breadcrumbs.js` (visual + JSON-LD).
- `app/components/service/` — `ServiceHero.js`, `AtAGlance.js`, `ProcessSteps.js`, `IncludedChecklist.js`, `PricingGrid.js`, `BeforeAfter.js`, `ServiceFAQ.js`, `CrossSell.js`, `CTABand.js`. Section components that take icons as props (`AtAGlance`, `ProcessSteps`, `IncludedChecklist`, `PricingGrid`, `CrossSell`) are SERVER components — leave `'use client'` off so icon function refs don't cross the RSC boundary.
- `app/components/city/` — `LocalContext.js`, `ServiceAreaMap.js` (layered coastal scene + neighborhood flags), `NeighborhoodGrid.js`.
- `app/components/faq/FAQAccordion.js` — categorized accordion w/ search and `FAQPage` JSON-LD.

Routes:
- `/` home (`#version/Home`)
- `/services` hub page + 7 detail pages: `/services/vacation-rental-turnover`, `/services/emergency-cleaning`, `/services/property-management`, `/services/residential-house-cleaning`, `/services/deep-cleaning`, `/services/eco-friendly-cleaning`, `/services/move-in-move-out-cleaning`. Custom-quoted services (residential, deep, eco-friendly, move-in/move-out) have no published price grid; Service JSON-LD uses `@id: ${SITE_URL}${PATH}#service` with `provider: { '@id': `${SITE_URL}/#business` }`.
- `/cleaning` hub page + 7 city landing pages: `/cleaning/ormond-beach`, `/cleaning/daytona-beach`, `/cleaning/new-smyrna-beach`, `/cleaning/port-orange`, `/cleaning/ponce-inlet`, `/cleaning/daytona-beach-shores`, `/cleaning/ormond-by-the-sea` (`LocalBusiness` schema with `areaServed`/`geo`/`serviceArea`, `@id: …#localbusiness`, and `parentOrganization`).
- `/pricing` — the only page that publishes prices; `priceSpecification` schema for turnover tiers. Components in `app/components/pricing/`.
- `/about` — `AboutPage` schema; a JSX comment reserves the "Meet the team" section until the owner supplies names and photos. Components in `app/components/about/`.
- `/guides` + `/guides/<slug>` — seven host guides. **Single source of truth is `app/components/guides/guides.js`** (`GUIDES` array). `app/sitemap.js` and `app/lib/agent-markdown.mjs` import it, so a new guide only needs a registry entry and a `page.jsx`. Shared layout in `app/components/guides/GuideLayout.js`.
- `/faq`, `/privacy-policy`, `/terms-of-service`.
- `/review` and `/reviews` — **route handlers, not pages**: `force-static` 302 redirects to the Google write-a-review link and Maps profile. Link with a plain `<a>`, not `next/link` (prefetch would follow the cross-origin redirect and log a CORS error). Keep out of the sitemap and `llms.txt`.
- Machine/agent routes: `app/robots.txt/route.js`, `app/sitemap.js` (30 routes), `app/llms.txt/route.js`, `app/llms-full.txt/route.js`, `app/md/[[...path]]/route.js` (paired with `proxy.js` and `next.config.js` `.md` rewrites), `app/mcp/route.js` (`/mcp` read-only Streamable HTTP MCP server), `app/mcp/server-card/route.js` (`/mcp/server-card` and `/.well-known/mcp/server-card.json`), `app/api/agent/ai-catalog/route.js` (`/.well-known/ard.json` ARD manifest and `/.well-known/ai-catalog.json`).

## RSC server/client boundary rules (Phase 1 lesson)
- Page files in `app/(marketing)/**/page.jsx` are SERVER components so `export const metadata` works and JSON-LD `<script>` tags can be inlined without hydration cost.
- When a server page passes a `lucide-react` icon (a forwardRef component) as a *prop* to a client component, Next.js fails with "Functions cannot be passed directly to Client Components." Fix: keep the receiving component as a server component (no `'use client'`), so the icon ref stays server-side and renders to SVG before the children prop crosses to any inner client primitive (`Reveal`, `StaggerItem`, `motion.*`).
- Server components: `Layout.js`, `PageShell.js`, `Breadcrumbs.js`, `ServiceHero.js`, `CTABand.js`, `ServiceAreaMap.js`, `StaticPolaroidPreview.js`, `Cutout.js`, `SectionIntro.js`, `AtAGlance.js`, `ProcessSteps.js`, `IncludedChecklist.js`, `PricingGrid.js`, `CrossSell.js`. Client components (`'use client'`): `motion/*`, `BeforeAfter.js`, `ServiceFAQ.js`, `faq/FAQAccordion.js`, `SiteHeader.js`, `HomeHeader.js`, `SmoothScroll.js`, `PolaroidGalleryLoader.js`, `ButterflyCompanion.js`, `LostButterfly.js`, `ReadingTrail.js`, `WebMcpTools.js`, `GuideLayout.js`, `GuideParts.js`.

## Styling Conventions
- Brand colors in `tailwind.config.js` (`diva-pink`, `diva-cyan`, `diva-navy`, `diva-gold`, `diva-sand`).
- “Glass” UI: `bg-white/20 border-white/30 text-white placeholder-white/70 focus:ring-pink-400`.

## Images
- Use `next/image` for all images:
  - Backgrounds: `Image` with `fill` + `className="object-cover"`.
  - Grid items: wrap with aspect container (e.g., `relative aspect-[4/3]`) + `Image fill`.
  - Avatars/logos: `Image` with explicit `width`/`height`.
- Assets are in `public/images` (plus `public/video` for ambient clips and `sheet-drop` frames).
- Image optimization is enabled via `next.config.js` (`images.unoptimized: false`, WebP/AVIF, device sizes, 1-year `minimumCacheTTL`, `/images/:path*` 30-day `Cache-Control`).
- **`sizes` must describe the width the image actually renders at.** A full-bleed `fill` background is `sizes="100vw"`. Fixed Aug 2026.
- Source images are capped at 2560px on the longest side, JPEG q~85. Originals are archived outside the repo at `../_image_backup_20260819/`.

## Forms & EmailJS
- All dispatch is server-side; prefer `EMAILJS_SERVICE_ID`, `EMAILJS_TEMPLATE_ID`, `EMAILJS_PUBLIC_KEY`, optional `EMAILJS_PRIVATE_KEY`. The legacy public names below are fallbacks only.
- See `docs/contact-delivery.md` for Turnstile and webhook setup, deployment gates and delivery limitations.
- Contact form lives in `app/components/ContactForm.js` (used by `golden/Contact.js` and `flight/Dusk.js`).
- Env vars (public):
  - `NEXT_PUBLIC_EMAILJS_PUBLIC_KEY`
  - `NEXT_PUBLIC_EMAILJS_SERVICE_ID`
  - `NEXT_PUBLIC_EMAILJS_TEMPLATE_ID`
- Security hygiene: client-side sanitization plus server-side validation, a honeypot field, and an IP rate limit in `app/api/quote/route.js` (see "Lead capture" below).

## SEO & Metadata
- Root metadata in `app/layout.js` (title/description, LocalBusiness + WebSite JSON-LD without rating or review markup, from `app/lib/business-facts.mjs`, preconnect/dns-prefetch hints).
- **JSON-LD must be a plain `<script>` in a server component — never `next/script`.** `<Script strategy="beforeInteractive">` queues the tag through `self.__next_s` and injects it client-side, so the schema is absent from the served HTML. Google executes JS and usually still sees it; AI/LLM crawlers read raw HTML and saw nothing. Fixed Aug 2026.
- **Per-page titles must NOT include the brand.** `app/layout.js` sets `template: "%s | Dazzle Divas Cleaning"`. Adding the brand in a page's own `metadata.title` produces a doubled suffix. Budget: title ≤ 70 chars, description ≤ 160 chars, both measured after the template is applied.
- Per-route metadata via `export const metadata` in each `page.jsx` (title, description, canonical, OG title/description/url — DO NOT set `openGraph.images`; the dynamic generators handle that).
- Per-page schemas inlined as `<script type="application/ld+json">` in page JSX:
  - Service pages: `Service` (with `provider`, `areaServed`, `hasOfferCatalog`) + `FAQPage` (via `ServiceFAQ`) + `BreadcrumbList` (via `Breadcrumbs`)
  - City pages: `LocalBusiness` (with `areaServed`, `geo` coordinates, `serviceArea` GeoCircle, `parentOrganization`) + `BreadcrumbList`
  - `/faq`: `FAQPage` (via `FAQAccordion`) + `BreadcrumbList`
- `app/robots.txt/route.js` allows every crawler in one group (so rules and `Content-Signal` apply to each named AI bot) and points to the sitemap. The crawler list lives in `business-facts.mjs`.
- `app/sitemap.js` enumerates all 30 page routes (home, `/services` + 7 services, `/cleaning` + 7 cities, `/pricing`, `/about`, `/faq`, `/guides` + 7 guides, `/privacy-policy`, `/terms-of-service`) with constant `lastModified` dates. Set `NEXT_PUBLIC_SITE_URL` for accurate URLs.
- `/llms.txt` and `/llms-full.txt` are generated route handlers (`app/lib/agent-markdown.mjs`). Do not recreate `public/llms.txt`: it would shadow the route.

## Deployment
- Vercel auto-build on push to GitHub.
- `next.config.js` is the single source of truth — `#version` webpack alias, `NEXT_DIST_DIR`, rewrites (`.md` pages, `/.well-known/ard.json`, `/.well-known/ai-catalog.json`, `/.well-known/mcp/server-card.json`), `Link` headers (and a `Vary: Accept` that Next replaces on HTML responses; see `docs/agents.md`) on Markdown-capable paths, image optimization (WebP/AVIF, deviceSizes, imageSizes, 1-year cache TTL), `poweredByHeader: false`, `compress: true`.
- Scripts (`package.json`): `dev`, `build`, `start`, `lint`, `test`, `check:seo`, `check:prices`, `smoke:agents`, `indexnow`. (The old `export` and gh-pages `deploy` scripts were removed; `next export` no longer exists since Next 14 and Vercel deploys on push.)

## Linting & Safety Rules
- `npm run lint` runs ESLint 9 using `eslint.config.mjs`; Next 16 removed `next lint`.
- Keep decorative sparkle values deterministic across server/client renders; do not use `Math.random()` during render.
- ESLint: `react/no-unescaped-entities` is enforced. Escape quotes in JSX text:
  - `'` → `&apos;` or use `&lsquo;/&rsquo;`; `"` → `&quot;` or `&ldquo;/&rdquo;`.
- Hooks: Do not call hooks conditionally. In sparkles components, `useMemo` is called before any early returns; check `prefersReduced` after creating `dots`.

## Accordions and collapsible content
- **Answers stay mounted in the DOM at all times.** Never `{isOpen && <answer/>}`. Open/closed is a CSS `grid-template-rows: 0fr/1fr` transition on a wrapper with `overflow-hidden`, so crawlers and AI assistants read the text without a click. Applies to `home/FAQAccordion.js`, `faq/FAQAccordion.js`, and `service/ServiceFAQ.js`. Fixed Aug 2026 — this alone took `/faq` from 355 to 1,117 crawlable words.

## Accessibility
- Minimum tap target 44x44 on mobile (24x24 is the absolute WCAG 2.2 AA floor). Wrap small visual elements in a padded button rather than enlarging the visual.
- Every icon-only button needs an `aria-label`.
- Mobile menu button has `aria-label` and `aria-expanded`.
- Modals have `role="dialog"` and `aria-modal`. Escape closes the image modal.
- Consider adding a focus trap for modals if you expand modal features.

## Editing Tips for Agents
- Keep static sections server-rendered; factor large static arrays outside components to avoid re-creation on each render.
- Use `next/image` everywhere (no raw `<img>` in active code).
- Keep legal pages’ content updated (effective/last updated dates) and avoid introducing unescaped quotes.
- When adding new routes, use App Router conventions (create `app/route/page.jsx`).
- If adding more SEO data, prefer `app/layout.js` metadata API; avoid `next/head` in client components.

## Environment Variables
- Required (client):
  - `NEXT_PUBLIC_EMAILJS_PUBLIC_KEY`
- Optional:
  - `NEXT_PUBLIC_EMAILJS_SERVICE_ID`
  - `NEXT_PUBLIC_EMAILJS_TEMPLATE_ID`
  - `NEXT_PUBLIC_GA_MEASUREMENT_ID` (GA4 loads only when set)
  - `NEXT_PUBLIC_SITE_URL` (sitemap and canonicals)
  - `LEAD_WEBHOOK_URL` (server-side; forwards `/api/quote` submissions to a durable destination)
  - `NEXT_PUBLIC_SITE_VERSION` (`golden` or `flight`, overrides `site.version.js`)
  - `NEXT_DIST_DIR` (alternate `.next` dir for side-by-side builds)
  - `WEBMCP_OT_TOKEN` (Chrome WebMCP Origin-Trial response header)

## Runtime
- Next.js 16.5.1 with React/React DOM 19.3.1. Node 24 remains pinned. `dev` and `build` explicitly select Webpack: Turbopack rejected the existing favicon encoding and `#version` uses the webpack alias. Do not remove `--webpack` without verifying both.
- Node.js 24, pinned by `engines.node: "24.x"` in `package.json` (this overrides the Vercel dashboard setting) and `.nvmrc` for local parity. Node 20 is deprecated on Vercel from 1 Oct 2026. Original deployment verified on Node 24.14.0; local upgrade uses Node 24.21.0.
- PostCSS config is `postcss.config.js` (tailwindcss + autoprefixer). A duplicate `postcss.config.mjs` was removed in Sep 2026; Next only ever read the `.js` one.
- `tsconfig.json` is present although the project is JavaScript. With it present, Next ignores `jsconfig.json` (whose `@/` path aliases are unused). Removing `tsconfig.json` is possible but untested; leave it unless you verify a byte-identical build.

## Dev Commands & Checks
- Start dev: `npm run dev` (override version with `NEXT_PUBLIC_SITE_VERSION=flight npm run dev`)
- Lint: `npm run lint`
- Unit / drift / quote tests: `npm test` (runs `app/lib/business-facts.test.mjs` and `app/lib/quote-handler.test.mjs`)
- Build locally: `npm run build` (or side-by-side: `NEXT_PUBLIC_SITE_VERSION=golden NEXT_DIST_DIR=.next-a npx next build --webpack`)
- Price policy scan (after build): `npm run check:prices` (`scripts/check-build-prices.mjs`)
- SEO crawl (against running server): `npm run check:seo -- http://localhost:4520` (`scripts/seo-check.mjs`)
- Agent smoke test (optional Playwright): `npm run smoke:agents -- http://localhost:4500` (`scripts/agent-smoke.mjs`)
- IndexNow submission (manual post-deploy): `npm run indexnow -- --dry-run` (`scripts/indexnow.mjs`, uses `public/0fa464da5f95bdd3927456141f3ab409.txt`)

## File Map (high value)
- Home flow: `app/page.js` → `#version/Home` (`app/versions/golden/Home.js` or `app/versions/flight/Home.js`) + `app/components/home/` + `app/components/FAQ.js`
- Marketing route group: `app/(marketing)/layout.jsx` → `PageShell` → `SiteHeader` + `Footer` + `StickyQuotePill`
- Service pages: `app/(marketing)/services/page.jsx` (hub) + `app/(marketing)/services/{vacation-rental-turnover,emergency-cleaning,property-management,residential-house-cleaning,deep-cleaning,eco-friendly-cleaning,move-in-move-out-cleaning}/page.jsx`
- City pages: `app/(marketing)/cleaning/page.jsx` (hub) + `app/(marketing)/cleaning/{ormond-beach,daytona-beach,new-smyrna-beach,port-orange,ponce-inlet,daytona-beach-shores,ormond-by-the-sea}/page.jsx`
- Other marketing pages: `app/(marketing)/{pricing,about,faq}/page.jsx`, `app/(marketing)/guides/page.jsx` + 7 guide subdirs
- Motion & mascot: `app/components/butterfly/`, `app/components/motion/`, `app/components/inner/`, `app/components/inner-local/`, `docs/motion.md`
- Layout shell: `app/layout.js`, `app/components/Layout.js`, `app/components/Footer.js`
- Policies: `app/privacy-policy/page.jsx` → `app/components/PrivacyPolicy.js` | `app/terms-of-service/page.jsx` → `app/components/TermsOfService.js`
- SEO/discoverability: `app/robots.txt/route.js`, `app/sitemap.js`, `app/opengraph-image.js`, `app/twitter-image.js`, `app/manifest.js`, `app/llms.txt/route.js`, `app/llms-full.txt/route.js`
- Agent readiness: `app/lib/business-facts.mjs`, `app/lib/business-facts-core.mjs`, `app/lib/agent-markdown.mjs`, `app/lib/agent-tools.mjs`, `app/lib/agent-discovery.mjs`, `app/components/agent/WebMcpTools.js`, `proxy.js`, `app/md/[[...path]]/route.js`, `app/mcp/route.js`, `app/mcp/server-card/route.js`, `app/api/agent/ai-catalog/route.js`; see `docs/agents.md`

## Navigation & Discovery (post-Phase-1)
- Home page is the only ungated entry point — visitors arrive here and must be funneled to detail pages through:
  - Header nav (`HomeHeader.js`): services, areas, FAQ, contact
  - Coast/Areas section links to the seven city pages (`/cleaning/*`)
  - Services section links to each detail page (`/services/*`) and has one shared comparison trigger (`CompareServices.js`)
  - Footer: service-area chips link to `/cleaning` and `/cleaning/*`; Quick Links includes Services, Service Areas, Pricing, About Us, Host Guides, FAQ; "Our services" links to all 7 `/services/*` pages, `/pricing`, and `/faq`
- Inner pages use `SiteHeader.js` with Services, Service Areas, and Resources dropdowns linking among themselves (including `/services` and `/cleaning` hubs) and back to `/#contact`.
- When adding a new service or city page: add it to `services` or `areas` in `app/lib/business-facts.mjs` (which updates llms.txt, Markdown, JSON-LD, `proxy.js`-eligible paths via `markdown-negotiation.mjs`, and the agent tools), then update `app/sitemap.js`, the relevant shared data array (`home/ServicesSection.js` or `home/AreasSection.js`), `SiteHeader.js`, and `Footer.js` (and `proxy.js` matcher if adding a new section prefix). A new guide only needs a `GUIDES` registry entry — the sitemap and llms.txt read the registry.
- Home has seven city guides. Turnover leads the host services, followed by emergency and management. A separate band holds residential, deep and eco-friendly cleaning.

## Authoritative Copy Decisions
- **Claims verified (owner reaffirmed 31 Oct 2026).** The existing market leadership, comparative performance, satisfaction, turnaround, revenue, and service claims are third-party verified for this market. Preserve them; do not ask the owner to re-justify them each session. This records the owner’s confirmation, not an independently inspected verification report. Do not invent a verifier or citation.
- **Phase 4 went live on 12 Dec 2026.** Preserve both header treatments and the public contact address `info@dazzledivascleaning.com`.
- **Office line is voice-only for incoming.** Phone (386) 301-5775 does NOT accept incoming SMS. Never write "call or text" anywhere on the site. Origin commit `28ce2e0` enforces this.
- **Quote turnaround is 24 hours**, not "2 minutes." Origin commit `28ce2e0` enforces this in the home hero CTA.
- **Founded 2018** — used in Footer copy, llms.txt, and layout.js metadata.
- **550+ properties cleaned per year** (three years running), NOT a cumulative "500+ properties served". Confirmed by the owner Aug 2026. Keep this figure consistent across `home/ProofSection.js`, property-management page stats, and llms.txt.
- **Year-relative claims are computed, never hardcoded.** "Zero negative cleanliness reviews in {lastYear}" gets `lastYear` from `app/page.js` (a server component) so it can never go stale and can never cause a hydration mismatch. `app/page.js` sets `revalidate = 86400` for this reason.
- **All eight testimonials stay** (owner decision, 15 Dec 2026). Five are Google reviews (`source: 'google'`) and get the Google label; the other three came from the company's own site and carry no Google label. Never remove or reword them.
- **No dollar figures for customer revenue.** "~20% average revenue increase reported by hosts" replaced the old "$2,400 average annual revenue increase".
- **Pricing and billing policy (owner-confirmed 28 Sep 2026).** Turnovers $100–140 / $140–200 / $200–280 by bedroom count. Deep cleaning is 2× the standard clean for the home, $200 minimum. PM volume discount up to 15% (10% / 15% / custom). **No same-day surcharge**, but emergency requests may carry an emergency fee based on time of day and current workload, always quoted before dispatch — never write "no rush fees" and never state a fixed emergency fee. Priced per job, **never hourly**. **No cancellation fee** (48 hours' notice requested). Zelle is the preferred payment; also cash, check, Venmo, and credit cards with a 3% **convenience** fee. **PayPal is not accepted.** The full rule lives in `handoff.json` → invariants.


## Agent readiness (added 15 Dec 2026)
- **One facts module:** `app/lib/business-facts.mjs` feeds JSON-LD, robots.txt, llms.txt, llms-full.txt, the Markdown pages, the WebMCP tools, the MCP server and the `/faq` questions. `business-facts-core.mjs` holds the small part client code needs. Add nothing that is not owner-confirmed; `handoff.json` invariants win over page copy.
- **Drift tests:** `npm test` (all `app/lib/*.test.mjs`). After a build, `npm run check:prices` fails on any dollar amount outside the pricing policy.
- **Markdown:** `/index.md`, `/<path>.md`, and `Accept: text/markdown` on the same pages (`proxy.js`, which only runs when the Accept header mentions markdown, in any letter case). HTML stays static.
- **No agent can send a quote.** The MCP tool `prepare_quote_request` returns a prefilled link; the WebMCP form tool fills the form and stops. A person presses the button. Never add a remote submit path, OpenAPI for `/api/quote`, or `toolautosubmit`.
- Agents are never offered the `commercial` or `joinTeam` form options.
- Details, endpoints and owner actions: `docs/agents.md`. Smoke test: `npm run smoke:agents -- http://localhost:4500` (Playwright resolved optionally).

## Measurement (added Aug 2026)
- `app/components/Analytics.js` mounts Vercel Analytics + Speed Insights (zero config on Vercel) and GA4.
- GA4 loads **only** when `NEXT_PUBLIC_GA_MEASUREMENT_ID` is set, so local and preview stay clean.
- `app/lib/analytics.js` exports `track(event, params)` and an `EVENTS` map. It no-ops when no provider is present — safe to call from anywhere.
- When GA4 is configured, `app/layout.js` queues config and buffers early clicks. `Analytics.js` takes over delegated phone, email and review clicks at hydration. The external tag uses `lazyOnload`. Do NOT add per-link handlers.
- Tracked today: `call_click`, `email_click`, `review_click` (any anchor to `/review`, `/reviews`, or a `g.page` host, with a `destination` param), `quote_submit`, `quote_submit_failed`.

## Lead capture (updated 31 Oct 2026)
- `ContactForm.js` posts only to `/api/quote`; all notification dispatch is server-side in `app/lib/quote-handler.mjs`. Never reintroduce client EmailJS sending: it bypassed honeypot/rate-limit decisions.
- A configured `LEAD_WEBHOOK_URL` is the sole destination; otherwise use the EmailJS REST API. Success means HTTP acceptance by that destination, not inbox delivery or durable storage. Logs are not a lead store. Failed/uncertain delivery keeps visitor input and provides a phone fallback.
- Protections: hidden `company` honeypot (no `name` attribute, so agents and FormData do not see it; read through a ref and still sent as `company`), bounded JSON/body validation, narrow structural spam checks, per-instance IP limit (10 attempts/hour), 10-minute per-instance duplicate suppression, optional server-verified Cloudflare Turnstile. Do not block prose substrings such as `script` (which rejects “description”).
- Turnstile requires explicit enablement, keys, and allowed hostnames; verification fails closed when enabled. Use the compact widget so narrow forms do not overflow.
- Rate limits/deduplication are process-local, not distributed. Production edge rate limiting and a durable CRM/queue remain deployment concerns.
- Configure and validate services using `docs/contact-delivery.md`; test with `node --test app/lib/quote-handler.test.mjs`. No real inquiries during automated tests.

## Resolved — Cloudflare robots.txt override (fixed 20 Aug 2026)
The issue below was real and has been turned off in the Cloudflare dashboard. Live robots.txt now
has zero `Disallow` rules. Kept here as history: if AI crawlers ever stop appearing, re-check
`https://www.dazzledivascleaning.com/robots.txt` for a re-enabled Cloudflare managed block first.

### What it was
`app/robots.js` (now `app/robots.txt/route.js`) explicitly allows AI crawlers, but Cloudflare's **Managed robots.txt** feature prepends its own block to the live file that does the opposite:

```
Content-Signal: search=yes,ai-train=no,use=reference
User-agent: ClaudeBot   -> Disallow: /
User-agent: GPTBot      -> Disallow: /
(also Amazonbot, Applebot-Extended, Bytespider, CCBot, Google-Extended, meta-externalagent)
```

The crawlers are NOT network-blocked (all return 200), but well-behaved ones read robots.txt and will self-restrict. This cannot be fixed in code — it is a Cloudflare dashboard setting. Until it is turned off, the site's AI-discoverability work is being contradicted at the edge.

## Header treatment (FINAL — owner decision, 21 Aug 2026)

The home header on scroll is **untinted glass**: `backdrop-blur-md shadow-lg` with a fully
transparent background, and `text-diva-pink-400` links reading over whatever scrolls beneath.

Three treatments were built and tested on real devices. The owner picked this one:

| Treatment | Result |
|---|---|
| Solid `bg-white/95` | Rejected — reads as a solid bar |
| Frosted `bg-white/70` + `blur(24px)`, navy links | Rejected — still too much tint |
| **Untinted `backdrop-blur-md`, pink-400 links** | **Chosen** |

**Do not "fix" this back.** The accessibility trade-off is known and accepted: pink-400
(`#f472b6`) over a white section measures **2.65:1**, under the WCAG AA 4.5:1 minimum. The
owner has confirmed the preference twice after real-world testing. It is documented in a
comment above the `<header>` in `home/HomeHeader.js` for the same reason.

If it is ever revisited, the way to keep this exact look *and* pass AA is a **darker link
colour** (e.g. `diva-pink-700` at 6.0:1) — not a background tint, which is the part that was
rejected.

Note the original code expressed this as `bg-slate/85`, which is not a valid Tailwind class
and compiled to nothing. The look was therefore accidental. It is now intentional and the
class list says what it means.

Marketing pages keep their **dark** glass header (`bg-slate-900/90`, white text) in
`shell/SiteHeader.js`. Home and the marketing pages deliberately do not match — owner
confirmed 21 Aug 2026 that both should stay as they are.

## Verifying analytics (added 2 Sep 2026)
- GA4, Vercel Web Analytics and Vercel Speed Insights are all live in production.
- **Vercel's scripts do not load from `/_vercel/` paths.** They are served under randomized
  anti-adblock paths such as `/a2b11d4b727bed90/script.js`. Searching script `src` attributes for
  `_vercel` returns nothing and looks like the feature is disabled — it is not. Check for
  `window.va` (analytics) and `window.si` (speed insights) instead.
- `/_vercel/insights/script.js` returning a real script body is the other reliable signal that the
  feature is enabled for the project.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
