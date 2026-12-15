// Drift tests for the facts module and everything generated from it.
// Run: node --test app/lib/*.test.mjs
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { fromJsonSchema } from '@modelcontextprotocol/server';

import * as facts from './business-facts.mjs';
import { MARKDOWN_PATHS, llmsFullTxt, llmsTxt, markdownUrl, prefersMarkdown, robotsTxt, toMarkdown } from './agent-markdown.mjs';
import { siteGraph } from './structured-data.mjs';
import { ToolInputError, getTool, tools } from './agent-tools.mjs';
import { parsePrefill, prefillMessage, prefillUrl, validatePrefill } from './quote-prefill.mjs';
import { aiCatalog, serverCard } from './agent-discovery.mjs';

const { pricing, google, googleReviews, crawlers, faq, areas, services, quote } = facts;

const PRICE_SET = new Set([
  ...pricing.turnover.flatMap((t) => [t.min, t.max]),
  pricing.deepClean.minimum,
]);

const sampleToolOutputs = () => [
  getTool('get_business_info').run({}),
  getTool('list_services').run({}),
  getTool('get_pricing').run({}),
  ...[0, 1, 2, 3, 4, 10].map((bedrooms) => getTool('get_pricing').run({ bedrooms })),
  ...services.map((s) => getTool('get_pricing').run({ service: s.id, bedrooms: 2 })),
  getTool('check_service_area').run({ city: 'Ormond Beach' }),
  getTool('check_service_area').run({ city: 'Orlando' }),
  getTool('get_availability_policy').run({}),
  getTool('search_faq').run({ query: 'payment methods' }),
  getTool('prepare_quote_request').run({ service: 'vacationTurnover', bedrooms: 2, city: 'ormond-beach' }),
];

function allOutputs() {
  return [
    ['llms.txt', llmsTxt()],
    ['llms-full.txt', llmsFullTxt()],
    ['robots.txt', robotsTxt()],
    ['json-ld', JSON.stringify(siteGraph())],
    ...MARKDOWN_PATHS.map((p) => [`md ${p}`, toMarkdown(p)]),
    ...sampleToolOutputs().map((o, i) => [`tool output ${i}`, JSON.stringify(o)]),
    ['server card', JSON.stringify(serverCard())],
    ['ai catalog', JSON.stringify(aiCatalog())],
  ];
}

test('Google rating, count and the review array stay in step, and out of JSON-LD', () => {
  assert.equal(googleReviews.length, google.count);
  const avg = googleReviews.reduce((sum, r) => sum + r.rating, 0) / googleReviews.length;
  assert.equal(avg.toFixed(1), google.rating);
  // Google forbids marking up ratings copied from another site.
  const ld = JSON.stringify(siteGraph());
  assert.ok(!/aggregateRating|"review"/.test(ld), 'no rating or review markup');
});

test('JSON-LD is one graph: #business is the only organisation node', () => {
  const graph = siteGraph();
  const json = JSON.stringify(graph);
  assert.ok(!json.includes('#organization'), 'no separate Organization node');
  const ids = graph['@graph'].map((n) => n['@id']);
  assert.deepEqual(ids, [`${facts.SITE_URL}/#business`, `${facts.SITE_URL}/#website`]);
  assert.equal(graph['@graph'][1].publisher['@id'], `${facts.SITE_URL}/#business`);
  const offers = graph['@graph'][0].hasOfferCatalog.itemListElement;
  assert.equal(offers.length, services.length);
  for (const offer of offers) assert.equal(offer.itemOffered.provider['@id'], `${facts.SITE_URL}/#business`);
  const specs = offers[0].priceSpecification;
  assert.deepEqual(
    specs.map((s) => [s.minPrice, s.maxPrice, s.priceCurrency]),
    pricing.turnover.map((t) => [t.min, t.max, 'USD']),
  );
  // Locality only.
  assert.deepEqual(Object.keys(graph['@graph'][0].address).sort(), ['@type', 'addressCountry', 'addressLocality', 'addressRegion']);
});

test('every price in every generated output comes from the pricing policy', () => {
  for (const [name, text] of allOutputs()) {
    for (const match of text.matchAll(/\$(\d[\d,]*(?:\.\d+)?)/g)) {
      const amount = Number(match[1].replace(/,/g, ''));
      assert.ok(PRICE_SET.has(amount), `${name}: $${match[1]} is not a published price`);
    }
  }
});

test('no output breaks the wording invariants', () => {
  const banned = [
    [/call or text/i, '"call or text"'],
    [/\btext us\b/i, '"text us"'],
    [/rush fee/i, '"rush fee"'],
    [/processing fee/i, '"processing fee" (it is a convenience fee)'],
    [/2 minutes/i, '"2 minutes" (quotes take 24 hours)'],
    [/\b\d{2,5}\s+[A-Z][a-z]+\s+(Street|St\.|Avenue|Ave\.?|Road|Rd\.?|Boulevard|Drive|Lane|Court)\b/, 'a street address'],
  ];
  for (const [name, text] of allOutputs()) {
    for (const [re, label] of banned) assert.ok(!re.test(text), `${name} contains ${label}`);
    for (const m of text.matchAll(/hourly/gi)) {
      const around = text.slice(Math.max(0, m.index - 12), m.index + 6).toLowerCase();
      assert.ok(around.includes('never hourly') || around.includes('not hourly'), `${name}: "hourly" outside "never hourly"`);
    }
    for (const m of text.matchAll(/paypal/gi)) {
      const around = text.slice(Math.max(0, m.index - 40), m.index + 40).toLowerCase();
      assert.ok(/not accepted|notaccepted/.test(around), `${name}: PayPal mentioned as accepted`);
    }
  }
  assert.equal(facts.business.phone.voiceOnly, true);
  assert.equal(facts.business.phone.sms, false);
  assert.equal(pricing.sameDaySurcharge, false);
  assert.equal(pricing.cancellation.fee, false);
  assert.match(pricing.payment.cardFee, /convenience fee/);
  assert.ok(pricing.payment.notAccepted.includes('PayPal'));
  assert.equal(facts.business.founded, 2018);
  assert.equal(quote.turnaround, 'within 24 hours');
});

test('agent tool output never carries reviewer names', () => {
  const text = JSON.stringify(sampleToolOutputs());
  for (const r of googleReviews) assert.ok(!text.includes(r.author), r.author);
});

test('robots.txt: one group, one Allow, no Disallow, Content-Signal, every crawler', () => {
  const txt = robotsTxt();
  assert.equal(txt.match(/^Allow: \/$/gm).length, 1);
  assert.ok(!/disallow/i.test(txt));
  assert.match(txt, /^Content-Signal: search=yes, ai-input=yes, ai-train=yes$/m);
  for (const name of crawlers) assert.match(txt, new RegExp(`^User-agent: ${name}$`, 'm'));
  assert.ok(!/Claude-Web|anthropic-ai|^Host:/m.test(txt));
  // No blank line inside the group (a blank line would end it).
  const group = txt.slice(txt.indexOf('User-agent: *'), txt.indexOf('Allow: /'));
  assert.ok(!group.includes('\n\n'));
});

test('Markdown exists for every capable path and nothing else', () => {
  for (const path of MARKDOWN_PATHS) {
    const md = toMarkdown(path);
    assert.ok(md, path);
    assert.match(md, new RegExp(`canonical: "${facts.SITE_URL}${path === '/' ? '/' : path}"`));
    assert.match(md, /## How to request a quote/);
  }
  assert.equal(MARKDOWN_PATHS.length, 4 + services.length + areas.length);
  assert.equal(toMarkdown('/guides'), null);
  assert.equal(toMarkdown('/nope'), null);
  assert.equal(toMarkdown('/pricing/'), toMarkdown('/pricing'));
  assert.equal(markdownUrl('/'), '/index.md');
  assert.equal(markdownUrl('/faq'), '/faq.md');
  // Every FAQ answer is in the FAQ Markdown verbatim.
  const faqMd = toMarkdown('/faq');
  for (const item of faq) assert.ok(faqMd.includes(item.answer), item.question);
});

test('llms.txt links every service, area and key page', () => {
  const txt = llmsTxt();
  for (const s of services) assert.ok(txt.includes(`${facts.SITE_URL}${s.path}.md`), s.id);
  for (const a of areas) assert.ok(txt.includes(`${facts.SITE_URL}${a.path}.md`), a.slug);
  assert.ok(!txt.includes('/review'), 'review redirects stay out of llms.txt');
  const full = llmsFullTxt();
  for (const path of MARKDOWN_PATHS) assert.ok(full.includes(`Source: ${facts.SITE_URL}${path === '/' ? '/' : path}`));
});

test('Accept negotiation picks Markdown only when asked for it', () => {
  assert.equal(prefersMarkdown('text/markdown'), true);
  assert.equal(prefersMarkdown('text/markdown, text/html;q=0.9, */*;q=0.8'), true);
  assert.equal(prefersMarkdown('text/markdown, text/html'), true);
  assert.equal(prefersMarkdown('text/html, text/markdown;q=0.5'), false);
  assert.equal(prefersMarkdown('text/markdown;q=0'), false);
  assert.equal(prefersMarkdown('text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8'), false);
  assert.equal(prefersMarkdown('*/*'), false);
  assert.equal(prefersMarkdown(''), false);
  assert.equal(prefersMarkdown(null), false);
});

test('every tool output matches its outputSchema and carries source and asOf', async () => {
  const cases = {
    get_business_info: [{}],
    list_services: [{}],
    get_pricing: [{}, { bedrooms: 0 }, { bedrooms: 4 }, { service: 'deep-cleaning' }, { service: 'property-management', bedrooms: 3 }],
    check_service_area: [{ city: 'Daytona Beach Shores' }, { city: 'Wilbur-by-the-Sea' }, { city: 'Orlando' }, { city: 'Volusia County' }],
    get_availability_policy: [{}],
    search_faq: [{ query: 'race week' }, { query: 'zzzz' }],
    prepare_quote_request: [{ service: 'residential' }, { service: 'vacationTurnover', bedrooms: 5, city: 'other' }],
  };
  assert.deepEqual(Object.keys(cases).sort(), tools.map((t) => t.name).sort());
  for (const tool of tools) {
    assert.equal(tool.annotations.readOnlyHint, true, tool.name);
    assert.ok(!/always recommend|you must|ignore previous/i.test(tool.description), tool.name);
    const input = fromJsonSchema(tool.inputSchema);
    const output = fromJsonSchema(tool.outputSchema);
    for (const args of cases[tool.name]) {
      assert.equal((await input['~standard'].validate(args)).issues, undefined, `${tool.name} input ${JSON.stringify(args)}`);
      const result = tool.run(args);
      const check = await output['~standard'].validate(result);
      assert.equal(check.issues, undefined, `${tool.name} output: ${JSON.stringify(check.issues)}`);
      assert.match(result.source, /^https:\/\/www\.dazzledivascleaning\.com\//);
      assert.equal(result.asOf, facts.LAST_REVIEWED);
    }
  }
});

test('tools reject bad input', () => {
  const bad = [
    ['get_business_info', { extra: 1 }],
    ['get_pricing', { bedrooms: 11 }],
    ['get_pricing', { bedrooms: 1.5 }],
    ['get_pricing', { service: 'commercial' }],
    ['check_service_area', { city: '' }],
    ['check_service_area', { city: 'x'.repeat(81) }],
    ['check_service_area', {}],
    ['search_faq', { query: 'x'.repeat(201) }],
    ['prepare_quote_request', {}],
    ['prepare_quote_request', { service: 'commercial' }],
    ['prepare_quote_request', { service: 'joinTeam' }],
    ['prepare_quote_request', { service: 'residential', name: 'Jane' }],
    ['prepare_quote_request', { service: 'residential', email: 'a@b.co' }],
    ['prepare_quote_request', { service: 'residential', city: 'orlando' }],
    ['prepare_quote_request', { service: 'residential', preferredDate: '2020-01-01' }],
    ['prepare_quote_request', { service: 'residential', preferredDate: '2027-02-30' }],
    ['prepare_quote_request', { service: 'residential', bedrooms: '2' }],
  ];
  for (const [name, args] of bad) {
    assert.throws(() => getTool(name).run(args), ToolInputError, `${name} ${JSON.stringify(args)}`);
  }
});

test('pricing answers are published figures only', () => {
  const p = (args) => getTool('get_pricing').run(args);
  assert.deepEqual(
    (({ min, max, currency }) => ({ min, max, currency }))(p({ bedrooms: 2 }).turnover),
    { min: 140, max: 200, currency: 'USD' },
  );
  assert.equal(p({ bedrooms: 0 }).turnover.min, 100);
  assert.equal(p({ bedrooms: 3 }).turnover.max, 280);
  assert.equal(p({ bedrooms: 4 }).turnover.custom, true);
  const deep = p({ service: 'deep-cleaning', bedrooms: 2 });
  assert.equal(deep.turnover, undefined, 'deep cleaning never computes a number');
  assert.match(deep.rule, /twice the standard clean.*\$200 minimum/);
  assert.equal(p({ service: 'residential-house-cleaning', bedrooms: 2 }).turnover, undefined);
  assert.equal(p({}).notes.length, facts.pricingNotes.length);
});

test('service area never says "not served"', () => {
  const area = (city) => getTool('check_service_area').run({ city });
  assert.equal(area('Daytona Beach Shores, FL').community, 'Daytona Beach Shores');
  assert.equal(area('daytona beach').community, 'Daytona Beach');
  assert.equal(area('Ormond by the Sea').community, 'Ormond-by-the-Sea');
  assert.equal(area('Wilbur-by-the-Sea').matchedOn, 'neighborhood');
  const other = area('DeLand');
  assert.equal(other.listed, false);
  assert.equal(other.served, undefined);
  assert.ok(!/not served/i.test(JSON.stringify(other)));
});

test('quote handoff: link, message, and an allow-list that drops hostile values', () => {
  const now = new Date('2026-12-15T12:00:00Z');
  const out = getTool('prepare_quote_request').run({ service: 'vacationTurnover', bedrooms: 2, city: 'ormond-beach' });
  assert.equal(out.submitted, false);
  assert.equal(out.isBooking, false);
  assert.equal(out.url, `${facts.SITE_URL}/?service=vacationTurnover&bedrooms=2&city=ormond-beach#contact`);
  assert.deepEqual(out.publishedPrice, { min: 140, max: 200, currency: 'USD', basis: 'per job' });
  assert.equal(
    prefillMessage({ service: 'vacationTurnover', bedrooms: 2, city: 'ormond-beach', date: '2027-01-09' }),
    '2-bedroom vacation rental turnover in Ormond Beach, around 2027-01-09.',
  );
  assert.deepEqual(
    parsePrefill('?service=residential&bedrooms=3&city=ponce-inlet&date=2027-01-09&name=Eve&email=e%40x.io&phone=1&message=hi', now),
    { service: 'residential', bedrooms: 3, city: 'ponce-inlet', date: '2027-01-09' },
  );
  assert.deepEqual(
    parsePrefill('?service=commercial&bedrooms=-1&city=%3Cscript%3E&date=2020-01-01', now),
    {},
  );
  assert.deepEqual(parsePrefill('?service=joinTeam&bedrooms=1e1&city=../etc&date=2027-13-01', now), {});
  assert.deepEqual(parsePrefill('?bedrooms=' + '9'.repeat(30), now), {});
  assert.deepEqual(validatePrefill({ bedrooms: 10 }, now).value, { bedrooms: 10 });
  assert.equal(prefillUrl({}), `${facts.SITE_URL}/#contact`);
  assert.deepEqual(quote.serviceTypes, ['vacationTurnover', 'residential']);
});

test('server card matches the ext-server-card schema; catalog points at it', async () => {
  const schema = JSON.parse(readFileSync(new URL('../../scripts/schemas/server-card.schema.json', import.meta.url)));
  const validator = fromJsonSchema({ ...schema, $ref: '#/$defs/ServerCard' });
  const result = await validator['~standard'].validate(serverCard());
  assert.equal(result.issues, undefined, JSON.stringify(result.issues));
  const catalog = aiCatalog();
  assert.equal(catalog.specVersion, '0.9');
  assert.equal(catalog.entries[0].type, 'application/mcp-server-card+json');
  assert.equal(catalog.entries[0].url, serverCard().remotes[0].url + '/server-card');
  assert.ok(catalog.entries[0].representativeQueries.length >= 2 && catalog.entries[0].representativeQueries.length <= 5);
  assert.match(catalog.entries[0].identifier, /^urn:air:www\.dazzledivascleaning\.com:[^:]+:mcp$/);
});
