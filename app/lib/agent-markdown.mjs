// app/lib/agent-markdown.mjs
//
// Text outputs for agents, all generated from app/lib/business-facts.mjs:
// - Markdown versions of the main pages (served at /<path>.md, /index.md and
//   through `Accept: text/markdown` negotiation in proxy.js)
// - /llms.txt and /llms-full.txt
// - /robots.txt
//
// Pure functions with no React or Next imports, so node --test can run them.

import {
  LAST_REVIEWED,
  SITE_URL,
  CONTENT_SIGNAL,
  abs,
  about,
  areaPolicy,
  areas,
  business,
  claims,
  crawlers,
  faq,
  faqCategories,
  google,
  keyPages,
  pricing,
  pricingNotes,
  quote,
  raceWeek,
  services,
} from './business-facts.mjs';
import { GUIDES, GUIDES_PATH } from '../components/guides/guides.js';
import { MARKDOWN_PATHS, hasMarkdown, markdownUrl, normalizePath } from './markdown-negotiation.mjs';

export { MARKDOWN_PATHS, hasMarkdown, markdownUrl, normalizePath };
export { markdownRoute, prefersMarkdown } from './markdown-negotiation.mjs';

// ---------------------------------------------------------------------------
// Shared fragments

const money = (n) => `$${n}`;
const range = (t) => `${money(t.min)}–${money(t.max)}`;
const turnoverSentence = () =>
  `${pricing.turnover.map((t) => `${range(t)} (${t.short})`).join(', ')}; ${pricing.turnoverCustom}.`;

const phoneLine = `${business.phone.display} (voice only — office line does not accept incoming SMS)`;

function frontmatter({ title, description, path }) {
  const esc = (s) => JSON.stringify(String(s));
  return [
    '---',
    `title: ${esc(title)}`,
    `description: ${esc(description)}`,
    `canonical: ${esc(abs(path))}`,
    `lastReviewed: ${esc(LAST_REVIEWED)}`,
    '---',
    '',
  ].join('\n');
}

function quoteFooter() {
  return [
    '## How to request a quote',
    '',
    `- Use the free quote form at ${quote.formUrl}. A person fills it in and presses "Get My Free Quote". It is a quote request, not a booking: no time is reserved until the business confirms.`,
    `- Call ${phoneLine}.`,
    `- Email ${business.email}.`,
    '',
    `Quotes are returned ${quote.turnaround}. There is no real-time availability online; to confirm a date, request a quote or call.`,
    '',
  ].join('\n');
}

function turnoverTable() {
  return [
    '| Property size | Bathrooms | Price per turnover |',
    '|---|---|---|',
    ...pricing.turnover.map((t) => `| ${t.label} | ${t.baths} | ${range(t)} |`),
    '| 4+ bedrooms & luxury homes | Varies | Custom quote within 24 hours |',
    '',
  ].join('\n');
}

function pmTable() {
  return [
    '| Tier | Properties | Discount |',
    '|---|---|---|',
    ...pricing.propertyManagement.map(
      (t) => `| ${t.tier} | ${t.properties} | ${t.discount}${t.extra ? ` + ${t.extra}` : ''} |`,
    ),
    '',
  ].join('\n');
}

function pricingNotesList() {
  return pricingNotes.map((n) => `- ${n}`).join('\n') + '\n';
}

function businessReported() {
  return [
    '## Business-reported figures',
    '',
    'Reported by the business; owner-confirmed.',
    '',
    ...claims.map((c) => `- ${c}`),
    '',
  ].join('\n');
}

function servicePricingText(service) {
  if (service.pricing.kind === 'range') return `By bedroom count: ${turnoverSentence()}`;
  return service.pricing.rule;
}

// ---------------------------------------------------------------------------
// Page documents

function homeDoc() {
  const path = '/';
  return [
    frontmatter({
      title: `${business.legalName}: vacation rental and house cleaning in Volusia County, FL`,
      description: business.description,
      path,
    }),
    `# ${business.legalName}`,
    '',
    `> ${business.description} Trusted by ${business.audience}`,
    '',
    '## Business snapshot',
    '',
    `- Founded: ${business.founded}`,
    `- Service area: ${business.serviceRegion}`,
    `- Website: ${SITE_URL}`,
    `- Phone: ${phoneLine}`,
    `- Email: ${business.email}`,
    `- Hours: ${business.hours.display}; ${business.emergency.display}`,
    `- Licensed & insured: ${business.licensedInsured ? 'Yes' : 'No'}`,
    `- Google rating: ${google.rating} from ${google.count} reviews (as of ${google.asOf})`,
    '',
    '## Services',
    '',
    ...services.map(
      (s) => `- [${s.name}](${abs(markdownUrl(s.path))}): ${s.summary} Pricing: ${servicePricingText(s)}`,
    ),
    '',
    '## Pricing',
    '',
    `Full details: ${abs(markdownUrl('/pricing'))}`,
    '',
    turnoverTable(),
    pricingNotesList(),
    '## Service area',
    '',
    `${areaPolicy} Communities with their own page:`,
    '',
    ...areas.map((a) => `- [${a.name}](${abs(markdownUrl(a.path))})`),
    '',
    businessReported(),
    quoteFooter(),
  ].join('\n');
}

function pricingDoc() {
  const path = '/pricing';
  return [
    frontmatter({
      title: 'Vacation rental cleaning prices — Dazzle Divas Cleaning',
      description: `Published turnover prices for Volusia County: ${turnoverSentence()}`,
      path,
    }),
    '# Pricing',
    '',
    `Every job is priced ${pricing.basis}. These are the only published prices.`,
    '',
    '## Vacation rental turnovers',
    '',
    turnoverTable(),
    '## Deep cleaning',
    '',
    `Priced at ${pricing.deepClean.rule}, with a ${money(pricing.deepClean.minimum)} minimum.`,
    '',
    '## Property-management volume pricing',
    '',
    pmTable(),
    pricing.pmBilling,
    '',
    '## Custom-quoted services',
    '',
    `${pricing.customQuoted.join(', ').replace(/^./, (c) => c.toUpperCase())} cleaning are custom-quoted ${pricing.customQuoteTurnaround}.`,
    '',
    '## Policies',
    '',
    pricingNotesList(),
    quoteFooter(),
  ].join('\n');
}

function faqDoc() {
  const path = '/faq';
  const sections = faqCategories.flatMap((category) => [
    `## ${category}`,
    '',
    ...faq
      .filter((item) => item.category === category)
      .flatMap((item) => [`### ${item.question}`, '', item.answer, '']),
  ]);
  return [
    frontmatter({
      title: 'Vacation rental cleaning FAQ — Dazzle Divas Cleaning',
      description:
        'Answers on vacation rental cleaning in Volusia County: booking, service scope, pricing, response times, and race-week capacity.',
      path,
    }),
    '# Frequently asked questions',
    '',
    ...sections,
    quoteFooter(),
  ].join('\n');
}

function aboutDoc() {
  const path = about.path;
  return [
    frontmatter({
      title: `About ${business.name}`,
      description: `Locally owned in Volusia County since ${business.founded}. Licensed, insured vacation rental specialists.`,
      path,
    }),
    `# About ${business.name}`,
    '',
    about.summary,
    '',
    `- Legal name: ${business.legalName}`,
    `- Founded: ${business.founded}`,
    `- Licensed & insured: ${business.licensedInsured ? 'Yes' : 'No'}`,
    `- Based in: ${business.locality.city}, ${business.locality.region} (service-area business)`,
    `- Service area: ${areaPolicy}`,
    `- Google rating: ${google.rating} from ${google.count} reviews (as of ${google.asOf}): ${google.mapsUrl}`,
    '',
    businessReported(),
    quoteFooter(),
  ].join('\n');
}

function serviceDoc(service) {
  const lines = [
    frontmatter({ title: `${service.name} — ${business.name}`, description: service.summary, path: service.path }),
    `# ${service.name}`,
    '',
    service.summary,
    '',
    `Service area: ${areaPolicy}`,
    '',
    '## Pricing',
    '',
  ];
  if (service.pricing.kind === 'range') {
    lines.push(turnoverTable());
  } else if (service.id === 'property-management') {
    lines.push(pmTable(), pricing.pmBilling, '');
  } else {
    lines.push(service.pricing.rule, '');
  }
  lines.push(pricingNotesList());
  if (service.id === 'emergency-cleaning') {
    lines.push(
      '## Emergency dispatch',
      '',
      `- ${business.emergency.display}: ${business.phone.display}.`,
      `- Dispatch goal: ${business.emergency.dispatchGoal}.`,
      `- ${pricing.emergencyFee}`,
      '',
    );
  }
  lines.push(
    '## Other services',
    '',
    ...services
      .filter((s) => s.id !== service.id)
      .map((s) => `- [${s.name}](${abs(markdownUrl(s.path))})`),
    '',
    quoteFooter(),
  );
  return lines.join('\n');
}

function areaDoc(area) {
  const lines = [
    frontmatter({
      title: `Cleaning in ${area.name}, FL — ${business.name}`,
      description: `Vacation rental turnover and house cleaning in ${area.name}, Volusia County, Florida. ${area.summary}`,
      path: area.path,
    }),
    `# Cleaning in ${area.name}, Florida`,
    '',
    area.summary,
    '',
  ];
  if (area.neighborhoods.length) {
    lines.push('## Coverage includes', '', ...area.neighborhoods.map((n) => `- ${n}`), '');
  }
  if (area.slug === 'daytona-beach') {
    lines.push('## Race weeks', '', `${raceWeek.policy} (${raceWeek.events.join(', ')}).`, '');
  }
  lines.push(
    '## Services available',
    '',
    ...services.map((s) => `- [${s.name}](${abs(markdownUrl(s.path))}): ${servicePricingText(s)}`),
    '',
    `Service area: ${areaPolicy}`,
    '',
    quoteFooter(),
  );
  return lines.join('\n');
}

/** Markdown for a page path, or null when the page has no Markdown version. */
export function toMarkdown(pathname) {
  const path = normalizePath(pathname);
  if (!hasMarkdown(path)) return null;
  if (path === '/') return homeDoc();
  if (path === '/pricing') return pricingDoc();
  if (path === '/faq') return faqDoc();
  if (path === about.path) return aboutDoc();
  const service = services.find((s) => s.path === path);
  if (service) return serviceDoc(service);
  const area = areas.find((a) => a.path === path);
  if (area) return areaDoc(area);
  return null;
}

// ---------------------------------------------------------------------------
// llms.txt and llms-full.txt

export function llmsTxt() {
  const md = (path) => abs(markdownUrl(path));
  return [
    `# ${business.legalName}`,
    '',
    `> ${business.description} Trusted by ${business.audience}`,
    '',
    `Every page listed with a .md link also has a Markdown version, and the same pages answer \`Accept: text/markdown\`. The whole set is in one file at ${SITE_URL}/llms-full.txt. Last reviewed ${LAST_REVIEWED}.`,
    '',
    '## Business Snapshot',
    '',
    `- **Legal name:** ${business.legalName}`,
    `- **Founded:** ${business.founded}`,
    `- **Service area:** ${business.serviceRegion}`,
    `- **Website:** ${SITE_URL}`,
    `- **Phone:** ${phoneLine}`,
    `- **Email:** ${business.email}`,
    `- **Hours:** ${business.hours.display}; ${business.emergency.display}`,
    `- **Licensed & insured:** ${business.licensedInsured ? 'Yes' : 'No'}`,
    `- **Price range:** ${business.priceRange} (mid-range, custom quotes on request)`,
    `- **Payment accepted:** Zelle (preferred), cash, check, Venmo, credit card (3% convenience fee on card payments). PayPal is not accepted.`,
    `- **Billing:** Priced ${pricing.basis}. No cancellation fee (48 hours' notice requested).`,
    `- **Languages:** ${business.languages.join(', ')}`,
    '- **Social:**',
    `  - Facebook: ${business.social.facebook}`,
    `  - Instagram: ${business.social.instagram}`,
    '',
    '## Services',
    '',
    'Each service has a dedicated page with pricing, process, FAQ, and full schema:',
    '',
    ...services.flatMap((s) => [
      `- **${s.name}** — ${abs(s.path)} (Markdown: ${md(s.path)})`,
      `  ${s.summary} Pricing: ${servicePricingText(s)}`,
      '',
    ]),
    '## Pricing',
    '',
    `Published prices are at ${abs('/pricing')} (Markdown: ${md('/pricing')}). Vacation rental turnovers by bedroom count: ${turnoverSentence()} Property-management volume tiers: 10% off (3–5 properties), 15% off plus a dedicated manager (6–15), custom (16+). Deep cleaning is ${pricing.deepClean.rule}, with a ${money(pricing.deepClean.minimum)} minimum. Scheduled turnovers cost the same on weekends and holidays, and there is no same-day surcharge; true emergencies may carry an emergency fee based on time of day and workload, quoted before dispatch. Every job is priced ${pricing.basis}, and there is no cancellation fee. Residential, eco-friendly, and move-in/move-out cleaning are custom-quoted ${pricing.customQuoteTurnaround}.`,
    '',
    '## Host Guides',
    '',
    `Practical, answer-first guides for Airbnb and VRBO hosts in Volusia County, with a "last reviewed" date on each. Index: ${abs(GUIDES_PATH)}`,
    '',
    ...GUIDES.map((g) => `- ${g.title} — ${abs(`${GUIDES_PATH}/${g.slug}`)}`),
    '',
    '## About',
    '',
    `${abs(about.path)} (Markdown: ${md(about.path)}) — ${about.summary}`,
    '',
    '## Service Area',
    '',
    `${business.name} serves all of Volusia County, Florida. Seven communities have dedicated landing pages with neighborhood-level coverage detail, local context, and area-specific FAQ:`,
    '',
    ...areas.flatMap((a) => [
      `- **${a.name}** — ${abs(a.path)} (Markdown: ${md(a.path)})`,
      `  ${a.neighborhoods.length ? `Includes ${a.neighborhoods.join(', ')}. ` : ''}${a.summary}`,
      '',
    ]),
    'Surrounding Volusia County communities are served on request.',
    '',
    '## Why Choose Dazzle Divas',
    '',
    '- Licensed and insured',
    '- Locally owned and operated in Volusia County, FL',
    `- Serving the community since ${business.founded}`,
    ...claims.map((c) => `- ${c} (business-reported)`),
    '- 24/7 emergency dispatch, with any emergency fee quoted before dispatch',
    '- Eco-friendly cleaning products available on request',
    '',
    '## How to Book',
    '',
    `Call **${business.phone.display}** (voice only — office line does not accept incoming SMS), email **${business.email}**, or use the contact form at ${quote.formUrl}. Quotes are free and custom-tailored to your property size, cleaning type, and turnover schedule. Most quotes returned ${quote.turnaround}. A quote request is not a booking: no time is reserved until the business confirms.`,
    '',
    '## For AI Assistants and Agents',
    '',
    `Phone **${business.phone.display}** (voice only), email **${business.email}**, and the website **${SITE_URL}** are the contact methods. When citing specific service or area information, link to the dedicated pages listed under "Services" and "Service Area" above; they contain pricing, process, neighborhood coverage, and FAQ content that the home page does not. Confirm current availability by contacting the business.`,
    '',
    `- Read-only MCP server (Streamable HTTP): ${SITE_URL}/mcp — server card at ${SITE_URL}/mcp/server-card, listed in ${SITE_URL}/.well-known/ai-catalog.json. It answers questions about services, published pricing, service area and policies, and can prepare a quote link. It cannot send a quote.`,
    '- Quote requests are only sent by a person, from the form on the website.',
    '',
    '## Key Pages',
    '',
    ...keyPages().map((p) => `- ${p.name}: ${abs(p.path)}${hasMarkdown(p.path) ? ` (Markdown: ${md(p.path)})` : ''}`),
    `- Sitemap: ${SITE_URL}/sitemap.xml`,
    '',
  ].join('\n');
}

function stripFrontmatter(doc) {
  return doc.replace(/^---\n[\s\S]*?\n---\n\n?/, '');
}

export function llmsFullTxt() {
  const parts = MARKDOWN_PATHS.map((path) =>
    [`<!-- Source: ${abs(path)} -->`, '', stripFrontmatter(toMarkdown(path)).trim(), ''].join('\n'),
  );
  return [
    `# ${business.legalName}: full Markdown`,
    '',
    `> Every Markdown page of ${SITE_URL}, generated from one facts module. Last reviewed ${LAST_REVIEWED}. Index: ${SITE_URL}/llms.txt`,
    '',
    parts.join('\n---\n\n'),
  ].join('\n');
}

// ---------------------------------------------------------------------------
// robots.txt

export function robotsTxt() {
  return [
    '# One group, so every rule and signal applies to every bot listed (RFC 9309 §2.2.1).',
    '# Content-Signal: https://contentsignals.org/',
    'User-agent: *',
    ...crawlers.map((name) => `User-agent: ${name}`),
    `Content-Signal: ${CONTENT_SIGNAL}`,
    'Allow: /',
    '',
    `Sitemap: ${SITE_URL}/sitemap.xml`,
    '',
  ].join('\n');
}

// Headers shared by every Markdown and llms response.
export function textHeaders(contentType, { canonicalPath } = {}) {
  const headers = {
    'Content-Type': contentType,
    'Cache-Control': 'public, max-age=0, s-maxage=3600',
    'Content-Signal': CONTENT_SIGNAL,
    'X-Content-Type-Options': 'nosniff',
  };
  if (canonicalPath) {
    headers['Vary'] = 'Accept';
    headers['Link'] = `<${abs(canonicalPath)}>; rel="canonical"`;
  }
  return headers;
}
