# Agent readiness

How AI crawlers, assistants and browser agents read this site, and what they can do.
Implemented 15 December 2026 from the agent-readiness spec (Part 2).

## One source of facts

`app/lib/business-facts.mjs` holds every business fact a machine reads: contact details, hours,
pricing policy, services, service areas, FAQ, Google rating and reviews, and the crawler list.
`app/lib/business-facts-core.mjs` holds the small part the browser needs (quote options and the
area index); `business-facts.mjs` re-exports it.

Everything below is generated from it, so nothing is synced by hand. `npm test` runs the drift
tests: every price comes from the policy, and no output says "call or text", "rush fee",
"processing fee", PayPal as accepted, "hourly" as a basis, or a street address.
After `npm run build`, `npm run check:prices` scans every prerendered page for dollar amounts
outside the policy. Its reviewed exceptions are listed in the script.

When the Google rating changes, update `google` and `googleReviews` together. The tests fail if
the count and the review list disagree.

## Endpoints

| URL | What | Source |
|---|---|---|
| `/robots.txt` | One group for all crawlers, `Content-Signal: search=yes, ai-input=yes, ai-train=yes` | `app/robots.txt/route.js` |
| `/llms.txt`, `/llms-full.txt` | Index, and every Markdown page in one file | `app/llms.txt`, `app/llms-full.txt` |
| `/index.md`, `/<path>.md` | Markdown for home, pricing, FAQ, about, 6 services and 7 cities | `app/md/[[...path]]` (rewrites in `next.config.js`) |
| Same pages with `Accept: text/markdown` | The same Markdown, by content negotiation | `proxy.js` |
| `/mcp` | Read-only MCP server (Streamable HTTP; 2026-07-28 and 2025-era clients) | `app/mcp/route.js` |
| `/mcp/server-card` | MCP Server Card (also at `/.well-known/mcp/server-card.json`) | `app/mcp/server-card/route.js` |
| `/.well-known/ard.json` (old path: `ai-catalog.json`) | ARD manifest (AI Catalog v0.9) listing the server card | `app/api/agent/ai-catalog/route.js` |

HTML pages with a Markdown version send `Link: <canonical>; rel="canonical", <path.md>; rel="alternate"`.
Home also links `llms.txt` and the AI catalog. `proxy.js` runs only when a request's Accept header
mentions markdown (in any letter case), so browsers never reach it and the HTML stays static and cached.
Next replaces the `Vary: Accept` set in `next.config.js` on HTML responses, so the HTML does not list
Accept. The Markdown responses do carry `Vary: Accept`. On Vercel the proxy runs before the CDN cache,
and Cloudflare, which sits in front, does not cache HTML by default, so this is safe. If a Cloudflare
"cache everything" rule is ever added, exclude these paths or serve Markdown only at the `.md` URLs.

## Tools

`app/lib/agent-tools.mjs` defines seven read-only tools, served by both WebMCP and `/mcp`:
`get_business_info`, `list_services`, `get_pricing`, `check_service_area`,
`get_availability_policy`, `search_faq` and `prepare_quote_request`. They take no personal data,
return no reviewer names, and every answer carries `source` and `asOf`.

- `get_pricing` returns published figures only. Deep cleaning returns the rule, not a number.
- `check_service_area` never says "not served". Unlisted places get the area policy.
- `prepare_quote_request` sends nothing. It returns a link such as
  `/?service=vacationTurnover&bedrooms=2&city=ormond-beach#contact`.

On the home page, `ContactForm.js` also registers `request_cleaning_quote` with WebMCP. It fills in
the form, focuses the submit button and stops. This is an imperative tool, not the declarative
`<form toolname>` form. The declarative schema would list every `<select>` option, and agents must
never be offered `commercial` or `joinTeam`. WebMCP code loads only in browsers that have the API.

## The quote form and agents

- The `company` honeypot has no `name`. FormData and agents do not see it as a field. Its value is
  read through a ref and still sent as `company`.
- On submit, the form reads values from `new FormData(form)` over React state. This catches agents
  that set `.value` without firing input events.
- The URL prefill reads only `service`, `bedrooms`, `city` and `date`, and validates each against
  an allow-list. It then removes those keys from the address bar, along with any name, email,
  phone or message keys. It never reads personal data or free text from a URL.
- Success says "Request received", gives the reference, and says the request is not a booking.

**No agent can send a quote.** A remote submit path would skip Turnstile, collapse the per-IP
limit onto shared agent egress, and act as an open relay into the inbox. It would also have no
verifiable consent. Skipped on purpose: remote `submit_quote`, OpenAPI for `/api/quote`,
`/.well-known/api-catalog`, `toolautosubmit`, A2A agent card, agents.json, Agent Skills index,
OAuth metadata, Web Bot Auth keys, DNS-AID, commerce protocols, and zone-wide Cloudflare
Markdown for Agents.

## Smoke test

```bash
npm run build && npx next start -p 4500
PLAYWRIGHT_MODULE=/path/to/node_modules/playwright-core \
CHROMIUM_PATH=~/.cache/ms-playwright/chromium-1255/chrome-linux64/chrome \
npm run smoke:agents -- http://localhost:4500
```

Playwright is not a project dependency, so Vercel downloads nothing. Every `/api/quote` POST in
the script is intercepted. The script checks prices and labels in the accessibility tree, faded
text, CTA drift and overlap, value-only fills, the honeypot, the success copy, analytics, the
prefill allow-list, the WebMCP tools (with a stub `document.modelContext`), and Markdown
negotiation.

Known failures on 15 Dec 2026, present before this work and outside its scope (motion, home):

- `Reveal` leaves text at opacity 0 until scrolled into view (`/pricing`: 157 elements).
- Magnetic CTAs move under a resting pointer on `/pricing` and the service pages.
- The home page does not show the full turnover price list.

## Owner actions

1. Register `https://www.dazzledivascleaning.com` for the Chrome WebMCP origin trial. Set the
   token as `WEBMCP_OT_TOKEN` in Vercel and redeploy. `next.config.js` then sends `Origin-Trial`.
   Renew the token before it expires.
2. Cloudflare: keep Managed robots.txt and "Block AI bots" off. Let verified bots and signed agents
   through Bot Fight Mode. Add a rate limit on `POST /api/quote` (for example 5 per 10 minutes per
   IP, managed challenge) and optionally on `/mcp`. If a cache rule caches HTML, add `Accept` to
   the cache key or bypass it for `text/markdown`. Leave Markdown for Agents off zone-wide.
3. Enable Turnstile per `docs/contact-delivery.md`, and set `LEAD_WEBHOOK_URL`.
4. Decide whether `commercial` stays a form option, and confirm the Meta crawler names before
   they are added to `crawlers`.
