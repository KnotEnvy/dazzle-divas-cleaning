// app/lib/markdown-negotiation.mjs
//
// Which pages have a Markdown version, and whether a request asks for it.
// Kept small because proxy.js and next.config.js import it.

import { services, areas } from './business-facts.mjs';

export const MARKDOWN_PATHS = [
  '/',
  '/pricing',
  '/faq',
  '/about',
  ...services.map((s) => s.path),
  ...areas.map((a) => a.path),
];

const MARKDOWN_SET = new Set(MARKDOWN_PATHS);

export function hasMarkdown(pathname) {
  return MARKDOWN_SET.has(normalizePath(pathname));
}

export function normalizePath(pathname) {
  if (!pathname || pathname === '/') return '/';
  const trimmed = pathname.replace(/\/+$/, '');
  return trimmed || '/';
}

/** The public .md URL path for a page path. */
export function markdownUrl(pathname) {
  const path = normalizePath(pathname);
  return path === '/' ? '/index.md' : `${path}.md`;
}

/** The internal route that serves a page's Markdown. */
export function markdownRoute(pathname) {
  const path = normalizePath(pathname);
  return path === '/' ? '/md' : `/md${path}`;
}

// ---------------------------------------------------------------------------
// Accept negotiation

function parseAccept(header) {
  return String(header || '')
    .split(',')
    .map((part) => {
      const [type, ...params] = part.trim().toLowerCase().split(';');
      let q = 1;
      for (const param of params) {
        const [key, value] = param.trim().split('=');
        if (key === 'q') {
          const n = Number(value);
          q = Number.isFinite(n) ? Math.min(Math.max(n, 0), 1) : 0;
        }
      }
      return { type: type.trim(), q };
    })
    .filter((entry) => entry.type);
}

/**
 * True when the Accept header asks for text/markdown with q > 0 and at
 * least as strongly as text/html. Wildcards never select Markdown, so
 * browsers (which send text/html and *\/*) always get HTML.
 */
export function prefersMarkdown(acceptHeader) {
  const entries = parseAccept(acceptHeader);
  const qFor = (type) =>
    entries.filter((e) => e.type === type).reduce((max, e) => Math.max(max, e.q), -1);
  const md = qFor('text/markdown');
  if (md <= 0) return false;
  const html = qFor('text/html');
  return md >= html;
}

