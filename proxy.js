// proxy.js (Next 16's name for middleware)
//
// Markdown content negotiation for agents. A GET or HEAD for a page that has
// a Markdown version, whose Accept header asks for text/markdown at least as
// strongly as text/html, is rewritten to the Markdown route (app/md).
//
// The matcher only fires when the Accept header mentions markdown, and
// only on Markdown-capable paths. Browsers never send text/markdown, so
// normal page views never run this code and static HTML stays static.
// The per-page Link header comes from next.config.js headers(). Next replaces
// the Vary header on HTML responses, so the HTML does not list Accept; only the
// Markdown responses do. That is safe on Vercel, where this proxy runs before
// the edge cache, and behind Cloudflare while it does not cache HTML (its
// default). A "cache everything" rule there could serve one variant for both:
// if one is ever added, exclude these paths.
//
// Media types are case-insensitive, so the matcher spells "markdown" in either
// case and prefersMarkdown() does the exact check.
import { NextResponse } from 'next/server';
import { hasMarkdown, markdownRoute, prefersMarkdown } from './app/lib/markdown-negotiation.mjs';

export function proxy(request) {
  const { pathname } = request.nextUrl;
  if (
    (request.method === 'GET' || request.method === 'HEAD') &&
    hasMarkdown(pathname) &&
    prefersMarkdown(request.headers.get('accept'))
  ) {
    return NextResponse.rewrite(new URL(markdownRoute(pathname), request.url));
  }
  return NextResponse.next();
}

// Literal values only: Next reads the matcher statically at build time.
export const config = {
  matcher: [
    { source: '/', has: [{ type: 'header', key: 'accept', value: '.*[Mm][Aa][Rr][Kk][Dd][Oo][Ww][Nn].*' }] },
    { source: '/(pricing|faq|about)', has: [{ type: 'header', key: 'accept', value: '.*[Mm][Aa][Rr][Kk][Dd][Oo][Ww][Nn].*' }] },
    { source: '/services/:slug', has: [{ type: 'header', key: 'accept', value: '.*[Mm][Aa][Rr][Kk][Dd][Oo][Ww][Nn].*' }] },
    { source: '/cleaning/:slug', has: [{ type: 'header', key: 'accept', value: '.*[Mm][Aa][Rr][Kk][Dd][Oo][Ww][Nn].*' }] },
  ],
};
