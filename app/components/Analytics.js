// app/components/Analytics.js
'use client';

import { useEffect } from 'react';
import Script from 'next/script';
// Use the /next entrypoints, not /react — they hook into next/navigation so
// client-side route changes are reported as pageviews. This is what the
// Vercel dashboard's setup instructions point at.
import { Analytics as VercelAnalytics } from '@vercel/analytics/next';
import { SpeedInsights } from '@vercel/speed-insights/next';
import { track, EVENTS } from '../lib/analytics';

const GA_ID = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID;

// True for links that lead to Google reviews: the same-origin /review and
// /reviews short links (app/review/route.js, app/reviews/route.js), with or
// without a trailing slash or query string, and any raw g.page link. The
// g.page test is on the parsed hostname, so an href that merely contains the
// substring (e.g. "/catalog.pages") does not match.
function isReviewHref(href) {
  try {
    const url = new URL(href, window.location.origin);
    if (url.hostname === 'g.page') return true;
    return url.origin === window.location.origin && /^\/reviews?\/?$/.test(url.pathname);
  } catch {
    return false;
  }
}

function trackLink(href, location) {
  let event;
  if (href.startsWith('tel:')) event = EVENTS.CALL_CLICK;
  else if (href.startsWith('mailto:')) event = EVENTS.EMAIL_CLICK;
  else if (isReviewHref(href)) event = EVENTS.REVIEW_CLICK;
  else return;

  track(event, { destination: href, location });
}

/**
 * Site-wide measurement.
 *
 * - Vercel Analytics + Speed Insights need no configuration; they activate
 *   automatically once the project is deployed on Vercel.
 * - GA4 only loads if NEXT_PUBLIC_GA_MEASUREMENT_ID is set, so nothing breaks
 *   locally or in preview.
 * - Phone, email, and review-link clicks are tracked with a single delegated
 *   listener rather than wiring a handler into every link across the site.
 *   Do not add per-link onClick tracking; it would double-count.
 */
export default function Analytics() {
  useEffect(() => {
    if (window.captureAnalyticsLink) {
      document.removeEventListener('click', window.captureAnalyticsLink, true);
      for (const [href, path] of window.pendingAnalyticsLinks) trackLink(href, path);
      delete window.captureAnalyticsLink;
      delete window.pendingAnalyticsLinks;
    }

    const onClick = (e) => {
      const link = e.target.closest?.('a[href]');
      if (link) trackLink(link.getAttribute('href'), window.location.pathname);
    };

    document.addEventListener('click', onClick, { capture: true });
    return () => document.removeEventListener('click', onClick, { capture: true });
  }, []);

  return (
    <>
      <VercelAnalytics />
      <SpeedInsights />

      {GA_ID && (
        <Script
          src={`https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(GA_ID)}`}
          strategy="lazyOnload"
        />
      )}
    </>
  );
}
