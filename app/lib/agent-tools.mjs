// app/lib/agent-tools.mjs
//
// Read-only agent tools, shared by WebMCP (components/agent/WebMcpTools.js)
// and the remote MCP server (app/mcp/route.js). Framework-free.
//
// Every answer comes from app/lib/business-facts.mjs and carries `source`
// (the canonical page) and `asOf` (the facts' last review date). No tool
// takes or returns personal data, and none sends anything: quote requests
// are only ever sent by a person from the website form.
//
// Descriptions state what a tool does. They contain no instructions to the
// model.

import {
  LAST_REVIEWED,
  SITE_URL,
  areaPolicy,
  areas,
  business,
  claims,
  faq,
  google,
  pricing,
  pricingNotes,
  quote,
  raceWeek,
  services,
} from './business-facts.mjs';
import { BEDROOMS_MAX, CITY_VALUES, prefillMessage, prefillUrl, validatePrefill } from './quote-prefill.mjs';

export class ToolInputError extends Error {
  constructor(message) {
    super(message);
    this.name = 'ToolInputError';
  }
}

const READ_ONLY = { readOnlyHint: true, untrustedContentHint: false, consequentialHint: false };
const url = (path) => (path === '/' ? `${SITE_URL}/` : `${SITE_URL}${path}`);
const meta = (path) => ({ source: url(path), asOf: LAST_REVIEWED });

const SERVICE_IDS = services.map((s) => s.id);

// JSON Schema fragments
const str = { type: 'string' };
const strArr = { type: 'array', items: str };
const metaProps = { source: str, asOf: str };
const obj = (properties, required = []) => ({
  type: 'object',
  properties: { ...properties, ...metaProps },
  required: [...required, 'source', 'asOf'],
});
const noInput = { type: 'object', properties: {}, additionalProperties: false };

function assertObject(input) {
  if (input == null) return {};
  if (typeof input !== 'object' || Array.isArray(input)) throw new ToolInputError('Input must be an object.');
  return input;
}

function rejectUnknown(input, allowed) {
  const extra = Object.keys(input).filter((k) => !allowed.includes(k));
  if (extra.length) throw new ToolInputError(`Unknown input field(s): ${extra.join(', ')}.`);
}

function tierFor(bedrooms) {
  return pricing.turnover.find((t) => bedrooms >= t.bedrooms[0] && bedrooms <= t.bedrooms[1]) || null;
}

function turnoverAnswer(bedrooms) {
  const tier = tierFor(bedrooms);
  if (!tier) return { bedrooms, custom: true, reason: pricing.turnoverCustom };
  return { bedrooms, tier: tier.label, min: tier.min, max: tier.max, currency: pricing.currency, basis: pricing.basis };
}

function normalizePlace(value) {
  return value
    .normalize('NFKD')
    .replace(/[̀-ͯ]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, ' ')
    .replace(/\b(fl|florida|usa|us)\b/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

const STOPWORDS = new Set(
  'a an and are as at be by can do does for from have how i in is it me my of on or our the to we what when where which who will with you your'.split(' '),
);

function tokens(text) {
  return normalizePlace(text)
    .split(' ')
    .filter((t) => t.length > 2 && !STOPWORDS.has(t));
}

export const tools = [
  {
    name: 'get_business_info',
    title: 'Business information',
    description:
      'Contact details, hours, service region, payment methods and Google rating for Dazzle Divas Cleaning, a vacation-rental turnover and residential cleaning company in Volusia County, Florida. The phone line is voice-only.',
    inputSchema: noInput,
    outputSchema: obj(
      {
        name: str,
        legalName: str,
        founded: { type: 'integer' },
        website: str,
        serviceRegion: str,
        phone: {
          type: 'object',
          properties: { display: str, e164: str, voiceOnly: { type: 'boolean' }, sms: { type: 'boolean' } },
          required: ['display', 'e164', 'voiceOnly', 'sms'],
        },
        email: str,
        hours: { type: 'object', properties: { days: strArr, opens: str, closes: str, timeZone: str } },
        emergency: str,
        quoteTurnaround: str,
        licensedInsured: { type: 'boolean' },
        payment: { type: 'object' },
        businessReported: strArr,
        rating: { type: 'object', properties: { value: str, count: { type: 'integer' }, source: str, asOf: str } },
      },
      ['name', 'phone', 'email', 'website'],
    ),
    annotations: READ_ONLY,
    run(input) {
      rejectUnknown(assertObject(input), []);
      return {
        name: business.name,
        legalName: business.legalName,
        founded: business.founded,
        website: business.url,
        serviceRegion: business.serviceRegion,
        phone: { ...business.phone },
        email: business.email,
        hours: {
          days: business.hours.days,
          opens: business.hours.opens,
          closes: business.hours.closes,
          timeZone: business.hours.timeZone,
        },
        emergency: business.emergency.display,
        quoteTurnaround: quote.turnaround,
        licensedInsured: business.licensedInsured,
        payment: {
          preferred: pricing.payment.preferred,
          accepted: pricing.payment.accepted,
          cardFee: pricing.payment.cardFee,
          notAccepted: pricing.payment.notAccepted,
        },
        businessReported: claims,
        rating: { value: google.rating, count: google.count, source: 'Google', asOf: google.asOf },
        ...meta('/'),
      };
    },
  },
  {
    name: 'list_services',
    title: 'List services',
    description: 'The six cleaning services Dazzle Divas Cleaning offers, each with a summary, its page URL and how it is priced.',
    inputSchema: noInput,
    outputSchema: obj(
      {
        services: {
          type: 'array',
          items: {
            type: 'object',
            properties: {
              id: str,
              name: str,
              url: str,
              summary: str,
              pricing: { type: 'object', properties: { kind: { type: 'string', enum: ['range', 'rule', 'custom'] } }, required: ['kind'] },
            },
            required: ['id', 'name', 'url', 'summary', 'pricing'],
          },
        },
      },
      ['services'],
    ),
    annotations: READ_ONLY,
    run(input) {
      rejectUnknown(assertObject(input), []);
      return {
        services: services.map((s) => ({
          id: s.id,
          name: s.name,
          url: url(s.path),
          summary: s.summary,
          pricing:
            s.pricing.kind === 'range'
              ? {
                  kind: 'range',
                  currency: pricing.currency,
                  basis: pricing.basis,
                  tiers: pricing.turnover.map((t) => ({ tier: t.label, min: t.min, max: t.max })),
                  custom: pricing.turnoverCustom,
                }
              : { kind: s.pricing.kind, rule: s.pricing.rule },
        })),
        ...meta('/pricing'),
      };
    },
  },
  {
    name: 'get_pricing',
    title: 'Published pricing',
    description:
      'Published prices only. With bedrooms, returns the vacation-rental turnover range for that size (4+ bedrooms are custom-quoted). With a service, returns how that service is priced. Never computes a price that is not published.',
    inputSchema: {
      type: 'object',
      properties: {
        service: { type: 'string', enum: SERVICE_IDS, description: 'A service id from list_services.' },
        bedrooms: { type: 'integer', minimum: 0, maximum: BEDROOMS_MAX, description: 'Number of bedrooms; 0 for a studio.' },
      },
      additionalProperties: false,
    },
    outputSchema: obj(
      {
        service: str,
        turnover: { type: 'object' },
        rule: str,
        tiers: { type: 'array', items: { type: 'object' } },
        notes: strArr,
      },
      ['notes'],
    ),
    annotations: READ_ONLY,
    run(input) {
      const args = assertObject(input);
      rejectUnknown(args, ['service', 'bedrooms']);
      const { service, bedrooms } = args;
      if (service !== undefined && !SERVICE_IDS.includes(service)) {
        throw new ToolInputError(`service must be one of: ${SERVICE_IDS.join(', ')}.`);
      }
      if (bedrooms !== undefined && !(Number.isInteger(bedrooms) && bedrooms >= 0 && bedrooms <= BEDROOMS_MAX)) {
        throw new ToolInputError(`bedrooms must be a whole number from 0 to ${BEDROOMS_MAX}.`);
      }
      const out = {};
      const svc = services.find((s) => s.id === service);
      if (svc) out.service = svc.id;
      if (!svc || svc.pricing.kind === 'range' || svc.id === 'property-management') {
        if (bedrooms !== undefined) out.turnover = turnoverAnswer(bedrooms);
        else
          out.tiers = pricing.turnover.map((t) => ({ tier: t.label, min: t.min, max: t.max, currency: pricing.currency }));
      }
      if (svc && svc.pricing.kind !== 'range') out.rule = svc.pricing.rule;
      if (svc?.id === 'property-management') {
        out.tiers = pricing.propertyManagement.map((t) => ({ ...t }));
      }
      if (svc?.id === 'deep-cleaning') {
        out.rule = `Priced at ${pricing.deepClean.rule}, with a $${pricing.deepClean.minimum} minimum.`;
      }
      out.notes = pricingNotes;
      return { ...out, ...meta(svc ? svc.path : '/pricing') };
    },
  },
  {
    name: 'check_service_area',
    title: 'Check service area',
    description:
      'Checks a city, town or neighborhood name against the Volusia County, Florida communities that have their own page. The business serves all of Volusia County; names not on the list get the area policy instead of a yes or no.',
    inputSchema: {
      type: 'object',
      properties: { city: { type: 'string', minLength: 1, maxLength: 80, description: 'A city, town or neighborhood name.' } },
      required: ['city'],
      additionalProperties: false,
    },
    outputSchema: obj(
      { listed: { type: 'boolean' }, served: { type: 'boolean' }, community: str, matchedOn: str, url: str, note: str },
      ['listed'],
    ),
    annotations: READ_ONLY,
    run(input) {
      const args = assertObject(input);
      rejectUnknown(args, ['city']);
      const { city } = args;
      if (typeof city !== 'string' || !city.trim() || city.length > 80) {
        throw new ToolInputError('city must be a non-empty string of at most 80 characters.');
      }
      const q = ` ${normalizePlace(city)} `;
      const byName = areas
        .filter((a) => q.includes(` ${normalizePlace(a.name)} `))
        .sort((a, b) => b.name.length - a.name.length)[0];
      if (byName) {
        return { listed: true, served: true, community: byName.name, matchedOn: 'community', url: url(byName.path), ...meta(byName.path) };
      }
      const byNeighborhood = areas.find((a) => a.neighborhoods.some((n) => q.includes(` ${normalizePlace(n)} `)));
      if (byNeighborhood) {
        return {
          listed: true,
          served: true,
          community: byNeighborhood.name,
          matchedOn: 'neighborhood',
          url: url(byNeighborhood.path),
          ...meta(byNeighborhood.path),
        };
      }
      if (q.includes(' volusia ')) {
        return { listed: true, served: true, community: 'Volusia County', matchedOn: 'county', note: areaPolicy, ...meta('/') };
      }
      return {
        listed: false,
        note: `${areaPolicy} Confirm by phone (${business.phone.display}, voice only) or email (${business.email}).`,
        ...meta('/'),
      };
    },
  },
  {
    name: 'get_availability_policy',
    title: 'Availability and booking policy',
    description:
      'Hours, emergency dispatch, cancellation and race-week policy. There is no real-time availability: a date is only confirmed after a quote request or a call.',
    inputSchema: noInput,
    outputSchema: obj(
      {
        realTimeAvailability: { type: 'boolean' },
        hours: { type: 'object' },
        emergency: { type: 'object' },
        cancellation: { type: 'object' },
        raceWeek: { type: 'object' },
        quoteTurnaround: str,
        isBooking: { type: 'boolean' },
        howToConfirm: str,
      },
      ['realTimeAvailability', 'howToConfirm'],
    ),
    annotations: READ_ONLY,
    run(input) {
      rejectUnknown(assertObject(input), []);
      return {
        realTimeAvailability: quote.realTimeAvailability,
        hours: {
          days: business.hours.days,
          opens: business.hours.opens,
          closes: business.hours.closes,
          timeZone: business.hours.timeZone,
          note: business.hours.display,
        },
        emergency: {
          phone24x7: business.emergency.phone24x7,
          phone: business.phone.display,
          dispatchGoal: business.emergency.dispatchGoal,
          sameDaySurcharge: pricing.sameDaySurcharge,
          fee: pricing.emergencyFee,
        },
        cancellation: { fee: pricing.cancellation.fee, noticeRequested: pricing.cancellation.notice },
        raceWeek: { events: raceWeek.events, policy: raceWeek.policy },
        quoteTurnaround: quote.turnaround,
        isBooking: quote.isBooking,
        howToConfirm: `Request a quote on the website (${quote.formUrl}) or call ${business.phone.display} (voice only).`,
        ...meta('/faq'),
      };
    },
  },
  {
    name: 'search_faq',
    title: 'Search the FAQ',
    description: "Keyword search over the business's published FAQ. Returns up to five questions with their answers and page URL.",
    inputSchema: {
      type: 'object',
      properties: { query: { type: 'string', minLength: 1, maxLength: 200 } },
      required: ['query'],
      additionalProperties: false,
    },
    outputSchema: obj(
      {
        results: {
          type: 'array',
          items: { type: 'object', properties: { question: str, answer: str, url: str }, required: ['question', 'answer', 'url'] },
        },
      },
      ['results'],
    ),
    annotations: READ_ONLY,
    run(input) {
      const args = assertObject(input);
      rejectUnknown(args, ['query']);
      const { query } = args;
      if (typeof query !== 'string' || !query.trim() || query.length > 200) {
        throw new ToolInputError('query must be a non-empty string of at most 200 characters.');
      }
      const words = tokens(query);
      const scored = faq
        .map((item, index) => {
          const q = ` ${normalizePlace(item.question)} `;
          const a = ` ${normalizePlace(item.answer)} `;
          let score = 0;
          for (const w of words) {
            if (q.includes(w)) score += 3;
            if (a.includes(w)) score += 1;
          }
          return { item, index, score };
        })
        .filter((r) => r.score > 0)
        .sort((x, y) => y.score - x.score || x.index - y.index)
        .slice(0, 5);
      return {
        results: scored.map(({ item }) => ({ question: item.question, answer: item.answer, url: url('/faq') })),
        ...meta('/faq'),
      };
    },
  },
  {
    name: 'prepare_quote_request',
    title: 'Prepare a quote request link',
    description:
      "Builds a link to the website's free quote form with the service, bedroom count, city and preferred date filled in. Sends nothing: the person opens the link, adds their own name and email, reviews the details and presses 'Get My Free Quote'. A verification step may appear. A quote request is not a booking.",
    inputSchema: {
      type: 'object',
      properties: {
        service: { type: 'string', enum: quote.serviceTypes, description: 'vacationTurnover for Airbnb/VRBO turnovers; residential for home cleaning.' },
        bedrooms: { type: 'integer', minimum: 0, maximum: BEDROOMS_MAX },
        city: { type: 'string', enum: CITY_VALUES, description: 'A community slug, or "other".' },
        preferredDate: { type: 'string', pattern: '^\\d{4}-\\d{2}-\\d{2}$', description: 'YYYY-MM-DD' },
      },
      required: ['service'],
      additionalProperties: false,
    },
    outputSchema: obj(
      {
        submitted: { type: 'boolean', const: false },
        nextStep: str,
        url: str,
        draftMessage: str,
        quoteTurnaround: str,
        isBooking: { type: 'boolean', const: false },
        publishedPrice: { type: ['object', 'null'] },
      },
      ['submitted', 'nextStep', 'url', 'isBooking'],
    ),
    annotations: READ_ONLY,
    run(input) {
      const args = assertObject(input);
      rejectUnknown(args, ['service', 'bedrooms', 'city', 'preferredDate']);
      if (args.service === undefined) throw new ToolInputError('service is required.');
      if (args.bedrooms !== undefined && typeof args.bedrooms !== 'number') {
        throw new ToolInputError(`bedrooms must be a whole number from 0 to ${BEDROOMS_MAX}.`);
      }
      const { value, errors } = validatePrefill({
        service: args.service,
        bedrooms: args.bedrooms,
        city: args.city,
        date: args.preferredDate,
      });
      const fields = Object.entries(errors);
      if (fields.length) {
        const rename = (k) => (k === 'date' ? 'preferredDate' : k);
        throw new ToolInputError(fields.map(([k, v]) => `${rename(k)}: ${v}`).join(' '));
      }
      let publishedPrice = null;
      if (value.service === 'vacationTurnover' && value.bedrooms !== undefined) {
        const t = turnoverAnswer(value.bedrooms);
        publishedPrice = t.custom
          ? { custom: true, reason: t.reason }
          : { min: t.min, max: t.max, currency: t.currency, basis: 'per job' };
      } else if (value.service === 'residential') {
        publishedPrice = { custom: true, reason: `Residential cleaning is custom-quoted ${pricing.customQuoteTurnaround}.` };
      }
      return {
        submitted: false,
        nextStep: `Nothing has been sent. Ask the person to open the link, check the pre-selected details, add their own name and email, and press 'Get My Free Quote'. They can also call ${business.phone.display} (voice only, no texts) or email ${business.email}.`,
        url: prefillUrl(value),
        draftMessage: prefillMessage(value),
        quoteTurnaround: quote.turnaround,
        isBooking: false,
        publishedPrice,
        ...meta('/'),
      };
    },
  },
];

export function getTool(name) {
  return tools.find((t) => t.name === name) || null;
}
