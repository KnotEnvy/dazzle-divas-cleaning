// app/layout.js

import { Fraunces, Inter } from "next/font/google";
import Analytics from "./components/Analytics";
import DisplayType from "./components/home/DisplayType";
import ButterflyCompanion from "./components/butterfly/ButterflyCompanion";
import ButterflyDefs from "./components/butterfly/ButterflyDefs";
import WebMcpTools from "./components/agent/WebMcpTools";
import { business } from "./lib/business-facts.mjs";
import { siteGraph } from "./lib/structured-data.mjs";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  // Let the hero LCP image win the first bytes on slow connections;
  // Next.js metric-adjusted Inter Fallback keeps CLS at 0 during swap.
  preload: false,
  display: "swap",
});
const display = Fraunces({
  subsets: ["latin"],
  // Let the hero photo start before the display faces, and load only weight 400
  // (all display headings/quotes use font-normal) instead of the 264 KB 3-axis variable font.
  preload: false,
  weight: "400",
  style: ["normal", "italic"],
  variable: "--font-display",
  display: "swap",
});

const GA_ID = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID;
const SITE_URL = business.url;
const BUSINESS_NAME = business.name;
const BUSINESS_LEGAL_NAME = business.legalName;
const BUSINESS_PHONE_DISPLAY = business.phone.display;
const BUSINESS_EMAIL = business.email;

// The JSON-LD (LocalBusiness plus WebSite) is one linked graph built from
// app/lib/business-facts.mjs. It carries no rating or review markup.
const structuredData = siteGraph();

export const viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ec4899" },
    { media: "(prefers-color-scheme: dark)", color: "#1f2937" },
  ],
};

export const metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default:
      "Airbnb & Vacation Rental Cleaning, Volusia FL | Dazzle Divas Cleaning",
    template: "%s | Dazzle Divas Cleaning",
  },
  description:
    "Airbnb, VRBO and vacation rental turnovers plus house cleaning across Volusia County since 2018. Licensed, insured, photo-verified. Quotes within 24 hours.",
  applicationName: BUSINESS_NAME,
  generator: "Next.js",
  referrer: "origin-when-cross-origin",
  keywords: [
    "cleaning service Volusia County",
    "vacation rental cleaning Daytona Beach",
    "Airbnb cleaning Volusia County",
    "house cleaning Ormond Beach",
    "maid service New Smyrna Beach",
    "deep cleaning Port Orange",
    "turnover cleaning Ponce Inlet",
    "residential cleaning Daytona Shores",
    "eco-friendly cleaning Florida",
    "property management cleaning",
    "short-term rental cleaning",
    "VRBO cleaning service",
    "licensed insured cleaners",
    "housekeeping Volusia County",
    "professional cleaners Florida",
  ],
  authors: [{ name: BUSINESS_LEGAL_NAME, url: SITE_URL }],
  creator: BUSINESS_LEGAL_NAME,
  publisher: BUSINESS_LEGAL_NAME,
  category: "Cleaning Services",
  classification: "Local Business",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: SITE_URL,
    siteName: BUSINESS_LEGAL_NAME,
    title:
      "Dazzle Divas Cleaning | Vacation Rental & House Cleaning in Volusia County",
    description:
      "Volusia County's premier vacation rental & residential cleaning service. Licensed, insured, and trusted since 2018. Book now: (386) 301-5775.",
  },
  twitter: {
    card: "summary_large_image",
    title:
      "Dazzle Divas Cleaning | Volusia County's Premier Cleaning Service",
    description:
      "Professional vacation rental & residential cleaning in Daytona Beach, Ormond Beach, New Smyrna Beach & all of Volusia County. Licensed & insured since 2018.",
  },
  robots: {
    index: true,
    follow: true,
    nocache: false,
    googleBot: {
      index: true,
      follow: true,
      noimageindex: false,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  // Icons come from the app/ file conventions: favicon.ico, icon.png,
  // apple-icon.png. Do not re-declare them here or they get overridden.
  manifest: "/manifest.webmanifest",
  other: {
    "geo.region": "US-FL",
    "geo.placename": "Volusia County",
    "og:phone_number": BUSINESS_PHONE_DISPLAY,
    "og:email": BUSINESS_EMAIL,
  },
};

export default function RootLayout({ children }) {
  return (
    // The inline script below may add data-motion before React hydrates.
    <html lang="en" data-version={process.env.NEXT_PUBLIC_SITE_VERSION} suppressHydrationWarning>
      <head>
        <link rel="ai-catalog" href="/.well-known/ai-catalog.json" type="application/ai-catalog+json" />
        {/* Motion off by choice, or for automated browsers: agents then get every
            chapter laid out and readable at once. Set dazzle-motion to "on" in
            localStorage to test motion with Playwright. */}
        <script dangerouslySetInnerHTML={{ __html: "(function(){var m=null;try{m=localStorage.getItem('dazzle-motion')}catch(e){}if(m==='off'||(navigator.webdriver&&m!=='on'))document.documentElement.dataset.motion='off'})()" }} />
        {GA_ID && (
          // Queue config before any events, even while React is still downloading.
          // Analytics takes over delegated link tracking after hydration.
          <script
            id="ga4-init"
            data-id={GA_ID}
            dangerouslySetInnerHTML={{ __html: `
              window.dataLayer = window.dataLayer || [];
              window.gtag = function () { window.dataLayer.push(arguments); };
              gtag('js', new Date());
              gtag('config', document.currentScript.dataset.id, {
                send_page_view: true
              });

              window.pendingAnalyticsLinks = [];
              window.captureAnalyticsLink = function (event) {
                var link = event.target.closest?.('a[href]');
                if (link) window.pendingAnalyticsLinks.push([link.getAttribute('href'), location.pathname]);
              };
              document.addEventListener('click', window.captureAnalyticsLink, true);
            ` }}
          />
        )}
      </head>
      <body className={`${inter.className} ${display.variable}`}>
        {/*
          Plain <script> tags, NOT next/script.
          next/script with strategy="beforeInteractive" queues the tag through
          self.__next_s and injects it client-side, so the markup is absent
          from the served HTML. Google executes JS and usually still sees it,
          but AI/LLM crawlers read raw HTML and got nothing at all. Rendering
          them directly from this server component puts the schema in the
          document for every crawler, with no hydration cost.
        */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
        <ButterflyDefs />
        {children}
        <ButterflyCompanion />
        <DisplayType />
        <Analytics />
        <WebMcpTools />
      </body>
    </html>
  );
}
