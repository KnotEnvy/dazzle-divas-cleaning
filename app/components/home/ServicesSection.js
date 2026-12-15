import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, Check } from 'lucide-react';
import { REVIEW_GUARANTEE } from './guarantee';
import SecondaryService from './SecondaryService';
import CompareServices from './CompareServices';

export const services = [
  {
    title: "Vacation rental turnover",
    description: "2–4 hour guest-ready guarantee with hospitality standards",
    price: "From $100",
    features: ["Same-day availability", "Photo verification", "Guest amenity check", "Review protection"],
    badge: "Most Popular",
    href: "/services/vacation-rental-turnover"
  },
  {
    title: "Emergency service",
    description: "Last-minute cleanings and same-day turnovers available 24/7",
    price: "Standard rates",
    features: ["2-hour response goal", "No same-day surcharge", "Weekend available", "Text updates"],
    badge: "Same-day service",
    href: "/services/emergency-cleaning"
  },
  {
    title: "Property management",
    description: "Bulk services for multiple vacation rental properties",
    price: "Custom packages",
    features: ["Volume discounts", "Dedicated manager", "Priority booking", "Monthly reports"],
    badge: "Pro Service",
    href: "/services/property-management"
  },
  {
    title: "Residential house cleaning",
    description: "Recurring and one-time cleaning for Volusia County homes, hotel-level detail",
    price: "Custom quote",
    features: ["Weekly, bi-weekly, monthly", "Move-in / move-out", "Snowbird homes", "Quote in 24 hours"],
    badge: "Homeowners",
    href: "/services/residential-house-cleaning"
  },
  {
    title: "Deep cleaning",
    description: "Top-to-bottom reset for season openings, renovations, and long stays",
    price: "From $200",
    features: ["Baseboards & ceiling fans", "Inside oven & fridge", "Grout & fixtures", "Before listing photos"],
    badge: "Seasonal Reset",
    href: "/services/deep-cleaning"
  },
  {
    title: "Eco-friendly cleaning",
    description: "Non-toxic, fragrance-conscious products on request with any service",
    price: "Custom quote",
    features: ["Kid & pet aware", "Low-scent products", "Same checklist", "Available on every service"],
    badge: "On Request",
    href: "/services/eco-friendly-cleaning"
  }
];

function ServiceLink({ service, featured = false }) {
  return (
    <Link
      href={service.href}
      aria-label={`View details for ${service.title}`}
      className={featured
        ? 'quote-link mt-4 self-start'
        : 'inline-flex min-h-11 items-center gap-2 font-semibold text-diva-pink-700 underline-offset-4 hover:underline'}
    >
      View details <ArrowRight size={17} aria-hidden />
    </Link>
  );
}

function HostService({ service, featured = false }) {
  const { title, price, description, badge, features } = service;
  return (
    <article className={featured
      ? 'relative isolate flex flex-col justify-end overflow-hidden rounded-3xl bg-slate-900 px-5 pb-6 pt-40 text-white sm:p-10 sm:pt-56 lg:row-span-2'
      : 'flex flex-col items-start border-t border-slate-200 pt-5 lg:self-start'}>
      {featured && (
        <div className="absolute inset-x-0 top-0 -z-10 h-44 sm:h-64 lg:h-[47%]">
          <Image
            src="/images/master2_divas.jpg"
            alt="Oceanfront bedroom ready for guests"
            fill
            quality={60}
            sizes="(min-width: 1536px) 704px, (min-width: 1024px) 45vw, (min-width: 768px) 720px, calc(100vw - 48px)"
            className="object-cover object-[center_82%]"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/20 to-transparent" />
        </div>
      )}
      <p className={`eyebrow ${featured ? 'text-diva-pink-200' : ''}`}>{badge}</p>
      <h3 className={featured ? 'section-title mt-3' : 'mt-2 text-2xl font-semibold tracking-tight'}>{title}</h3>
      <p className={featured ? 'mt-2 font-semibold' : 'mt-1 text-sm text-slate-600'}>{price}</p>
      <p className={`mt-2 text-sm leading-relaxed md:text-base ${featured ? 'text-white' : 'text-slate-600'}`}>{description}</p>
      <ul className="my-2 grid grid-cols-2 gap-x-2 gap-y-1 text-sm sm:my-3 sm:gap-2">
        {features.map((feature) => (
          <li key={feature} className="flex items-center gap-2">
            <Check size={16} aria-hidden className={featured ? 'shrink-0 text-diva-pink-300' : 'shrink-0 text-diva-pink-700'} />
            {feature}
          </li>
        ))}
      </ul>
      <ServiceLink service={service} featured={featured} />
    </article>
  );
}

export default function ServicesSection({ lastYear }) {
  const [turnover, emergency, management, ...additional] = services;
  return (
    <section id="services">
      <div className="container mx-auto px-6 py-20">
        <div className="mb-5 flex flex-wrap items-end justify-between gap-2 md:mb-7 md:gap-5">
          <div className="max-w-3xl">
            <p className="eyebrow">Specialized vacation rental services</p>
            <h2 className="section-title mt-3">Services designed for vacation rental success</h2>
            <p className="mt-4 text-sm leading-relaxed text-slate-600 sm:text-lead">
              Unlike general house cleaners, we understand that your guest reviews and booking success depend on hospitality-grade cleanliness.
            </p>
          </div>
          <CompareServices lastYear={lastYear} />
        </div>

        <div className="grid gap-y-6 lg:grid-cols-2 lg:gap-x-12 xl:gap-x-20">
          <HostService service={turnover} featured />
          <HostService service={emergency} />
          <HostService service={management} />
        </div>

        <div className="mt-8 grid divide-y divide-diva-sand-200 rounded-3xl bg-diva-sand-100 px-5 md:grid-cols-3 md:divide-x md:divide-y-0 md:px-0 md:py-8">
          {additional.map((service) => (
            <SecondaryService key={service.href} title={service.title} price={service.price} badge={service.badge}>
              <p className="my-3 text-sm leading-relaxed text-slate-700">{service.description}</p>
              <p className="mb-3 text-sm leading-relaxed text-slate-700">{service.features.join(' · ')}</p>
              <ServiceLink service={service} />
            </SecondaryService>
          ))}
        </div>
      </div>
      <div className="bg-slate-900 px-6 py-9 text-center text-white md:py-16">
        <h3 className="stat-number text-4xl">Your guest reviews are guaranteed</h3>
        <p className="mx-auto mt-3 max-w-2xl text-sm leading-relaxed text-slate-300 md:text-base">{REVIEW_GUARANTEE}</p>
        <Link href="/terms-of-service#guarantee" className="mt-3 inline-flex min-h-11 items-center gap-2 font-semibold text-diva-pink-300 hover:underline">
          See how the guarantee works <ArrowRight size={17} aria-hidden />
        </Link>
      </div>
    </section>
  );
}
