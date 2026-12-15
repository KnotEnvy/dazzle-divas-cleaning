// app/components/ContactForm.js
// email sending and receiving in contact us


'use client';

import { Fragment, useState, useEffect, useRef } from 'react';
import Script from 'next/script';

import { Loader2, AlertCircle } from 'lucide-react';
import { track, EVENTS } from '../lib/analytics';
import { STRIP_KEYS, parsePrefill, prefillMessage } from '../lib/quote-prefill.mjs';
import { webMcpAvailable } from '../lib/webmcp-adapter.mjs';
import { scrollBehavior } from '../hooks/useSmoothScroll';

const FIELDS = ['name', 'email', 'phone', 'serviceType', 'message'];
const PHONE = '(386) 301-5775';

// Validation rules
const VALIDATION_RULES = {
  name: {
    required: true,
    minLength: 1,
    maxLength: 100,

    message: {
      required: "Name is required",
      minLength: "Please enter your name",
      maxLength: "Name cannot exceed 100 characters"
    }
  },
  email: {
    required: true,
    pattern: /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/,
    message: {
      required: "Email is required",
      pattern: "Please enter a valid email address"
    }
  },
  phone: {
    pattern: /^[\d\s+().xX#-]*$/,
    message: {
      pattern: "Please enter a valid phone number"
    }
  },
  message: {
    required: true,
    minLength: 10,
    maxLength: 1000,
    message: {
      required: "Message is required",
      minLength: "Message must be at least 10 characters",
      maxLength: "Message cannot exceed 1000 characters"
    }
  }
};

// Validate one field. Pure, so the WebMCP fill tool can share it.
function validateValue(name, value) {
  const rules = VALIDATION_RULES[name];
  if (!rules) return null;

  if (rules.required && !value.trim()) {
    return rules.message.required;
  }

  if (rules.minLength && value.trim().length < rules.minLength) {
    return rules.message.minLength;
  }

  if (rules.maxLength && value.length > rules.maxLength) {
    return rules.message.maxLength;
  }

  if (rules.pattern && value.trim() && !rules.pattern.test(value)) {
    return rules.message.pattern;
  }

  return null;
}

export default function ContactForm() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: '',
    serviceType: 'vacationTurnover'
  });

  // Honeypot. Hidden from people, irresistible to bots. It has no `name`, so
  // FormData, WebMCP and DOM-reading agents do not see it as a field; its
  // value is read through the ref and still sent as `company`.
  const [company, setCompany] = useState('');
  const companyRef = useRef(null);
  const formRef = useRef(null);
  const submitRef = useRef(null);
  const resultRef = useRef(null);
  const answered = useRef(false); // a submit has just been answered and needs showing
  
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState({
    submitting: false,
    submitted: false,
    reference: null,
    error: null
  });
  
  const widget = useRef(null);
  const widgetId = useRef(null);
  const [challengeReady, setChallengeReady] = useState(false);
  const [turnstileToken, setTurnstileToken] = useState('');
  const siteKey = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY;
  useEffect(() => {
    if (!siteKey || !challengeReady || !window.turnstile || !widget.current) return;
    widgetId.current = window.turnstile.render(widget.current, {
      sitekey: siteKey, action: 'quote', size: 'compact', callback: setTurnstileToken,
      'expired-callback': () => setTurnstileToken(''),
      'error-callback': () => { setTurnstileToken(''); return true; },
    });
    return () => { if (widgetId.current != null) window.turnstile?.remove(widgetId.current); };
  }, [siteKey, challengeReady]);

  // Handoff link from an agent (prepare_quote_request): only the allow-listed,
  // non-personal keys are read. They, and any personal keys someone put in
  // the link, are then removed from the address bar.
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    if (!STRIP_KEYS.some((key) => params.has(key))) return;
    const prefill = parsePrefill(window.location.search);
    if (Object.keys(prefill).length > 0) {
      // The address bar is an external source read once on mount; reading it
      // during render would break the static HTML and hydration.
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setFormData((prev) => ({
        ...prev,
        ...(prefill.service ? { serviceType: prefill.service } : {}),
        message: prev.message || prefillMessage(prefill),
      }));
    }
    const url = new URL(window.location.href);
    STRIP_KEYS.forEach((key) => url.searchParams.delete(key));
    window.history.replaceState(window.history.state, '', `${url.pathname}${url.search}${url.hash}`);
  }, []);


  // Show the visitor how their submit went: the first field to fix, or else the
  // message, which can sit below the bottom of the screen. Focus goes with it.
  useEffect(() => {
    if (!answered.current || status.submitting) return;
    answered.current = false;
    const field = formRef.current.querySelector('[aria-invalid="true"]');
    const target = field || resultRef.current;
    if (!target) return;
    target.focus({ preventScroll: true });
    target.scrollIntoView({ block: field ? 'center' : 'nearest', behavior: scrollBehavior() });
  }, [errors, status]);

  // The browser's own "fill out this field" check leaves a field that is on
  // screen but behind the fixed header where it is, so bring it out first.
  const handleInvalid = (e) => {
    if (e.target === formRef.current.querySelector(':invalid')) {
      e.target.scrollIntoView({ block: 'center', behavior: 'instant' });
    }
  };

  const validateField = validateValue;

  const handleChange = (e) => {
    const { name, value } = e.target;
    const processedValue = value;

    setFormData(prev => ({
      ...prev,
      [name]: processedValue
    }));

    // Clear error when user starts typing
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: null
      }));
    }
  };

  const handleBlur = (e) => {
    const { name, value } = e.target;
    const error = validateField(name, value);
    if (error) {
      setErrors(prev => ({
        ...prev,
        [name]: error
      }));
    }
  };

  // WebMCP: lets a browser agent fill in this form for the person. It never
  // submits; the person reviews and presses the button. Loaded only in
  // browsers that have WebMCP (see app/lib/quote-fill-tool.mjs).
  useEffect(() => {
    if (!webMcpAvailable()) return undefined;
    const controller = new AbortController();
    Promise.all([import('../lib/webmcp-adapter.mjs'), import('../lib/quote-fill-tool.mjs')])
      .then(([{ registerTools }, { createQuoteFillTool }]) => {
        if (controller.signal.aborted) return;
        const tool = createQuoteFillTool({
          fields: FIELDS,
          validate: (values) => {
            const found = {};
            Object.keys(VALIDATION_RULES).forEach((field) => {
              const error = validateValue(field, values[field] ?? '');
              if (error) found[field] = error;
            });
            return found;
          },
          apply: (values, found) => {
            setFormData((prev) => ({ ...prev, ...values }));
            setErrors(found);
            setStatus((prev) => ({ ...prev, submitted: false, error: null }));
            formRef.current?.scrollIntoView({ block: 'center' });
            submitRef.current?.focus({ preventScroll: true });
          },
        });
        registerTools([tool], controller.signal);
      })
      .catch(() => {});
    return () => controller.abort();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (status.submitting) return;
    answered.current = true;

    // Read what is in the form right now, over React state, so a fill that
    // set .value without input events (some agents do) is still sent.
    const values = { ...formData };
    const current = new FormData(e.currentTarget);
    for (const key of FIELDS) {
      const value = current.get(key);
      if (typeof value === 'string') values[key] = value;
    }
    const honeypot = companyRef.current ? companyRef.current.value : company;
    if (FIELDS.some((key) => values[key] !== formData[key])) setFormData(values);

    // Validate all fields
    const newErrors = {};
    Object.keys(VALIDATION_RULES).forEach(field => {
      if (field in values) {
        const error = validateField(field, values[field]);
        if (error) newErrors[field] = error;
      }
    });

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    if (siteKey && !turnstileToken) {
      setStatus({ submitting: false, submitted: false, reference: null, error: 'Please complete the verification, or call (386) 301-5775.' });
      return;
    }

    setStatus({ submitting: true, submitted: false, reference: null, error: null });

    // The server validates and dispatches; only confirmed acceptance clears the form.
    let reference = null;
    try {
      const res = await fetch('/api/quote', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...values,
          company: honeypot,
          turnstileToken,
          source: typeof window !== 'undefined' ? window.location.pathname : 'website',
        }),
      });

      const result = await res.json().catch(() => ({}));
      setTurnstileToken('');
      if (widgetId.current != null) window.turnstile?.reset(widgetId.current);

      if (!res.ok || result.ok !== true || result.delivered !== true) {
        if (result.errors) setErrors(result.errors);
        setStatus({
          submitting: false,
          submitted: false,
          reference: null,
          // A gateway failure (502, 504) has no JSON: no field is at fault.
          error: result.error || (result.errors
            ? 'Please check the highlighted fields and try again.'
            : `Something went wrong on our side. Please try again, or call ${PHONE}.`),
        });
        track(EVENTS.QUOTE_SUBMIT_FAILED, { stage: 'capture', status: res.status });
        return;
      }
      if (typeof result.id === 'string') reference = result.id;
    } catch (error) {
      setTurnstileToken('');
      if (widgetId.current != null) window.turnstile?.reset(widgetId.current);
      setStatus({
        submitting: false,
        submitted: false,
        reference: null,
        error:
          "We couldn't reach our server. Please try again, or call (386) 301-5775.",
      });
      track(EVENTS.QUOTE_SUBMIT_FAILED, { stage: 'capture', status: 'network' });
      return;
    }

    track(EVENTS.QUOTE_SUBMIT, { service_type: values.serviceType });

    setStatus({ submitting: false, submitted: true, reference, error: null });
    // The mascot takes a victory loop (butterfly/ButterflyCompanion.js).
    window.dispatchEvent(new Event('dazzle:celebrate'));

    setFormData({
      name: '',
      email: '',
      phone: '',
      message: '',
      serviceType: 'vacationTurnover'
    });
    setCompany('');
    if (companyRef.current) companyRef.current.value = '';
    setErrors({});
  };

  return (
    // data-quote-card: MobileActions hides its bar while this card is on screen
    // and moves focus to the heading if the bar had it.
    <div data-quote-card className="min-w-0 rounded-3xl bg-white p-5 text-slate-900 sm:p-9">
      <h3 tabIndex={-1} className="mb-6 text-2xl font-bold tracking-tight focus:outline-none">Get Free Quote</h3>
      <form ref={formRef} onSubmit={handleSubmit} onInvalidCapture={handleInvalid} className="space-y-4">
        {/* Honeypot — visually hidden and skipped by assistive tech and
            autofill. Bots fill it; the server drops anything that has it. */}
        <div className="absolute left-[-9999px] top-auto h-px w-px overflow-hidden" aria-hidden="true">
          <label htmlFor="company">Company (leave this field empty)</label>
          <input
            ref={companyRef}
            type="text"
            id="company"
            value={company}
            onChange={(e) => setCompany(e.target.value)}
            tabIndex={-1}
            autoComplete="off"
            data-agent-ignore=""
          />
        </div>

        <div>
          <label htmlFor="name" className="mb-1.5 block text-sm font-semibold">Name *</label>
          <input
            type="text"
            id="name"
            name="name"
            required
            value={formData.name}
            onChange={handleChange}
            onBlur={handleBlur}
            aria-invalid={errors.name ? true : undefined}
            aria-describedby={errors.name ? 'err-name' : undefined}
            className={`quote-field ${errors.name ? 'border-red-600' : 'border-slate-300'}`}
            disabled={status.submitting}
            placeholder="Jane Smith"
            maxLength="100"
            autoComplete="name"
          />
          {errors.name && (
            <div id="err-name" className="mt-1 text-red-800 text-sm flex items-center">
              <AlertCircle className="w-4 h-4 mr-1" />
              {errors.name}
            </div>
          )}
        </div>

        <div>
          <label htmlFor="email" className="mb-1.5 block text-sm font-semibold">Email *</label>
          <input
            type="email"
            id="email"
            name="email"
            required
            value={formData.email}
            onChange={handleChange}
            onBlur={handleBlur}
            aria-invalid={errors.email ? true : undefined}
            aria-describedby={errors.email ? 'err-email' : undefined}
            className={`quote-field ${errors.email ? 'border-red-600' : 'border-slate-300'}`}
            disabled={status.submitting}
            placeholder="you@example.com"
            autoComplete="email"
            maxLength="254"
          />
          {errors.email && (
            <div id="err-email" className="mt-1 text-red-800 text-sm flex items-center">
              <AlertCircle className="w-4 h-4 mr-1" />
              {errors.email}
            </div>
          )}
        </div>

        <div>
          <label htmlFor="phone" className="mb-1.5 block text-sm font-semibold">Phone Number</label>
          <input
            type="tel"
            id="phone"
            name="phone"
            value={formData.phone}
            onChange={handleChange}
            onBlur={handleBlur}
            aria-invalid={errors.phone ? true : undefined}
            aria-describedby={errors.phone ? 'err-phone' : undefined}
            className={`quote-field ${errors.phone ? 'border-red-600' : 'border-slate-300'}`}
            disabled={status.submitting}
            placeholder="(386) 555-0123"
            maxLength="40"
            autoComplete="tel"
          />
          {errors.phone && (
            <div id="err-phone" className="mt-1 text-red-800 text-sm flex items-center">
              <AlertCircle className="w-4 h-4 mr-1" />
              {errors.phone}
            </div>
          )}
        </div>

        <div>
          <label htmlFor="serviceType" className="mb-1.5 block text-sm font-semibold">Service Type *</label>
          <select
            id="serviceType"
            name="serviceType"
            required
            value={formData.serviceType}
            onChange={handleChange}
            className="quote-field border-slate-300"
            disabled={status.submitting}
          >
            <option value="vacationTurnover">Vacation rental turnover</option>
            <option value="residential">Residential Clean</option>
            <option value="commercial">Commercial Clean</option>
            <option value="joinTeam">Join the Team</option>
          </select>
        </div>

        <div>
          <label htmlFor="message" className="mb-1.5 block text-sm font-semibold">Message *</label>
          <textarea
            id="message"
            name="message"
            required
            value={formData.message}
            onChange={handleChange}
            onBlur={handleBlur}
            rows="4"
            aria-invalid={errors.message ? true : undefined}
            aria-describedby={errors.message ? 'err-message' : undefined}
            className={`quote-field ${errors.message ? 'border-red-600' : 'border-slate-300'}`}
            disabled={status.submitting}
            placeholder="3BR condo in Ormond Beach, Saturday turnover…"
            maxLength="1000"
          />
          <div className="mt-1 text-right text-xs text-slate-600">
            {formData.message.length}/1000 characters
          </div>
          {errors.message && (
            <div id="err-message" className="mt-1 text-red-800 text-sm flex items-center">
              <AlertCircle className="w-4 h-4 mr-1" />
              {errors.message}
            </div>
          )}
        </div>

        {siteKey && <>
          <Script src="https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit" onReady={() => setChallengeReady(true)} onError={() => setStatus(prev => ({ ...prev, error: 'Verification could not load. Please retry or call (386) 301-5775.' }))} />
          <div ref={widget} />
        </>}
        <button
          ref={submitRef}
          type="submit"
          disabled={status.submitting}
          className="quote-link w-full disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {status.submitting ? (
            <>
              <Loader2 className="animate-spin mr-2" size={20} />
              Sending...
            </>
          ) : (
            'Get My Free Quote'
          )}
        </button>

        {/* Persistent live regions: present before their text arrives so it
            is announced. Messages appear without animation. */}
        <div role="status" aria-live="polite">
          {status.submitted && (
            <div ref={resultRef} tabIndex={-1} className="mt-4 scroll-my-24 p-4 rounded-md border focus:outline-none border-green-400/30 bg-green-500/10 text-green-800">
              <p className="font-semibold">Request received.</p>
              <p className="mt-1">
                {status.reference && <>Reference: {status.reference}. </>}
                Our system accepted your request. We reply within 24 hours by email or phone.
              </p>
              <p className="mt-1">This is a quote request, not a booking: no time is reserved until we confirm.</p>
            </div>
          )}
        </div>

        <div role="alert">
          {status.error && (
            <div ref={resultRef} tabIndex={-1} className="mt-4 scroll-my-24 p-4 rounded-md border focus:outline-none border-red-400/30 bg-red-500/10 text-red-800 flex items-center">
              <AlertCircle className="w-5 h-5 mr-2 shrink-0" aria-hidden="true" />
              <p>
                {status.error.split(PHONE).map((part, i) => (
                  <Fragment key={i}>
                    {i > 0 && <a href="tel:+13863015775" className="underline">{PHONE}</a>}
                    {part}
                  </Fragment>
                ))}
              </p>
            </div>
          )}
        </div>

        <p className="text-sm text-slate-700 mt-4 text-center">You can also call <a href="tel:+13863015775" className="underline">(386) 301-5775</a>.</p>
        <p className="text-xs text-slate-600 mt-4 text-center">Will respond within 24 hours</p>
      </form>
    </div>
  );
}
