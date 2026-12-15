import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, Clock, CalendarCheck, Phone } from 'lucide-react';
import GuideHeader from '../../components/guides/GuideHeader';
import CTABand from '../../components/service/CTABand';
import MagneticButton from '../../components/motion/MagneticButton';
import { StaggerGroup, StaggerItem } from '../../components/motion/Reveal';
import { guideArt } from '../../components/inner-local/guideArt';
import {
  SITE_URL,
  GUIDES,
  GUIDES_INDEX,
  GUIDES_PATH,
  GUIDE_CATEGORIES,
  guidePath,
  formatMonthYear,
} from '../../components/guides/guides';

export const metadata = {
  title: GUIDES_INDEX.title,
  description: GUIDES_INDEX.description,
  alternates: { canonical: GUIDES_PATH },
  openGraph: {
    title: GUIDES_INDEX.title,
    description: GUIDES_INDEX.description,
    url: `${SITE_URL}${GUIDES_PATH}`,
    siteName: 'Dazzle Divas Cleaning LLC',
    locale: 'en_US',
  },
};

const breadcrumbs = [{ name: 'Home', href: '/' }, { name: 'Guides' }];

const collectionLd = {
  '@context': 'https://schema.org',
  '@type': 'CollectionPage',
  '@id': `${SITE_URL}${GUIDES_PATH}#collection`,
  name: GUIDES_INDEX.headline,
  description: GUIDES_INDEX.description,
  url: `${SITE_URL}${GUIDES_PATH}`,
  inLanguage: 'en-US',
  isPartOf: { '@id': `${SITE_URL}/#website` },
  publisher: { '@id': `${SITE_URL}/#business` },
  mainEntity: {
    '@type': 'ItemList',
    numberOfItems: GUIDES.length,
    itemListElement: GUIDES.map((guide, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      url: `${SITE_URL}${guidePath(guide.slug)}`,
      name: guide.headline,
    })),
  },
};

// The same photo that opens the guide itself.
function GuideRow({ guide }) {
  const { photo } = guideArt(guide.slug);
  return (
    <Link
      href={guidePath(guide.slug)}
      className="group grid grid-cols-[6.5rem_1fr] gap-x-5 border-t border-slate-300 py-7 sm:grid-cols-[13rem_1fr] sm:gap-x-8 md:py-9"
    >
      <div className="relative aspect-[4/5] self-start overflow-hidden bg-slate-200 sm:aspect-[4/3]">
        <Image
          src={photo.src}
          alt=""
          fill
          quality={65}
          sizes="(min-width: 640px) 18rem, 12rem"
          className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
          style={{ objectPosition: photo.position }}
        />
      </div>
      <div>
        <h3 className="font-display text-2xl leading-tight text-slate-900 group-hover:text-diva-pink-700 md:text-3xl">
          {guide.headline}
        </h3>
        <p className="mt-3 leading-relaxed text-slate-700">{guide.summary}</p>
        <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-1 text-sm text-slate-600">
          <span className="inline-flex items-center gap-1.5">
            <Clock size={15} aria-hidden />
            {guide.readingMinutes} min read
          </span>
          <span className="inline-flex items-center gap-1.5">
            <CalendarCheck size={15} aria-hidden />
            Reviewed <time dateTime={guide.lastReviewed}>{formatMonthYear(guide.lastReviewed)}</time>
          </span>
        </div>
        <span className="mt-4 inline-flex items-center gap-1.5 font-semibold text-diva-pink-700">
          Read the guide
          <ArrowRight size={16} aria-hidden className="transition-transform group-hover:translate-x-1" />
        </span>
      </div>
    </Link>
  );
}

export default function GuidesIndexPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(collectionLd) }}
      />
      <GuideHeader
        eyebrow="Host guides"
        title={GUIDES_INDEX.headline}
        dek="Straight answers to the questions Airbnb and VRBO hosts ask us most."
        breadcrumbs={breadcrumbs}
      >
        <div className="mt-6 flex flex-wrap gap-3 lg:mt-8">
          <MagneticButton href="/#contact" className="quote-link">
            Get a free quote
            <ArrowRight size={18} aria-hidden />
          </MagneticButton>
          <MagneticButton
            href="tel:+13863015775"
            strength={0.18}
            className="inline-flex min-h-12 items-center gap-2 rounded-full border border-slate-400 px-6 py-3 font-semibold text-slate-900 hover:border-slate-900"
          >
            <Phone size={18} aria-hidden />
            Call (386) 301-5775
          </MagneticButton>
        </div>
      </GuideHeader>

      <div className="container mx-auto px-6 py-14 md:py-20">
        <div className="max-w-3xl">
          <p className="text-lg leading-relaxed text-slate-700">
            From turnover checklists and cleaning fees to local rental rules, race weeks, hurricanes,
            and snowbird season, every guide opens with the short answer, then the detail behind it.
            They&apos;re written by the <Link href="/about" className="font-medium text-diva-pink-700 underline decoration-diva-pink-300 underline-offset-2 hover:text-diva-pink-800">Dazzle Divas Cleaning</Link>{' '}
            team from the turnovers we run across Volusia County, and the guides on rules, events,
            and storms link to the official sources we checked, with the date we last reviewed them.
            If you would rather hand the work off, see our{' '}
            <Link href="/services/vacation-rental-turnover" className="font-medium text-diva-pink-700 underline decoration-diva-pink-300 underline-offset-2 hover:text-diva-pink-800">vacation rental turnover</Link>{' '}
            service and the rates on our{' '}
            <Link href="/pricing" className="font-medium text-diva-pink-700 underline decoration-diva-pink-300 underline-offset-2 hover:text-diva-pink-800">pricing page</Link>.
          </p>
        </div>

        {GUIDE_CATEGORIES.map((category) => {
          const guides = GUIDES.filter((guide) => guide.category === category);
          if (!guides.length) return null;
          const headingId = `guides-${category.toLowerCase().replace(/[^a-z]+/g, '-')}`;
          return (
            <section
              key={category}
              aria-labelledby={headingId}
              className="mt-16 border-t-2 border-slate-900 pt-6 md:mt-24 lg:grid lg:grid-cols-12 lg:gap-12"
            >
              <h2 id={headingId} className="section-title mb-8 text-slate-900 lg:sticky lg:top-28 lg:col-span-4 lg:mb-0 lg:self-start">
                {category}
              </h2>
              <StaggerGroup className="lg:col-span-8 [&>:first-child>a]:border-t-0 [&>:first-child>a]:pt-0 lg:[&>:first-child>a]:pt-2">
                {guides.map((guide) => (
                  <StaggerItem key={guide.slug}>
                    <GuideRow guide={guide} />
                  </StaggerItem>
                ))}
              </StaggerGroup>
            </section>
          );
        })}
      </div>

      <CTABand
        title="Rather hand the turnovers to a pro?"
        subtitle="Photo-verified vacation rental cleaning across Volusia County. Free quote, no commitment, and a reply within 24 hours."
      />
    </>
  );
}
