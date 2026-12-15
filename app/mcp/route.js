// Remote MCP server (Streamable HTTP), read-only. https://www.dazzledivascleaning.com/mcp
//
// Serves the tools in app/lib/agent-tools.mjs with the official MCP SDK v2
// (@modelcontextprotocol/server): the 2026-07-28 stateless revision natively
// and 2025-era clients through the SDK's stateless fallback. GET and DELETE
// answer 405 (no sessions).
//
// It never sends a quote. prepare_quote_request only returns a link to the
// website form, where a person submits it and every protection on /api/quote
// (origin check, honeypot, rate limit, duplicate suppression, Turnstile) runs.
// No authentication, no personal data in or out, nothing logged except errors.
import { McpServer, createMcpHandler, fromJsonSchema } from '@modelcontextprotocol/server';
import { ToolInputError, tools } from '../lib/agent-tools.mjs';
import { MCP_DESCRIPTION, MCP_SERVER_NAME, MCP_SERVER_VERSION } from '../lib/agent-discovery.mjs';
import { business } from '../lib/business-facts.mjs';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';
export const maxDuration = 10;

const CACHE = { ttlMs: 3600000, cacheScope: 'public' };
const MAX_BODY = 16 * 1024;

function buildServer() {
  const server = new McpServer(
    { name: MCP_SERVER_NAME, title: business.name, version: MCP_SERVER_VERSION, websiteUrl: business.url },
    {
      instructions: MCP_DESCRIPTION,
      cacheHints: { 'tools/list': CACHE, 'server/discover': CACHE },
    },
  );
  for (const tool of tools) {
    server.registerTool(
      tool.name,
      {
        title: tool.title,
        description: tool.description,
        inputSchema: fromJsonSchema(tool.inputSchema),
        outputSchema: fromJsonSchema(tool.outputSchema),
        annotations: { title: tool.title, readOnlyHint: true, destructiveHint: false, idempotentHint: true, openWorldHint: false },
      },
      async (args) => {
        try {
          const result = tool.run(args ?? {});
          return { content: [{ type: 'text', text: JSON.stringify(result) }], structuredContent: result };
        } catch (error) {
          if (error instanceof ToolInputError) {
            return { content: [{ type: 'text', text: error.message }], isError: true };
          }
          throw error;
        }
      },
    );
  }
  return server;
}

const handler = createMcpHandler(buildServer, {
  maxRequestBodySize: MAX_BODY,
  logger: { debug() {}, info() {}, warn: console.warn, error: console.error },
  onerror: (error) => console.error('mcp:', error?.message || error),
});

const serve = (request) => handler.fetch(request);

export { serve as GET, serve as POST, serve as DELETE };
