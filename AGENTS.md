# Dazzle Divas Cleaning — Agent Guide

> **Picking this up cold?** Read `handoff.json` first — it carries current status, the invariants you
> must not undo, known environment gotchas, and prioritized next actions. `REVAMP-PLAN.md` has the
> phase plan. This file is the architecture and conventions reference.

Purpose: Give LLM agents enough context to safely modify and extend this Next.js app without breaking deployment, linting, or UX.

## Project Summary
- Framework: Next.js 16.5.1 (App Router), React 19.3.1
- Styling: Tailwind CSS (custom brand colors), globals in `app/globals.css`
- UI libs: `framer-motion`, `lucide-react`
- Hosting: Vercel (auto-deploy on GitHub push)
- Path: Project root is `dazzle-divas-cleaning/`

## Active Entry Points
- Home route: `app/page.js` → `app/components/Main.js` → composes server sections and interactive components inside `Layout`.
- Layout (server): `app/components/Layout.js` wraps pages with `SmoothScroll` (client leaf) and server-rendered `Footer`. Slim by design — no header (each top-level page owns its own header).
- Marketing pages route group: `app/(marketing)/layout.jsx` wraps Phase 1 pages in server-rendered `PageShell` (`SiteHeader` + `Footer` + `StickyQuotePill`). Home does NOT use this group — it keeps its own header in `home/HomeHeader.js`.
- Global App metadata: `app/layout.js` (App Router metadata API). One linked JSON-LD graph (LocalBusiness `/#business` + WebSite) as a plain `<script>` tag (never `next/script`), built by `app/lib/structured-data.mjs` from `app/lib/business-facts.mjs`, with no `aggregateRating` or `review` markup (Google forbids ratings copied from another site; the visible reviews stay), plus `hasMap` and the Google Maps URL in `sameAs`. `/#business` is the one organisation node: there is no separate `/#organization`. Also mounts `agent/WebMcpTools.js`. Static weight-400 `Fraunces` (normal + italic) and `Inter` with `DisplayType` deferring display serif downloads until after first paint.
- Dynamic OG cards: `app/opengraph-image.js` (1200×630) and `app/twitter-image.js` are file-based image conventions that auto-apply to all routes — do NOT set `openGraph.images` in per-page metadata or you'll override them.

## Key Components (active)
- `app/components/home/` — hero, turnover proof, services, portfolio, benefits, testimonials, service areas and contact. `Main.js` orders the sections. Keep hero text visible in the initial HTML. `MobileActions.js` observes `#hero-actions` to avoid duplicating the call and quote links. Three reviews are visible by default and three more use native disclosure. `GallerySection.js` owns the portfolio and lightbox.
- `app/components/FAQ.js` — server-rendered home FAQ and FAQPage JSON-LD. `home/FAQAccordion.js` controls the eight panels. The dedicated `/faq` page has its own search and filters.
- `app/components/ContactForm.js` — white quote card with server-side dispatch. The initial and post-success service is vacation rental turnover.
- `app/components/CompetitiveServices.js` — modal overlay with service details/comparison. One lazy-loaded dialog in `home/CompareServices.js` receives `lastYear` from the page via `Main.js` and `ServicesSection.js`.
- `app/components/PrivacyPolicy.js` — policy page (App route at `/privacy-policy`).
- `app/components/TermsOfService.js` — terms page (App route at `/terms-of-service`).
- `app/components/Footer.js`, `app/components/Layout.js` — shell. Footer service-area chips link to `/cleaning/*` for cities with detail pages; "Our Services" rows link to `/services/*` and `/faq`.

### Phase 1 marketing components
- `app/components/shell/` — `SiteHeader.js` (solid sticky header w/ scroll progress + dropdown nav), `PageShell.js` (wraps marketing pages), `Breadcrumbs.js` (visual + JSON-LD).
- `app/components/motion/` — `Reveal.js` (batched native `IntersectionObserver` + CSS transitions for `Reveal`/`StaggerGroup`/`StaggerItem`), `ParallaxLayer.js` (passive rAF scroll transform, desktop-only), `MagneticButton.js` (pointer-tracking CSS transform), `StickyQuotePill.js` (scroll-revealed bottom-right CTA). Zero `framer-motion` in initial page bundles; `framer-motion` is dynamically loaded only for the interactive Polaroid gallery (`gallery/PolaroidGalleryLoader.js`) and the on-demand service comparison modal (`home/CompareServices.js`).
- `app/components/service/` — `ServiceHero.js`, `AtAGlance.js`, `ProcessSteps.js`, `IncludedChecklist.js`, `PricingGrid.js`, `BeforeAfter.js`, `ServiceFAQ.js`, `CrossSell.js`, `CTABand.js`. Section components that take icons as props (AtAGlance, ProcessSteps, IncludedChecklist, PricingGrid, CrossSell) are SERVER components — leave the `'use client'` directive off so icon function refs don't cross the RSC boundary.
- `app/components/city/` — `LocalContext.js` (typography + highlight chips), `ServiceAreaMap.js` (stylized SVG map with neighborhood pins), `NeighborhoodGrid.js` (chip grid).
- `app/components/faq/FAQAccordion.js` — categorized accordion w/ search and FAQPage JSON-LD.

Routes:
- `/` home (Main)
- `/services/vacation-rental-turnover`, `/services/emergency-cleaning`, `/services/property-management`, `/services/residential-house-cleaning`, `/services/deep-cleaning`, `/services/eco-friendly-cleaning` — service detail pages. The three added Sep 2026 have no published prices: a "how pricing works" block replaces `PricingGrid`, and their Service JSON-LD uses `@id: ${SITE_URL}${PATH}#service` with `provider: { '@id': `${SITE_URL}/#business` }`.
- `/cleaning/ormond-beach`, `/cleaning/daytona-beach`, `/cleaning/new-smyrna-beach`, `/cleaning/port-orange`, `/cleaning/ponce-inlet`, `/cleaning/daytona-beach-shores`, `/cleaning/ormond-by-the-sea` — city landing pages (LocalBusiness schema with `areaServed`/`geo`/`serviceArea`; the four added Sep 2026 also carry `@id: …#localbusiness` and `parentOrganization`)
- `/pricing` — the only page that publishes prices; `priceSpecification` schema for the turnover tiers. Components in `app/components/pricing/`.
- `/about` — AboutPage schema; a JSX comment reserves the "Meet the team" section until the owner supplies names and photos. Components in `app/components/about/`.
- `/guides` + `/guides/<slug>` — seven host guides. **Single source of truth is `app/components/guides/guides.js`** (`GUIDES` array: slug, title, description, lastReviewed, readingMinutes…). `app/sitemap.js` imports it, so a new guide only needs a registry entry and a `page.jsx` (`/llms.txt` is generated and reads the registry too). Shared layout in `app/components/guides/GuideLayout.js` (server component: Article + BreadcrumbList schema, "Last reviewed" line).
- `/faq` — categorized FAQ w/ FAQPage schema
- `/privacy-policy`, `/terms-of-service` — policy/terms pages
- `/review` and `/reviews` — **route handlers, not pages**: `force-static` 302 redirects to the Google write-a-review link and the Maps profile. Link to them with a plain `<a>`, not `next/link` (prefetch would follow the cross-origin redirect and log a CORS error). Keep them out of the sitemap and `llms.txt`.
- `app/robots.txt/route.js` (generated, see Agent readiness), `app/sitemap.js` present for SEO; sitemap enumerates all routes above.

## RSC server/client boundary rules (Phase 1 lesson)
- Page files in `app/(marketing)/**/page.jsx` are SERVER components so `export const metadata` works and JSON-LD `<script>` tags can be inlined without hydration cost.
- When a server page passes a `lucide-react` icon (a forwardRef component) as a *prop* to a client component, Next.js fails with "Functions cannot be passed directly to Client Components." Fix: keep the receiving component as a server component (no `'use client'`), so the icon ref stays server-side and renders to SVG before the children prop crosses to any inner client primitive (`Reveal`, `StaggerItem`, `motion.*`).
- Components that DO need `'use client'`: anything with `useState`/`useEffect`/event handlers (`motion/*`, `BeforeAfter.js`, `ServiceFAQ.js`, `FAQAccordion.js`, `SiteHeader.js`, `HomeHeader.js`, `SmoothScroll.js`, `PolaroidGalleryLoader.js`). `Layout.js`, `PageShell.js`, `Breadcrumbs.js`, `ServiceHero.js`, `CTABand.js`, `ServiceAreaMap.js`, and `StaticPolaroidPreview.js` are server components.

## Styling Conventions
- Brand colors in `tailwind.config.js` (`diva-pink`, `diva-cyan`, `diva-navy`, `diva-gold`, `diva-sand`).
- “Glass” UI: `bg-white/20 border-white/30 text-white placeholder-white/70 focus:ring-pink-400`.

## Images
- Use `next/image` for all images:
  - Backgrounds: `Image` with `fill` + `className="object-cover"`.
  - Grid items: wrap with aspect container (e.g., `relative aspect-[4/3]`) + `Image fill`.
  - Avatars/logos: `Image` with explicit `width`/`height`.
- Assets are in `public/images`.
- Image optimization is enabled via `next.config.js` (`images.unoptimized: false`, WebP/AVIF, device sizes, 30-day cache TTL). Vercel's built-in optimizer serves resized formats per device.
- **`sizes` must describe the width the image actually renders at.** A full-bleed `fill` background is `sizes="100vw"`. The hero previously declared `33vw`, so the browser fetched a 640px variant and stretched it across the viewport — a 4.5x upscale on desktop. Fixed Aug 2026.
- Source images are capped at 2560px on the longest side, JPEG q~85. `public/images` went from 85 MB to 14 MB. Originals are archived outside the repo at `../_image_backup_20260819/`.

## Forms & EmailJS
- All dispatch is server-side; prefer `EMAILJS_SERVICE_ID`, `EMAILJS_TEMPLATE_ID`, `EMAILJS_PUBLIC_KEY`, optional `EMAILJS_PRIVATE_KEY`. The legacy public names below are fallbacks only.
- See `docs/contact-delivery.md` for Turnstile and webhook setup, deployment gates and delivery limitations.
- Contact form lives in `app/components/ContactForm.js` and is embedded within `home/ContactSection.js`.
- Env vars (public):
  - `NEXT_PUBLIC_EMAILJS_PUBLIC_KEY`
  - `NEXT_PUBLIC_EMAILJS_SERVICE_ID`
  - `NEXT_PUBLIC_EMAILJS_TEMPLATE_ID`
- Security hygiene: client-side sanitization plus server-side validation, a honeypot field, and an IP rate limit in `app/api/quote/route.js` (see "Lead capture" below).

## SEO & Metadata
- Root metadata in `app/layout.js` (title/description, LocalBusiness JSON-LD without rating or review markup, from `app/lib/business-facts.mjs`, preconnect/dns-prefetch hints).
- **JSON-LD must be a plain `<script>` in a server component — never `next/script`.** `<Script strategy="beforeInteractive">` queues the tag through `self.__next_s` and injects it client-side, so the schema is absent from the served HTML. Google executes JS and usually still sees it; AI/LLM crawlers read raw HTML and saw nothing. Fixed Aug 2026.
- **Per-page titles must NOT include the brand.** `app/layout.js` sets `template: "%s | Dazzle Divas Cleaning"`. Adding the brand in a page's own `metadata.title` produces a doubled suffix. Budget: title ≤ 70 chars, description ≤ 160 chars, both measured after the template is applied.
- Per-route metadata via `export const metadata` in each `page.jsx` (title, description, canonical, OG title/description/url — DO NOT set `openGraph.images`; the dynamic generators handle that).
- Per-page schemas inlined as `<script type="application/ld+json">` in page JSX:
  - Service pages: `Service` (with `provider`, `areaServed`, `hasOfferCatalog`) + `FAQPage` (via `ServiceFAQ` component) + `BreadcrumbList` (via `Breadcrumbs` component)
  - City pages: `LocalBusiness` (with `areaServed`, `geo` coordinates, `serviceArea` GeoCircle) + `BreadcrumbList`
  - `/faq`: `FAQPage` (via `FAQAccordion`) + `BreadcrumbList`
- `app/robots.txt/route.js` allows every crawler in one group (so rules and `Content-Signal` apply to each named AI bot) and points to the sitemap. The crawler list lives in `business-facts.mjs`.
- `app/sitemap.js` enumerates all routes (home, 3 services, 3 cities, FAQ, privacy, terms) with priority/changeFrequency. Set `NEXT_PUBLIC_SITE_URL` for accurate URLs.
- `/llms.txt` and `/llms-full.txt` are generated route handlers (`app/lib/agent-markdown.mjs`). Do not recreate `public/llms.txt`: it would shadow the route.

## Deployment
- Vercel auto-build on push to GitHub.
- `next.config.js` is the single source of truth — image optimization (WebP/AVIF, deviceSizes, imageSizes, 30-day cache TTL), `poweredByHeader: false`, `compress: true`.
- Scripts (`package.json`): `dev`, `build`, `start`, `lint`. (The old `export` and gh-pages `deploy` scripts were removed; `next export` no longer exists since Next 14 and Vercel deploys on push.)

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
- Keep static home sections server-rendered in `app/components/home/`; prefer factoring large static arrays outside the component to avoid re-creation on each render.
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

## Runtime
- Next.js 16.5.1 with React/React DOM 19.3.1. Node 24 remains pinned. `dev` and `build` explicitly select Webpack: Turbopack rejected the existing favicon encoding. Do not remove that flag without verifying the favicon through a successful build.
- Node.js 24, pinned by `engines.node: "24.x"` in `package.json` (this overrides the Vercel dashboard setting) and `.nvmrc` for local parity. Node 20 is deprecated on Vercel from 1 Oct 2026. Original deployment verified on Node 24.14.0; local upgrade uses Node 24.21.0.
- PostCSS config is `postcss.config.js` (tailwindcss + autoprefixer). A duplicate `postcss.config.mjs` was removed in Sep 2026; Next only ever read the `.js` one.
- `tsconfig.json` is present although the project is JavaScript. With it present, Next ignores `jsconfig.json` (whose `@/` path aliases are unused). Removing `tsconfig.json` is possible but untested; leave it unless you verify a byte-identical build.

## Dev Commands
- Start dev: `npm run dev`
- Lint: `npm run lint`
- Build locally: `npm run build`

## File Map (high value)
- Home flow: `app/page.js` → `app/components/Main.js` → `app/components/home/` and `app/components/FAQ.js`
- Marketing route group: `app/(marketing)/layout.jsx` → `PageShell` → SiteHeader + Footer + StickyQuotePill
- Service pages: `app/(marketing)/services/{vacation-rental-turnover,emergency-cleaning,property-management}/page.jsx`
- City pages: `app/(marketing)/cleaning/{ormond-beach,daytona-beach,new-smyrna-beach}/page.jsx`
- FAQ page: `app/(marketing)/faq/page.jsx`
- Layout shell: `app/layout.js`, `app/components/Layout.js`, `app/components/Footer.js`
- Policies: `app/privacy-policy/page.jsx` → `app/components/PrivacyPolicy.js` | `app/terms-of-service/page.jsx` → `app/components/TermsOfService.js`
- SEO/discoverability: `app/robots.txt/route.js`, `app/sitemap.js`, `app/opengraph-image.js`, `app/twitter-image.js`, `app/llms.txt/route.js`
- Agent readiness: `app/lib/business-facts.mjs` (facts), `app/lib/agent-markdown.mjs`, `app/lib/agent-tools.mjs`, `proxy.js`, `app/md/`, `app/mcp/`; see `docs/agents.md`

## Navigation & Discovery (post-Phase-1)
- Home page is the only ungated entry point — visitors arrive here and must be funneled to detail pages through:
  - Header nav: includes "FAQ" link to `/faq`
  - "Areas We Serve" section after testimonials links to seven city pages
  - Services links to each detail page and has one shared comparison trigger.
  - Footer: service-area chips link to `/cleaning/*` (for cities with pages); Quick Links includes Service Areas + FAQ; "Our Services" rows link to detail pages
- Phase 1 pages use `SiteHeader.js` with dropdowns linking among themselves and back to home (`/#contact`, `/#services`, etc.).
- When adding a new service or city page: add it to `services` or `areas` in `app/lib/business-facts.mjs` (that updates llms.txt, Markdown, JSON-LD and the agent tools), then update sitemap, the relevant home-page array (`home/ServicesSection.js` or `home/AreasSection.js`), the dropdown lists in `SiteHeader.js` (`services`, `cities`, `resources`), and the Footer arrays (`navigationLinks`, `serviceAreas`, and the "Our Services" rows). A new guide only needs a `GUIDES` registry entry — the sitemap and llms.txt read the registry.
- Home has seven city guides. Turnover leads the host services, followed by emergency and management. A separate band holds residential, deep and eco-friendly cleaning.

## Authoritative Copy Decisions
- **Claims verified (owner reaffirmed 31 Oct 2026).** The existing market leadership, comparative performance, satisfaction, turnaround, revenue, and service claims are third-party verified for this market. Preserve them; do not ask the owner to re-justify them each session. This records the owner’s confirmation, not an independently inspected verification report. Do not invent a verifier or citation.
- **Phase 4 went live on 12 Dec 2026.** Preserve both header treatments and the public contact address `info@dazzledivascleaning.com`.
- **Office line is voice-only for incoming.** Phone (386) 301-5775 does NOT accept incoming SMS. Never write "call or text" anywhere on the site. Origin commit `28ce2e0` enforces this.
- **Quote turnaround is 24 hours**, not "2 minutes." Origin commit `28ce2e0` enforces this in the home hero CTA.
- **Founded 2018** — used in Footer copy, llms.txt, and layout.js metadata.
- **550+ properties cleaned per year** (three years running), NOT a cumulative "500+ properties served". Confirmed by the owner Aug 2026. Keep this figure consistent across `home/ProofSection.js`, property-management page stats, and llms.txt.
- **Year-relative claims are computed, never hardcoded.** "Zero negative cleanliness reviews in {lastYear}" gets `lastYear` from `app/page.js` (a server component) so it can never go stale and can never cause a hydration mismatch. `app/page.js` sets `revalidate = 86400` for this reason.
- **No dollar figures for customer revenue.** "~20% average revenue increase reported by hosts" replaced the old "$2,400 average annual revenue increase".
- **Pricing and billing policy (owner-confirmed 28 Sep 2026).** Turnovers $100–140 / $140–200 / $200–280 by bedroom count. Deep cleaning is 2× the standard clean for the home, $200 minimum. PM volume discount up to 15% (10% / 15% / custom). **No same-day surcharge**, but emergency requests may carry an emergency fee based on time of day and current workload, always quoted before dispatch — never write "no rush fees" and never state a fixed emergency fee. Priced per job, **never hourly**. **No cancellation fee** (48 hours' notice requested). Zelle is the preferred payment; also cash, check, Venmo, and credit cards with a 3% **convenience** fee. **PayPal is not accepted.** The full rule lives in `handoff.json` → invariants.


## Agent readiness (added 15 Dec 2026)
- **One facts module:** `app/lib/business-facts.mjs` feeds JSON-LD, robots.txt, llms.txt, llms-full.txt, the Markdown pages, the WebMCP tools, the MCP server and the `/faq` questions. `business-facts-core.mjs` holds the small part client code needs. Add nothing that is not owner-confirmed; `handoff.json` invariants win over page copy.
- **Drift tests:** `npm test` (all `app/lib/*.test.mjs`). After a build, `npm run check:prices` fails on any dollar amount outside the pricing policy.
- **Markdown:** `/index.md`, `/<path>.md`, and `Accept: text/markdown` on the same pages (`proxy.js`, which only runs when the Accept header mentions text/markdown). HTML stays static.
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
