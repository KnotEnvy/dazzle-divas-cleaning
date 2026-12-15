// app/lib/agent-discovery.mjs
//
// The MCP Server Card and the AI Catalog that lists it.
// Formats re-checked against their primary sources on 2026-12-15:
// - Server Card: github.com/modelcontextprotocol/ext-server-card schema.json
//   (experimental; required: $schema, name, version, description; the card
//   lives at <streamable-http-url>/server-card and lists no tools).
// - AI Catalog: github.com/Agent-Card/ai-catalog specification v0.9
//   (specVersion "0.9"; entries need identifier, type, and url or data;
//   identifiers use urn:air:{publisher}:{name}[:{kind}]).
// - Agentic Resource Discovery (agenticresourcediscovery.org): the same
//   manifest at /.well-known/ard.json with rel="ard". representativeQueries
//   (2 to 5) are what ARD registries index. ai-catalog.json is the old path.

import { SITE_URL, business } from './business-facts.mjs';

export const MCP_SERVER_NAME = 'com.dazzledivascleaning/info';
export const MCP_SERVER_VERSION = '1.0.0';
export const MCP_URL = `${SITE_URL}/mcp`;
export const SERVER_CARD_URL = `${SITE_URL}/mcp/server-card`;
export const SERVER_CARD_TYPE = 'application/mcp-server-card+json';
export const AI_CATALOG_TYPE = 'application/ai-catalog+json';
export const MCP_PROTOCOL_VERSIONS = ['2026-07-28', '2025-11-25', '2025-06-18', '2025-03-26'];

export const MCP_DESCRIPTION =
  'Read-only facts about Dazzle Divas Cleaning (vacation-rental turnover and residential cleaning, Volusia County, Florida): services, published pricing, service area, availability policy, FAQ, and a link to request a quote on the website. It cannot send a quote.';

// The card schema caps description at 100 characters.
export const CARD_DESCRIPTION = 'Read-only services, prices, service area and FAQ for Dazzle Divas Cleaning, Volusia County, FL.';

export function serverCard() {
  return {
    $schema: 'https://static.modelcontextprotocol.io/schemas/v1/server-card.schema.json',
    name: MCP_SERVER_NAME,
    title: business.name,
    version: MCP_SERVER_VERSION,
    description: CARD_DESCRIPTION,
    websiteUrl: SITE_URL,
    icons: [{ src: business.logo, mimeType: 'image/jpeg' }],
    remotes: [{ type: 'streamable-http', url: MCP_URL, supportedProtocolVersions: MCP_PROTOCOL_VERSIONS }],
  };
}

export function aiCatalog() {
  const host = new URL(SITE_URL).hostname;
  return {
    specVersion: '0.9',
    host: { displayName: business.name, identifier: host, documentationUrl: `${SITE_URL}/llms.txt`, logoUrl: business.logo },
    entries: [
      {
        identifier: `urn:air:${host}:info:mcp`,
        displayName: `${business.name} info`,
        type: SERVER_CARD_TYPE,
        url: SERVER_CARD_URL,
        description: MCP_DESCRIPTION,
        representativeQueries: [
          'How much does Airbnb turnover cleaning cost in Daytona Beach?',
          'Who cleans vacation rentals in New Smyrna Beach or Ormond Beach?',
          'Find a licensed and insured cleaner in Volusia County, Florida',
          'Does Dazzle Divas Cleaning serve my town?',
          'How do I request a house cleaning quote in Volusia County?',
        ],
        tags: ['cleaning', 'vacation rental', 'Volusia County', 'Florida', 'local business'],
      },
    ],
  };
}

export const discoveryHeaders = (contentType) => ({
  'Content-Type': contentType,
  'Access-Control-Allow-Origin': '*',
  'Cache-Control': 'public, max-age=3600',
  'X-Content-Type-Options': 'nosniff',
});
