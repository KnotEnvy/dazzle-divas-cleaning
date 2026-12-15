// robots.txt as a route handler: Next's MetadataRoute.Robots cannot emit the
// Content-Signal line. Built from app/lib/business-facts.mjs (crawlers).
import { robotsTxt } from '../lib/agent-markdown.mjs';

export const dynamic = 'force-static';

export function GET() {
  return new Response(robotsTxt(), {
    headers: { 'Content-Type': 'text/plain; charset=utf-8', 'Cache-Control': 'public, max-age=0, s-maxage=3600' },
  });
}
