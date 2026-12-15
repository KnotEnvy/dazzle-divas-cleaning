#!/usr/bin/env node
// scripts/agent-smoke.mjs — agent-readiness smoke test (dev only).
//
// Runs against a production server you start yourself:
//   npm run build && npx next start -p 4500
//   node scripts/agent-smoke.mjs http://localhost:4500
//
// Playwright is NOT a project dependency (nothing is downloaded on Vercel).
// The script resolves `playwright-core` or `playwright` if installed, or the
// module at PLAYWRIGHT_MODULE. Chromium comes from CHROMIUM_PATH, or from
// Playwright's own install. Example:
//   PLAYWRIGHT_MODULE=/path/to/node_modules/playwright-core \
//   CHROMIUM_PATH=~/.cache/ms-playwright/chromium-1255/chrome-linux64/chrome \
//   node scripts/agent-smoke.mjs http://localhost:4500
//
// It never sends a quote: every POST /api/quote is intercepted and answered
// locally. Screenshots go to SMOKE_OUT (default: the OS temp directory).

import { mkdirSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { createRequire } from 'node:module';
import { pathToFileURL } from 'node:url';
import { pricing, business } from '../app/lib/business-facts.mjs';

const BASE = (process.argv[2] || 'http://localhost:4500').replace(/\/$/, '');
const OUT = process.env.SMOKE_OUT || join(tmpdir(), 'dazzle-agent-smoke');
mkdirSync(OUT, { recursive: true });

async function loadPlaywright() {
  const candidates = [process.env.PLAYWRIGHT_MODULE, 'playwright-core', 'playwright'].filter(Boolean);
  const require = createRequire(import.meta.url);
  for (const name of candidates) {
    try {
      const resolved = name.startsWith('/') ? pathToFileURL(require.resolve(name)).href : name;
      const mod = await import(resolved);
      return mod.chromium || mod.default?.chromium;
    } catch {
      // try the next one
    }
  }
  console.error('Playwright is not installed. Install playwright-core somewhere and set PLAYWRIGHT_MODULE.');
  process.exit(2);
}

const results = [];
function check(name, ok, detail = '') {
  results.push({ name, ok });
  console.log(`${ok ? 'PASS' : 'FAIL'}  ${name}${detail ? `  — ${detail}` : ''}`);
}

const PAGES = ['/', '/pricing', '/services/vacation-rental-turnover'];
const PRICE_STRINGS = pricing.turnover.flatMap((t) => [`$${t.min}`, `${t.max}`]);
const FORM_LABELS = ['Name', 'Email', 'Phone Number', 'Service Type', 'Message'];

// Records quote analytics, celebrate events and WebMCP registrations.
const INIT = () => {
  window.__smoke = { events: [], celebrate: 0, tools: [] };
  window.gtag = (...args) => window.__smoke.events.push(args);
  window.addEventListener('dazzle:celebrate', () => { window.__smoke.celebrate += 1; });
  if (window.__fakeWebMcp) return;
};
const FAKE_WEBMCP = () => {
  const registry = [];
  window.__registry = registry;
  Object.defineProperty(document, 'modelContext', {
    configurable: true,
    value: { registerTool: async (tool, opts) => { registry.push(tool); opts?.signal?.addEventListener('abort', () => { const i = registry.indexOf(tool); if (i >= 0) registry.splice(i, 1); }); } },
  });
};

async function main() {
  const chromium = await loadPlaywright();
  const executablePath = process.env.CHROMIUM_PATH || undefined;
  const browser = await chromium.launch({ executablePath, headless: true });
  const context = await browser.newContext({ viewport: { width: 1366, height: 900 } });
  await context.addInitScript(INIT);
  const quotePosts = [];
  await context.route('**/api/quote', async (route) => {
    const body = route.request().postData();
    quotePosts.push(JSON.parse(body || '{}'));
    await route.fulfill({ status: 200, contentType: 'application/json', body: JSON.stringify({ ok: true, delivered: true, id: `smoke-${quotePosts.length}` }) });
  });

  try {
    for (const path of PAGES) {
      const page = await context.newPage();
      await page.goto(BASE + path, { waitUntil: 'networkidle' });
      const webdriver = await page.evaluate(() => navigator.webdriver === true);
      check(`${path}: navigator.webdriver is true`, webdriver);
      const main = page.locator('main').first();
      const hasMain = (await main.count()) > 0;
      const scope = hasMain ? main : page.locator('body');
      const aria = await scope.ariaSnapshot();
      await page.screenshot({ path: join(OUT, `${path === '/' ? 'home' : path.slice(1).replace(/\//g, '_')}.png`), fullPage: true });
      // The home page shows the starting price only; the full table is on /pricing.
      const missingPrices = path === '/' ? [] : PRICE_STRINGS.filter((p) => !aria.includes(p));
      check(`${path}: aria snapshot has every turnover price`, missingPrices.length === 0, missingPrices.length ? `missing ${missingPrices.join(', ')}` : '');
      const bodyText = await page.locator('body').innerText();
      check(`${path}: phone number present`, bodyText.includes(business.phone.display) || aria.includes(business.phone.display));
      if (path === '/') {
        const missingLabels = FORM_LABELS.filter((l) => !aria.includes(l));
        check('/: every quote-form label in the aria snapshot', missingLabels.length === 0, missingLabels.join(', '));
      }

      // 2. Nothing with text stays faded once the page settles.
      await page.waitForTimeout(1000);
      const faded = await page.evaluate(() => {
        const root = document.querySelector('main') || document.body;
        const out = [];
        for (const el of root.querySelectorAll('*')) {
          if (el.closest('[aria-hidden="true"]')) continue;
          if (getComputedStyle(el).visibility === 'hidden') continue; // closed menus
          const own = [...el.childNodes].some((n) => n.nodeType === 3 && n.textContent.trim());
          if (!own) continue;
          let node = el; let opacity = 1;
          while (node && node !== document.documentElement) { opacity *= Number(getComputedStyle(node).opacity); node = node.parentElement; }
          if (opacity < 0.7) out.push(`${el.tagName.toLowerCase()}:"${el.textContent.trim().slice(0, 30)}"`);
        }
        return out;
      });
      check(`${path}: no hidden or faint text after 1s (unscrolled)`, faded.length === 0, faded.length ? `${faded.length} faded, e.g. ${faded.slice(0, 3).join(' | ')}` : '');

      // 3 + 4. Hit targets stay put under the pointer and are not covered.
      const targets = page.locator('main a[href^="tel:"], main a[href$="#contact"], form button[type="submit"]');
      const n = Math.min(await targets.count(), 6);
      let drift = 0; let covered = 0; let checked = 0;
      for (let i = 0; i < n; i += 1) {
        const t = targets.nth(i);
        if (!(await t.isVisible())) continue;
        await t.scrollIntoViewIfNeeded();
        const a = await t.boundingBox();
        await page.mouse.move(a.x + a.width / 2, a.y + a.height / 2);
        await page.waitForTimeout(500);
        const b = await t.boundingBox();
        if (Math.abs(a.x - b.x) > 0.5 || Math.abs(a.y - b.y) > 0.5) drift += 1;
        const hit = await t.evaluate((el) => {
          const r = el.getBoundingClientRect();
          const top = document.elementFromPoint(r.x + r.width / 2, r.y + r.height / 2);
          return !!top && (top === el || el.contains(top));
        });
        if (!hit) covered += 1;
        checked += 1;
      }
      check(`${path}: ${checked} CTAs/submit keep their box under the pointer`, drift === 0, drift ? `${drift} moved` : '');
      check(`${path}: elementFromPoint hits each CTA/submit`, covered === 0, covered ? `${covered} covered` : '');
      await page.close();
    }

    // 5. Programmatic fill without events, honeypot, payload, success copy.
    {
      const page = await context.newPage();
      await page.goto(`${BASE}/#contact`, { waitUntil: 'networkidle' });
      const named = await page.evaluate(() => {
        const form = document.querySelector('#contact form') || document.querySelector('form');
        return { names: [...form.elements].map((e) => e.name).filter(Boolean), fd: [...new FormData(form).keys()], honeypotInForm: form.contains(document.getElementById('company')) };
      });
      check('honeypot is not a named form field', !named.names.includes('company') && !named.fd.includes('company'), `named: ${named.names.join(',')}`);
      const fill = async (extra = {}) => page.evaluate((x) => {
        const set = (id, v) => { document.getElementById(id).value = v; };
        set('name', 'Smoke Test'); set('email', 'smoke@example.com'); set('phone', '(386) 555-0100');
        set('serviceType', 'residential'); set('message', '3BR beach house in Ponce Inlet, monthly clean.');
        if (x.company) set('company', x.company);
      }, extra);
      await fill();
      await page.click('form button[type="submit"]');
      await page.waitForSelector('[role="status"] >> text=Request received.', { timeout: 5000 });
      const p1 = quotePosts.at(-1);
      check('value-only fill posts the DOM values', p1 && p1.name === 'Smoke Test' && p1.email === 'smoke@example.com' && p1.serviceType === 'residential' && p1.message.startsWith('3BR') && p1.phone === '(386) 555-0100', JSON.stringify(p1));
      check('honeypot still sent, empty', p1 && p1.company === '');
      const status = await page.locator('[role="status"]').innerText();
      check('success copy is truthful and shows the reference', /Reference: smoke-1\./.test(status) && /not a booking/.test(status) && /within 24 hours/.test(status), status.replace(/\s+/g, ' '));
      const smoke = await page.evaluate(() => window.__smoke);
      check('dazzle:celebrate fired once', smoke.celebrate === 1);
      check('quote_submit analytics event fired', smoke.events.some((e) => e[0] === 'event' && e[1] === 'quote_submit'));
      await fill({ company: 'Acme Bots' });
      await page.click('form button[type="submit"]');
      await page.waitForTimeout(800);
      check('a filled honeypot still reaches the payload', quotePosts.at(-1)?.company === 'Acme Bots');
      await page.close();
    }

    // 7. URL prefill: allow-listed keys only; hostile values ignored.
    {
      const page = await context.newPage();
      const date = new Date(Date.now() + 20 * 864e5).toISOString().slice(0, 10);
      await page.goto(`${BASE}/?service=residential&bedrooms=3&city=ponce-inlet&date=${date}&name=Eve&email=eve%40evil.io&phone=555&message=%3Cscript%3Ealert(1)%3C%2Fscript%3E&utm_source=smoke#contact`, { waitUntil: 'networkidle' });
      const v = await page.evaluate(() => ({ s: document.getElementById('serviceType').value, m: document.getElementById('message').value, n: document.getElementById('name').value, e: document.getElementById('email').value, p: document.getElementById('phone').value, url: location.pathname + location.search + location.hash }));
      check('prefill: allow-listed keys applied', v.s === 'residential' && v.m === `3-bedroom residential cleaning in Ponce Inlet, around ${date}.`, JSON.stringify(v));
      check('prefill: name/email/phone/message from URL ignored', v.n === '' && v.e === '' && v.p === '');
      check('prefill: prefill and personal params removed, others kept', v.url === '/?utm_source=smoke#contact', v.url);
      await page.goto(`${BASE}/?service=commercial&bedrooms=99&city=%3Cimg%20src%3Dx%3E&date=2020-01-01#contact`, { waitUntil: 'networkidle' });
      const h = await page.evaluate(() => ({ s: document.getElementById('serviceType').value, m: document.getElementById('message').value, url: location.pathname + location.search + location.hash }));
      check('prefill: hostile values ignored', h.s === 'vacationTurnover' && h.m === '' && h.url === '/#contact', JSON.stringify(h));
      await page.close();
    }

    // 8. WebMCP (fake document.modelContext): tools register; fill never submits.
    {
      const ctx = await browser.newContext();
      await ctx.addInitScript(FAKE_WEBMCP);
      const posts = [];
      await ctx.route('**/api/quote', (route) => { posts.push(route.request().postData()); return route.fulfill({ status: 500, body: '{}' }); });
      const page = await ctx.newPage();
      await page.goto(`${BASE}/`, { waitUntil: 'networkidle' });
      await page.waitForFunction(() => window.__registry && window.__registry.length >= 8, null, { timeout: 8000 }).catch(() => {});
      const names = await page.evaluate(() => window.__registry.map((t) => t.name).sort());
      check('WebMCP: 7 read-only tools + form fill registered', names.length === 8 && names.includes('request_cleaning_quote'), names.join(','));
      const price = await page.evaluate(async () => (await window.__registry.find((t) => t.name === 'get_pricing').execute({ bedrooms: 2 })).turnover);
      check('WebMCP: get_pricing({bedrooms:2}) = $140–200', price?.min === 140 && price?.max === 200);
      const filled = await page.evaluate(async () => {
        const t = window.__registry.find((x) => x.name === 'request_cleaning_quote');
        const r = await t.execute({ name: 'Ann Agent', email: 'ann@example.com', serviceType: 'vacationTurnover', message: '2BR condo turnover in Daytona Beach.' });
        await new Promise((res) => setTimeout(res, 300));
        return { r, name: document.getElementById('name').value, focused: document.activeElement?.type };
      });
      check('WebMCP: fill tool fills, focuses submit, does not send', filled.r.status === 'filled' && filled.r.submitted === false && filled.name === 'Ann Agent' && filled.focused === 'submit' && posts.length === 0, JSON.stringify(filled));
      const refused = await page.evaluate(async () => window.__registry.find((x) => x.name === 'request_cleaning_quote').execute({ name: 'A', email: 'a@b.co', serviceType: 'commercial', message: 'Office cleaning please.' }));
      check('WebMCP: fill tool refuses commercial', refused.status === 'needs_changes' && !!refused.errors.serviceType);
      await ctx.close();
    }

    // 6. Markdown negotiation.
    {
      const md = await fetch(`${BASE}/pricing`, { headers: { Accept: 'text/markdown' } });
      const mdBody = await md.text();
      const file = await fetch(`${BASE}/pricing.md`);
      const fileBody = await file.text();
      check('GET /pricing Accept: text/markdown → text/markdown', (md.headers.get('content-type') || '').startsWith('text/markdown'));
      check('… with Vary: Accept', /accept/i.test(md.headers.get('vary') || ''));
      check('/pricing.md returns the same body', mdBody === fileBody && mdBody.includes('# Pricing'));
      const html = await fetch(`${BASE}/pricing`, { headers: { Accept: 'text/html,application/xhtml+xml,*/*;q=0.8' } });
      check('browsers still get HTML', (html.headers.get('content-type') || '').startsWith('text/html'));
    }
  } finally {
    await browser.close();
  }

  const failed = results.filter((r) => !r.ok);
  console.log(`\n${results.length - failed.length}/${results.length} passed. Screenshots: ${OUT}`);
  process.exit(failed.length ? 1 : 0);
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
