// app/layout.js

import { Fraunces, Inter } from "next/font/google";
import Analytics from "./components/Analytics";
import DisplayType from "./components/home/DisplayType";
import ButterflyCompanion from "./components/butterfly/ButterflyCompanion";
import ButterflyDefs from "./components/butterfly/ButterflyDefs";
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
const SITE_URL = "https://www.dazzledivascleaning.com";
const BUSINESS_NAME = "Dazzle Divas Cleaning";
const BUSINESS_LEGAL_NAME = "Dazzle Divas Cleaning LLC";
const BUSINESS_PHONE = "+13863015775";
const BUSINESS_PHONE_DISPLAY = "(386) 301-5775";
const BUSINESS_EMAIL = "info@dazzledivascleaning.com";

// Live Google Business Profile (verified 2026-09-26). The Place ID is the
// stable identifier; the /reviews and /review short links redirect to the
// same place (see app/reviews/route.js and app/review/route.js).
const GOOGLE_PLACE_ID = "ChIJI7fTrsScs64RTY0NoDuFenI";
const GOOGLE_MAPS_URL = `https://www.google.com/maps/place/?q=place_id:${GOOGLE_PLACE_ID}`;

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

const structuredData = {
  "@context": "https://schema.org",
  "@type": ["LocalBusiness", "ProfessionalService"],
  "@id": `${SITE_URL}/#business`,
  name: BUSINESS_LEGAL_NAME,
  alternateName: BUSINESS_NAME,
  legalName: BUSINESS_LEGAL_NAME,
  description:
    "Professional vacation rental turnover, Airbnb, and residential cleaning services throughout Volusia County, Florida. Licensed, insured, and trusted by homeowners and short-term rental hosts since 2018.",
  url: SITE_URL,
  logo: `${SITE_URL}/images/Divas_logo-pink.jpg`,
  image: `${SITE_URL}/images/Divas_logo-pink.jpg`,
  telephone: BUSINESS_PHONE,
  email: BUSINESS_EMAIL,
  foundingDate: "2018",
  priceRange: "$$",
  currenciesAccepted: "USD",
  paymentAccepted: "Zelle, Cash, Check, Credit Card, Venmo",
  address: {
    "@type": "PostalAddress",
    addressLocality: "Daytona Beach",
    addressRegion: "FL",
    addressCountry: "US",
  },
  areaServed: [
    {
      "@type": "AdministrativeArea",
      name: "Volusia County",
    },
    { "@type": "City", name: "Daytona Beach" },
    { "@type": "City", name: "Daytona Beach Shores" },
    { "@type": "City", name: "Ormond Beach" },
    { "@type": "City", name: "Ormond-by-the-Sea" },
    { "@type": "City", name: "New Smyrna Beach" },
    { "@type": "City", name: "Port Orange" },
    { "@type": "City", name: "Ponce Inlet" },
  ],
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: [
        "Monday",
        "Tuesday",
        "Wednesday",
        "Thursday",
        "Friday",
        "Saturday",
        "Sunday",
      ],
      opens: "08:00",
      closes: "18:00",
    },
  ],
  hasMap: GOOGLE_MAPS_URL,
  sameAs: [
    "https://facebook.com/dazzledivascleaning",
    "https://instagram.com/dazzledivascleaning",
    GOOGLE_MAPS_URL,
  ],
  contactPoint: [
    {
      "@type": "ContactPoint",
      telephone: BUSINESS_PHONE,
      email: BUSINESS_EMAIL,
      contactType: "customer service",
      areaServed: "US-FL",
      availableLanguage: ["English"],
    },
  ],
  knowsAbout: [
    "Vacation Rental Cleaning",
    "Airbnb Turnover Service",
    "VRBO Cleaning",
    "Residential House Cleaning",
    "Deep Cleaning",
    "Move-In / Move-Out Cleaning",
    "Eco-Friendly Cleaning",
    "Property Management Cleaning",
  ],
  slogan: "Volusia County's premier cleaning service",
  // Mirrors the live Google Business Profile exactly (5.0 from 5 reviews as
  // of 2026-12-12). When the GBP count changes, update these numbers and the
  // review array together so the markup never claims more than Google shows.
  aggregateRating: {
    "@type": "AggregateRating",
    ratingValue: "5.0",
    bestRating: "5",
    worstRating: "1",
    ratingCount: "5",
    reviewCount: "5",
  },
  // The five Google reviews, verbatim (owner approved their use on the site).
  // Dates are approximate: Google shows relative ages ("2 months ago").
  review: [
    {
      "@type": "Review",
      author: { "@type": "Person", name: "KBS" },
      datePublished: "2026-10-05",
      reviewRating: {
        "@type": "Rating",
        ratingValue: "5",
        bestRating: "5",
      },
      reviewBody:
        "We have had great experience with Dazzle Divas. Jay and Vikki are prompt, professional and pay special attention to detail. They go above and beyond and are open to whatever your needs might be. We appreciate their flexibility and thoroughness. We highly recommend them.",
    },
    {
      "@type": "Review",
      author: { "@type": "Person", name: "Delaney W" },
      datePublished: "2026-10-01",
      reviewRating: {
        "@type": "Rating",
        ratingValue: "5",
        bestRating: "5",
      },
      reviewBody:
        "Our experience with Dazzle Divas has been absolutely spectacular. The first time we used them was because our prior house cleaners canceled on us last minute. They stepped in and did a wonderful job and has ever since. We love Dazzle Divas for our condo in New Smyrna and would highly recommend them!",
    },
    {
      "@type": "Review",
      author: { "@type": "Person", name: "Jeff Thompson" },
      datePublished: "2026-09-23",
      reviewRating: {
        "@type": "Rating",
        ratingValue: "5",
        bestRating: "5",
      },
      reviewBody:
        "They do a wonderful job. They focus on detail And really go above and beyond I would recommend them everyone",
    },
    {
      "@type": "Review",
      author: { "@type": "Person", name: "Darnell Hatcher" },
      datePublished: "2026-09-19",
      reviewRating: {
        "@type": "Rating",
        ratingValue: "5",
        bestRating: "5",
      },
      reviewBody:
        "Dazzle Divas is absolutely everything you need and want with a cleaning company. They have addressed biohazard situations beyond normal cleaning to prepping areas for photo shoots. From new construction to ultra luxury they have come through for me as a property manager. I highly recommend them and they are local boots on the ground and you actually talk to the owners! I couldn't recommend a better cleaning company.",
    },
    {
      "@type": "Review",
      author: { "@type": "Person", name: "Sue Ann Eidson" },
      datePublished: "2026-09-19",
      reviewRating: {
        "@type": "Rating",
        ratingValue: "5",
        bestRating: "5",
      },
      reviewBody:
        "I have used the Dazzle Divas Cleaning service over the past three years while renting beach houses in New Smyrna Beach, Florida. I liked the fact that they were very professional and trustworthy. This year, I did not rent a house that used their cleaning services. I received permission from the owner of the house to have the Dazzle Divas clean my three bedroom/three bath beach home over the past month. It is just a habit now and I plan on hiring them to keep up with the rental cleanings in the near future. I also appreciated the extra help that they always gave me—helping me fix drapes/shades, cleaning the grill, and making beds! I am in my 70s and have problems with my back so I really appreciated their extra help. They were always glad to help me in any way during my stay. I wholeheartedly recommend using the Dazzle Divas team during your stay in Volusia County, Florida. They are wonderful people and will leave your rental in immaculate condition! Sue Ann Eidson",
    },
  ],
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Cleaning Services",
    itemListElement: [
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "Vacation Rental Turnover Cleaning",
          description:
            "Fast, reliable turnover cleaning for Airbnb, VRBO, and short-term rental hosts. 2-4 hour average turnover.",
          serviceType: "Vacation Rental Cleaning",
          areaServed: "Volusia County, FL",
        },
      },
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "Residential House Cleaning",
          description:
            "Recurring and one-time residential cleaning for homeowners throughout Volusia County.",
          serviceType: "House Cleaning",
          areaServed: "Volusia County, FL",
        },
      },
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "Deep Cleaning Service",
          description:
            "Top-to-bottom deep clean for homes and rental properties, including baseboards, appliances, and detailed sanitization.",
          serviceType: "Deep Cleaning",
          areaServed: "Volusia County, FL",
        },
      },
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "Property Management Cleaning",
          description:
            "Ongoing cleaning support for property managers handling multiple short-term and long-term rentals.",
          serviceType: "Property Management Cleaning",
          areaServed: "Volusia County, FL",
        },
      },
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "Eco-Friendly Cleaning",
          description:
            "Green cleaning using eco-friendly, non-toxic products safe for guests, families, and pets.",
          serviceType: "Eco-Friendly Cleaning",
          areaServed: "Volusia County, FL",
        },
      },
    ],
  },
};

const websiteSchema = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": `${SITE_URL}/#website`,
  url: SITE_URL,
  name: BUSINESS_LEGAL_NAME,
  publisher: { "@id": `${SITE_URL}/#business` },
  inLanguage: "en-US",
};

const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "Organization",
  "@id": `${SITE_URL}/#organization`,
  name: BUSINESS_LEGAL_NAME,
  url: SITE_URL,
  logo: {
    "@type": "ImageObject",
    url: `${SITE_URL}/images/Divas_logo-pink.jpg`,
  },
  sameAs: [
    "https://facebook.com/dazzledivascleaning",
    "https://instagram.com/dazzledivascleaning",
    GOOGLE_MAPS_URL,
  ],
};

export default function RootLayout({ children }) {
  return (
    // The inline script below may add data-motion before React hydrates.
    <html lang="en" data-version={process.env.NEXT_PUBLIC_SITE_VERSION} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: "try{if(localStorage.getItem('dazzle-motion')==='off')document.documentElement.dataset.motion='off'}catch(e){}" }} />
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
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteSchema) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
        />
        <ButterflyDefs />
        {children}
        <ButterflyCompanion />
        <DisplayType />
        <Analytics />
      </body>
    </html>
  );
}
