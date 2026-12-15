// Every Markdown page in one file, generated from app/lib/business-facts.mjs.
import { llmsFullTxt, textHeaders } from '../lib/agent-markdown.mjs';

export const dynamic = 'force-static';

export function GET() {
  return new Response(llmsFullTxt(), { headers: textHeaders('text/plain; charset=utf-8') });
}
