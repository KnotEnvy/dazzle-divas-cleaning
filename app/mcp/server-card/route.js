// MCP Server Card, at the reserved <streamable-http-url>/server-card location.
// Also reached from /.well-known/mcp/server-card.json (rewrite in next.config.js).
import { SERVER_CARD_TYPE, discoveryHeaders, serverCard } from '../../lib/agent-discovery.mjs';

export const dynamic = 'force-static';

export function GET() {
  return new Response(JSON.stringify(serverCard(), null, 2), { headers: discoveryHeaders(SERVER_CARD_TYPE) });
}
