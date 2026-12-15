// Generated from app/lib/business-facts.mjs so it cannot drift from the site.
import { llmsTxt, textHeaders } from '../lib/agent-markdown.mjs';

export const dynamic = 'force-static';

export function GET() {
  return new Response(llmsTxt(), { headers: textHeaders('text/plain; charset=utf-8') });
}
