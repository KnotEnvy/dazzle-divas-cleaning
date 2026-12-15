// app/lib/quote-prefill.mjs
//
// The quote "handoff" link. An agent (prepare_quote_request) builds a link to
// the website form with a few enumerated, non-personal details; the form reads
// them on load, preselects the service and seeds an editable message. The
// person then adds their own name and email and presses submit, so every
// protection on /api/quote still applies.
//
// Only these keys are ever read: service, bedrooms, city, date. Never a name,
// email, phone number or free text.

import { SITE_URL, areaIndex as areas, quote } from './business-facts-core.mjs';

export const PREFILL_KEYS = ['service', 'bedrooms', 'city', 'date'];
// Removed from the address bar after the form loads: the prefill keys, plus
// the form's own field names, which are never read from a URL and should not
// sit in browser history. Other parameters (utm_* and the like) are kept.
export const STRIP_KEYS = [...PREFILL_KEYS, 'name', 'email', 'phone', 'message', 'company', 'serviceType'];
export const BEDROOMS_MAX = 10;

const DATE_RE = /^\d{4}-\d{2}-\d{2}$/;

/** A real calendar date in YYYY-MM-DD form, not in the past. */
export function isValidDate(value, now = new Date()) {
  if (typeof value !== 'string' || !DATE_RE.test(value)) return false;
  const [y, m, d] = value.split('-').map(Number);
  const date = new Date(Date.UTC(y, m - 1, d));
  if (date.getUTCFullYear() !== y || date.getUTCMonth() !== m - 1 || date.getUTCDate() !== d) return false;
  // Allow "today" in any US time zone: compare against yesterday in UTC.
  const yesterday = Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate() - 1);
  const limit = Date.UTC(now.getUTCFullYear() + 2, now.getUTCMonth(), now.getUTCDate());
  return date.getTime() >= yesterday && date.getTime() <= limit;
}

export const CITY_VALUES = [...areas.map((a) => a.slug), 'other'];

/**
 * Validate prefill values. Returns { value, errors }: `value` holds only the
 * fields that passed; `errors` maps a field to a reason.
 */
export function validatePrefill(input = {}, now = new Date()) {
  const value = {};
  const errors = {};
  const { service, bedrooms, city, date } = input;
  if (service !== undefined) {
    if (quote.serviceTypes.includes(service)) value.service = service;
    else errors.service = `Must be one of: ${quote.serviceTypes.join(', ')}.`;
  }
  if (bedrooms !== undefined) {
    const n = typeof bedrooms === 'string' && /^\d{1,2}$/.test(bedrooms) ? Number(bedrooms) : bedrooms;
    if (Number.isInteger(n) && n >= 0 && n <= BEDROOMS_MAX) value.bedrooms = n;
    else errors.bedrooms = `Must be a whole number from 0 to ${BEDROOMS_MAX}.`;
  }
  if (city !== undefined) {
    if (CITY_VALUES.includes(city)) value.city = city;
    else errors.city = `Must be one of: ${CITY_VALUES.join(', ')}.`;
  }
  if (date !== undefined) {
    if (isValidDate(date, now)) value.date = date;
    else errors.date = 'Must be a real date in YYYY-MM-DD form, from today up to two years ahead.';
  }
  return { value, errors };
}

/** Read the allow-listed keys from a query string. Hostile values are dropped. */
export function parsePrefill(search, now = new Date()) {
  let params;
  try {
    params = new URLSearchParams(search);
  } catch {
    return {};
  }
  const raw = {};
  for (const key of PREFILL_KEYS) {
    const v = params.get(key);
    if (v !== null && v.length <= 20) raw[key] = v;
  }
  return validatePrefill(raw, now).value;
}

/** The editable message the form starts with, e.g. "2-bedroom vacation rental turnover in Ormond Beach, around 2027-01-09." */
export function prefillMessage({ service, bedrooms, city, date }) {
  const label = quote.serviceTypeLabels[service] || 'cleaning';
  const size = bedrooms === undefined ? '' : bedrooms === 0 ? 'Studio ' : `${bedrooms}-bedroom `;
  let text = `${size}${label}`;
  if (city && city !== 'other') text += ` in ${areas.find((a) => a.slug === city).name}`;
  else if (city === 'other') text += ' in Volusia County';
  if (date) text += `, around ${date}`;
  text += '.';
  return text.charAt(0).toUpperCase() + text.slice(1);
}

/** The handoff URL for validated prefill values. */
export function prefillUrl(value) {
  const params = new URLSearchParams();
  for (const key of PREFILL_KEYS) if (value[key] !== undefined) params.set(key, String(value[key]));
  const qs = params.toString();
  return `${SITE_URL}/${qs ? `?${qs}` : ''}#contact`;
}
