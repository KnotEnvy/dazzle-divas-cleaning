// proxy.js (Next 16's name for middleware)
//
// Markdown content negotiation for agents. A GET or HEAD for a page that has
// a Markdown version, whose Accept header asks for text/markdown at least as
// strongly as text/html, is rewritten to the Markdown route (app/md).
//
// The matcher only fires when the Accept header mentions text/markdown, and
// only on Markdown-capable paths. Browsers never send text/markdown, so
// normal page views never run this code and static HTML stays static.
// Vary: Accept and the per-page Link header on the HTML come from
// next.config.js headers(), not from here.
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
    { source: '/', has: [{ type: 'header', key: 'accept', value: '.*text/markdown.*' }] },
    { source: '/(pricing|faq|about)', has: [{ type: 'header', key: 'accept', value: '.*text/markdown.*' }] },
    { source: '/services/:slug', has: [{ type: 'header', key: 'accept', value: '.*text/markdown.*' }] },
    { source: '/cleaning/:slug', has: [{ type: 'header', key: 'accept', value: '.*text/markdown.*' }] },
  ],
};
