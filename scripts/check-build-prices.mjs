#!/usr/bin/env node
// scripts/check-build-prices.mjs — run after `npm run build`.
//
// Scans every prerendered page and text route in .next/server/app for dollar
// amounts and fails on any amount that is not in the owner-confirmed pricing
// policy (app/lib/business-facts.mjs), apart from the reviewed exceptions
// below. Usage: node scripts/check-build-prices.mjs [distDir]
import { readFileSync, readdirSync, statSync } from 'node:fs';
import { join, relative } from 'node:path';
import { pricing } from '../app/lib/business-facts.mjs';

const DIST = process.argv[2] || process.env.NEXT_DIST_DIR || '.next';
const ROOT = join(DIST, 'server', 'app');

const ALLOWED = new Set([...pricing.turnover.flatMap((t) => [t.min, t.max]), pricing.deepClean.minimum]);

// Amounts that are not business prices, reviewed by hand (2026-12-15).
const EXCEPTIONS = {
  'services/emergency-cleaning.html': { amounts: [0], why: '"$0 same-day surcharge" restates the policy' },
  'terms-of-service.html': { amounts: [25, 75], why: 'late fee and no-access trip charge, unchanged in Terms (handoff.json invariant)' },
  'guides/volusia-county-short-term-rental-rules.html': { amounts: [10, 50, 1000], why: 'county fees and a tax threshold, not business prices' },
  'guides/airbnb-cleaning-fee-florida.html': { amounts: [180, 22.5, 26, 90], why: 'worked example of a host cleaning fee and its tax' },
};

function* walk(dir) {
  for (const name of readdirSync(dir)) {
    const path = join(dir, name);
    if (statSync(path).isDirectory()) yield* walk(path);
    // Pages, plus text route handlers (robots, llms, Markdown); not images.
    else if (name.endsWith('.html') || (name.endsWith('.body') && !/\.(ico|png|jpe?g|svg|webp|webmanifest)\.body$/.test(name))) yield path;
  }
}

// Drop inline scripts (RSC payload duplicates the HTML) but keep JSON-LD.
const stripScripts = (html) =>
  html.replace(/<script\b([^>]*)>[\s\S]*?<\/script>/g, (tag, attrs) => (attrs.includes('application/ld+json') ? tag : ''));

let failures = 0;
let files = 0;
for (const file of walk(ROOT)) {
  files += 1;
  const rel = relative(ROOT, file);
  const text = stripScripts(readFileSync(file, 'utf8'));
  const extra = new Set(EXCEPTIONS[rel]?.amounts || []);
  for (const m of text.matchAll(/\$(\d[\d,]*(?:\.\d+)?)/g)) {
    const amount = Number(m[1].replace(/,/g, ''));
    if (ALLOWED.has(amount) || extra.has(amount)) continue;
    failures += 1;
    console.error(`${rel}: $${m[1]} is not in the pricing policy`);
  }
}
if (!files) {
  console.error(`No prerendered files under ${ROOT}. Run npm run build first.`);
  process.exit(2);
}
console.log(`${files} files scanned, ${failures} unpublished amount(s).`);
process.exit(failures ? 1 : 0);
