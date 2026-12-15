#!/usr/bin/env node
// Crawl every URL in the sitemap and check the on-page SEO rules.
// Dependency-free (Node 24 fetch + regex). Usage:
//
//   npm run build && npx next start -p 4520
//   npm run check:seo -- http://localhost:4520
//
// The sitemap lists production URLs; each is fetched from the base URL given
// instead. Exits 1 if any error is found.
//
// Checks per page: HTTP 200, exactly one <h1>, a title of 70 characters or
// less and a description of 160 or less (as rendered, after the template),
// both unique across the sitemap, a canonical equal to the sitemap URL, every
// JSON-LD block parses, BreadcrumbList items are valid (sequential positions,
// names, an absolute `item` on every entry but the last, and every `item`
// URL in the sitemap), every bare {"@id"} reference resolves to a node
// defined on the same page (the root layout's nodes are on every page), and
// only one business entity is declared. Across the site: no internal link
// that fails, and no sitemap page without an inbound link from another page.

const PROD = 'https://www.dazzledivascleaning.com';
const TITLE_MAX = 70;
const DESC_MAX = 160;
const BUSINESS_TYPES = new Set([
  'LocalBusiness',
  'Organization',
  'Corporation',
  'ProfessionalService',
  'HomeAndConstructionBusiness',
  'HousePainter',
  'Plumber',
  'GeneralContractor',
]);
// Internal paths that are redirects by design (route handlers to Google).
const REDIRECT_OK = new Set(['/review', '/reviews']);

const base = (process.argv[2] || '').replace(/\/$/, '');
if (!/^https?:\/\//.test(base)) {
  console.error('Usage: node scripts/seo-check.mjs <base-url>, e.g. http://localhost:4520');
  process.exit(2);
}

const ENTITIES = { amp: '&', lt: '<', gt: '>', quot: '"', apos: "'", nbsp: ' ' };
function decode(s) {
  return s
    .replace(/&#x([0-9a-f]+);/gi, (_, h) => String.fromCodePoint(parseInt(h, 16)))
    .replace(/&#(\d+);/g, (_, d) => String.fromCodePoint(Number(d)))
    .replace(/&([a-z]+);/gi, (m, n) => ENTITIES[n.toLowerCase()] ?? m);
}
function attr(tag, name) {
  const m = tag.match(new RegExp(`\\s${name}=(?:"([^"]*)"|'([^']*)')`, 'i'));
  return m ? decode(m[1] ?? m[2]) : undefined;
}
const pathOf = (url) => {
  const u = new URL(url, PROD);
  return u.pathname.replace(/\/$/, '') || '/';
};
const toBase = (prodUrl) => base + new URL(prodUrl).pathname + new URL(prodUrl).search;

async function get(url, redirect = 'follow') {
  const res = await fetch(url, { redirect, headers: { 'user-agent': 'seo-check' } });
  return { status: res.status, text: redirect === 'manual' ? '' : await res.text(), location: res.headers.get('location') };
}

// Walk a JSON-LD value, collecting defined nodes and bare @id references.
function walk(value, defined, refs, businesses) {
  if (Array.isArray(value)) return value.forEach((v) => walk(v, defined, refs, businesses));
  if (!value || typeof value !== 'object') return;
  const keys = Object.keys(value).filter((k) => k !== '@context');
  if (value['@id'] && keys.length === 1) {
    refs.add(value['@id']);
    return;
  }
  if (value['@id']) defined.add(value['@id']);
  const types = [].concat(value['@type'] || []);
  if (types.some((t) => BUSINESS_TYPES.has(t)) && value.name) {
    businesses.add(value['@id'] || `(no @id) ${value.name}`);
  }
  for (const k of keys) if (k !== '@id' && k !== '@type') walk(value[k], defined, refs, businesses);
}

const errors = [];
const err = (page, msg) => errors.push({ page, msg });

// 1. Sitemap
const sm = await get(`${base}/sitemap.xml`);
if (sm.status !== 200) {
  console.error(`sitemap.xml returned ${sm.status}`);
  process.exit(1);
}
const locs = [...sm.text.matchAll(/<loc>(.*?)<\/loc>/g)].map((m) => decode(m[1].trim()));
const sitemapPaths = new Set(locs.map(pathOf));
console.log(`Sitemap: ${locs.length} URLs`);

const titles = new Map();
const descs = new Map();
const inbound = new Map([...sitemapPaths].map((p) => [p, new Set()]));
const linkTargets = new Map(); // path -> first page that links it
const rows = [];

// 2. Pages
for (const loc of locs) {
  const page = pathOf(loc);
  const { status, text: html } = await get(toBase(loc));
  if (status !== 200) {
    err(page, `status ${status}`);
    continue;
  }

  const h1s = (html.match(/<h1[\s>]/gi) || []).length;
  if (h1s !== 1) err(page, `${h1s} <h1> elements`);

  const title = decode((html.match(/<title[^>]*>([\s\S]*?)<\/title>/i) || [])[1] || '').trim();
  if (!title) err(page, 'missing <title>');
  else if (title.length > TITLE_MAX) err(page, `title ${title.length} chars: ${title}`);
  if (titles.has(title)) err(page, `title duplicates ${titles.get(title)}`);
  titles.set(title, page);

  const metaTags = html.match(/<meta\b[^>]*>/gi) || [];
  const descTag = metaTags.find((t) => attr(t, 'name') === 'description');
  const desc = descTag ? attr(descTag, 'content').trim() : '';
  if (!desc) err(page, 'missing meta description');
  else if (desc.length > DESC_MAX) err(page, `description ${desc.length} chars`);
  if (desc && descs.has(desc)) err(page, `description duplicates ${descs.get(desc)}`);
  descs.set(desc, page);

  const canonTag = (html.match(/<link\b[^>]*>/gi) || []).find((t) => attr(t, 'rel') === 'canonical');
  const canonical = canonTag && attr(canonTag, 'href');
  if (!canonical) err(page, 'missing canonical');
  else if (canonical.replace(/\/$/, '') !== loc.replace(/\/$/, '')) {
    err(page, `canonical ${canonical} != ${loc}`);
  }

  // JSON-LD
  const defined = new Set();
  const refs = new Set();
  const businesses = new Set();
  let blocks = 0;
  for (const m of html.matchAll(/<script[^>]*type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/gi)) {
    blocks += 1;
    let data;
    try {
      data = JSON.parse(m[1]);
    } catch (e) {
      err(page, `JSON-LD block ${blocks} does not parse: ${e.message}`);
      continue;
    }
    walk(data, defined, refs, businesses);
    for (const node of [].concat(data['@graph'] || data)) {
      if (node['@type'] !== 'BreadcrumbList') continue;
      const items = node.itemListElement || [];
      items.forEach((li, i) => {
        const last = i === items.length - 1;
        if (li.position !== i + 1) err(page, `breadcrumb ${i + 1} has position ${li.position}`);
        if (!li.name) err(page, `breadcrumb ${i + 1} has no name`);
        if (!li.item && !last) err(page, `breadcrumb "${li.name}" has no item URL`);
        if (li.item) {
          const target = typeof li.item === 'string' ? li.item : li.item['@id'];
          if (!/^https?:\/\//.test(target)) err(page, `breadcrumb "${li.name}" item is not absolute`);
          else if (!sitemapPaths.has(pathOf(target))) {
            err(page, `breadcrumb "${li.name}" points to ${target}, not in the sitemap`);
          } else if (pathOf(target) === page && !last) {
            err(page, `breadcrumb "${li.name}" points to the page itself`);
          }
        }
      });
    }
  }
  for (const r of refs) if (!defined.has(r)) err(page, `@id reference ${r} has no node on the page`);
  if (businesses.size > 1) err(page, `${businesses.size} business entities: ${[...businesses].join(', ')}`);

  // Links
  for (const m of html.matchAll(/<a\b[^>]*>/gi)) {
    const href = attr(m[0], 'href');
    if (!href || /^(mailto:|tel:|sms:|javascript:|#)/i.test(href)) continue;
    const u = new URL(href, PROD + page);
    if (u.host !== new URL(PROD).host && u.origin !== base) continue;
    const target = u.pathname.replace(/\/$/, '') || '/';
    if (!linkTargets.has(target)) linkTargets.set(target, page);
    if (target !== page && inbound.has(target)) inbound.get(target).add(page);
  }

  rows.push({ page, title: title.length, desc: desc.length, blocks });
}

// 3. Every internal link target resolves
for (const [target, from] of linkTargets) {
  if (sitemapPaths.has(target)) continue; // already fetched above
  const { status, location } = await get(base + target, 'manual');
  const redirect = status >= 300 && status < 400;
  if (redirect && REDIRECT_OK.has(target)) continue;
  if (status !== 200) err(from, `broken link to ${target} (status ${status}${location ? ` -> ${location}` : ''})`);
}

// 4. Orphans
for (const [p, sources] of inbound) {
  if (p !== '/' && sources.size === 0) err(p, 'orphan: no inbound link from another sitemap page');
}

// Report. An identical message on every page is printed once as sitewide.
console.log('\npage                                                title desc ld');
for (const r of rows) {
  console.log(`${r.page.padEnd(52)}${String(r.title).padStart(5)}${String(r.desc).padStart(5)}${String(r.blocks).padStart(3)}`);
}
const byMsg = new Map();
for (const e of errors) byMsg.set(e.msg, [...(byMsg.get(e.msg) || []), e.page]);
console.log('');
for (const [msg, pages] of byMsg) {
  if (pages.length === locs.length) console.log(`ERROR (all ${pages.length} pages): ${msg}`);
  else for (const p of pages) console.log(`ERROR ${p}: ${msg}`);
}
console.log(
  `\n${locs.length} pages, ${linkTargets.size} internal link targets, ${errors.length} error(s).`,
);
process.exit(errors.length ? 1 : 0);
