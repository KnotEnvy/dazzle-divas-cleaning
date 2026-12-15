// Markdown versions of the main pages. Reached through /index.md and
// /<path>.md (rewrites in next.config.js) and through `Accept: text/markdown`
// (proxy.js). Generated from app/lib/business-facts.mjs.
import { MARKDOWN_PATHS, normalizePath, textHeaders, toMarkdown } from '../../lib/agent-markdown.mjs';

export const dynamic = 'force-static';
export const dynamicParams = false;

export function generateStaticParams() {
  return MARKDOWN_PATHS.map((path) => ({ path: path === '/' ? [] : path.slice(1).split('/') }));
}

export async function GET(_request, { params }) {
  const { path = [] } = await params;
  const pagePath = normalizePath(`/${path.join('/')}`);
  const body = toMarkdown(pagePath);
  if (body == null) return new Response('Not found\n', { status: 404, headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
  return new Response(body, { headers: textHeaders('text/markdown; charset=utf-8', { canonicalPath: pagePath }) });
}
