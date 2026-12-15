// app/lib/quote-fill-tool.mjs
//
// The WebMCP tool that fills in the quote form (components/ContactForm.js)
// for the person an agent is helping. Loaded only in browsers with WebMCP.
//
// Imperative rather than the declarative <form toolname> attributes: the
// declarative schema would expose every <select> option, and agents must
// never be offered "commercial" or "joinTeam". It never submits (the
// equivalent of leaving out toolautosubmit): the person reviews the form and
// presses "Get My Free Quote", and every /api/quote protection applies.

import { quote } from './business-facts-core.mjs';

export function createQuoteFillTool({ fields, validate, apply }) {
  return {
    name: 'request_cleaning_quote',
    title: 'Fill in the quote request form',
    description:
      "Fills in Dazzle Divas Cleaning's free quote request form on this page for the person you are helping. It does not send anything: the person must review the details and press 'Get My Free Quote'. A verification step may appear. Sending creates a quote request, not a booking; the business replies within 24 hours.",
    inputSchema: {
      type: 'object',
      properties: {
        name: { type: 'string', minLength: 1, maxLength: 100, description: "The requesting person's full name, as they gave it to you" },
        email: { type: 'string', maxLength: 254, description: 'Their email address for the reply' },
        phone: { type: 'string', maxLength: 40, description: 'Optional phone number. The business phone is voice-only.' },
        serviceType: { type: 'string', enum: quote.serviceTypes, description: 'vacationTurnover for Airbnb/VRBO turnovers; residential for home cleaning' },
        message: { type: 'string', minLength: 10, maxLength: 1000, description: 'Property type, bedrooms and bathrooms, city, preferred date or turnover schedule. At least 10 characters.' },
      },
      required: ['name', 'email', 'serviceType', 'message'],
      additionalProperties: false,
    },
    outputSchema: {
      type: 'object',
      properties: {
        status: { type: 'string', enum: ['filled', 'needs_changes'] },
        submitted: { type: 'boolean', const: false },
        errors: { type: 'object' },
        nextStep: { type: 'string' },
        quoteTurnaround: { type: 'string' },
        isBooking: { type: 'boolean', const: false },
      },
      required: ['status', 'submitted', 'nextStep', 'isBooking'],
    },
    annotations: { readOnlyHint: false, consequentialHint: false, untrustedContentHint: false },
    run(input) {
      const args = input && typeof input === 'object' ? input : {};
      const values = {};
      for (const key of fields) {
        if (typeof args[key] === 'string') values[key] = args[key];
      }
      const errors = validate(values);
      if (values.serviceType !== undefined && !quote.serviceTypes.includes(values.serviceType)) {
        errors.serviceType = `Choose one of: ${quote.serviceTypes.join(', ')}.`;
        delete values.serviceType;
      }
      apply(values, errors);
      const ok = Object.keys(errors).length === 0;
      return {
        status: ok ? 'filled' : 'needs_changes',
        submitted: false,
        ...(ok ? {} : { errors }),
        nextStep: ok
          ? "Nothing has been sent. Ask the person to review the form and press 'Get My Free Quote'."
          : 'Nothing has been sent. Some fields need changes; the form shows what to fix.',
        quoteTurnaround: quote.turnaround,
        isBooking: false,
      };
    },
  };
}
