#!/usr/bin/env node
// Submit URLs to IndexNow (Bing, Copilot, Yandex, Seznam, Naver and others;
// Google does not use it). Manual command only: run it after a deploy that
// changed page content. Nothing calls it automatically.
//
//   npm run indexnow -- --dry-run                 # print what would be sent
//   npm run indexnow                              # every URL in the live sitemap
//   npm run indexnow -- --since 2026-12-15        # only URLs whose lastmod >= date
//   npm run indexnow -- --sitemap http://localhost:4520/sitemap.xml --dry-run
//
// The key file lives at public/<key>.txt and is served at
// https://www.dazzledivascleaning.com/<key>.txt, which proves ownership.
// URLs are read from the sitemap, so they always match the canonical host.

import { readdirSync, readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const SITE_URL = 'https://www.dazzledivascleaning.com';
const ENDPOINT = 'https://api.indexnow.org/indexnow';
const root = join(dirname(fileURLToPath(import.meta.url)), '..');

function arg(name) {
  const i = process.argv.indexOf(name);
  return i === -1 ? undefined : process.argv[i + 1];
}
const dryRun = process.argv.includes('--dry-run');
const since = arg('--since');
const sitemapUrl = arg('--sitemap') || `${SITE_URL}/sitemap.xml`;

function findKey() {
  const files = readdirSync(join(root, 'public')).filter((f) => /^[a-f0-9]{32}\.txt$/.test(f));
  if (files.length !== 1) {
    throw new Error(`Expected exactly one IndexNow key file in public/, found ${files.length}.`);
  }
  const key = readFileSync(join(root, 'public', files[0]), 'utf8').trim();
  if (`${key}.txt` !== files[0]) throw new Error('Key file name and content differ.');
  return key;
}

async function readSitemap(url) {
  const res = await fetch(url);
  if (!res.ok) throw new Error(`Sitemap ${url} returned ${res.status}`);
  const xml = await res.text();
  return [...xml.matchAll(/<url>([\s\S]*?)<\/url>/g)].map(([, block]) => ({
    loc: block.match(/<loc>(.*?)<\/loc>/)?.[1]?.trim(),
    lastmod: block.match(/<lastmod>(.*?)<\/lastmod>/)?.[1]?.trim(),
  }));
}

const key = findKey();
const entries = await readSitemap(sitemapUrl);
const urls = entries
  .filter((e) => e.loc)
  .filter((e) => !since || (e.lastmod && e.lastmod.slice(0, 10) >= since))
  .map((e) => e.loc);

const host = new URL(SITE_URL).host;
const foreign = urls.filter((u) => new URL(u).host !== host);
if (foreign.length) {
  throw new Error(`Sitemap lists URLs outside ${host}: ${foreign.slice(0, 3).join(', ')}`);
}
if (!urls.length) {
  console.log('No URLs to submit.');
  process.exit(0);
}

const body = { host, key, keyLocation: `${SITE_URL}/${key}.txt`, urlList: urls };

if (dryRun) {
  console.log(JSON.stringify(body, null, 2));
  console.log(`\nDry run: ${urls.length} URL(s), nothing sent.`);
  process.exit(0);
}

const res = await fetch(ENDPOINT, {
  method: 'POST',
  headers: { 'Content-Type': 'application/json; charset=utf-8' },
  body: JSON.stringify(body),
});
console.log(`IndexNow responded ${res.status} for ${urls.length} URL(s).`);
// 200 and 202 mean accepted. 403 usually means the key file is not live yet.
if (res.status !== 200 && res.status !== 202) process.exit(1);
