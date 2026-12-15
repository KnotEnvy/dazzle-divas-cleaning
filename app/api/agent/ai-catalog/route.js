// AI Catalog, served at /.well-known/ai-catalog.json through a rewrite in
// next.config.js (no dot-folders under app/).
import { AI_CATALOG_TYPE, aiCatalog, discoveryHeaders } from '../../../lib/agent-discovery.mjs';

export const dynamic = 'force-static';

export function GET() {
  return new Response(JSON.stringify(aiCatalog(), null, 2), { headers: discoveryHeaders(AI_CATALOG_TYPE) });
}
