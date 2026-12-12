import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, Brush, Building, Calendar, Check, ShieldCheck, Droplets, Leaf, Zap } from 'lucide-react';
import CompareServices from './CompareServices';

const services = [
  {
    icon: Calendar,
    title: "Vacation Rental Turnover",
    description: "2-4 hour guest-ready guarantee with hospitality standards",
    price: "From $100",
    features: ["Same-day availability", "Photo verification", "Guest amenity check", "Review protection"],
    badge: "Most Popular",
    href: "/services/vacation-rental-turnover"
  },
  {
    icon: Zap,
    title: "Emergency Service",
    description: "Last-minute cleanings and same-day turnovers available 24/7",
    price: "Standard rates",
    features: ["2-hour response goal", "No same-day surcharge", "Weekend available", "Text updates"],
    badge: "24/7 Ready",
    href: "/services/emergency-cleaning"
  },
  {
    icon: Building,
    title: "Property Management",
    description: "Bulk services for multiple vacation rental properties",
    price: "Custom packages",
    features: ["Volume discounts", "Dedicated manager", "Priority booking", "Monthly reports"],
    badge: "Pro Service",
    href: "/services/property-management"
  },
  {
    icon: Droplets,
    title: "Residential House Cleaning",
    description: "Recurring and one-time cleaning for Volusia County homes, hotel-level detail",
    price: "Custom quote",
    features: ["Weekly, bi-weekly, monthly", "Move-in / move-out", "Snowbird homes", "Quote in 24 hours"],
    badge: "Homeowners",
    href: "/services/residential-house-cleaning"
  },
  {
    icon: Brush,
    title: "Deep Cleaning",
    description: "Top-to-bottom reset for season openings, renovations, and long stays",
    price: "From $200",
    features: ["Baseboards & ceiling fans", "Inside oven & fridge", "Grout & fixtures", "Before listing photos"],
    badge: "Seasonal Reset",
    href: "/services/deep-cleaning"
  },
  {
    icon: Leaf,
    title: "Eco-Friendly Cleaning",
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
        ? 'quote-link mt-6 self-start'
        : 'mt-auto inline-flex min-h-11 items-center gap-2 font-semibold text-diva-pink-700 underline-offset-4 hover:underline'}
    >
      View details <ArrowRight size={17} aria-hidden />
    </Link>
  );
}

function HostService({ service, featured = false }) {
  const { icon: Icon, title, price, description, badge, features } = service;
  return (
    <article className={featured
      ? 'relative isolate flex flex-col justify-end overflow-hidden rounded-3xl bg-slate-950 px-6 pb-8 pt-44 text-white sm:p-10 sm:pt-56 lg:row-span-2'
      : 'flex flex-col items-start border-t border-slate-200 pt-6'}>
      {featured && (
        <div className="absolute inset-x-0 top-0 -z-10 h-52 sm:h-64 lg:h-[47%]">
          <Image
            src="/images/master2_divas.jpg"
            alt="Oceanfront bedroom ready for guests"
            fill
            sizes="(min-width: 1536px) 704px, (min-width: 1024px) 45vw, (min-width: 768px) 720px, 90vw"
            className="object-cover object-[center_82%]"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/20 to-transparent" />
        </div>
      )}
      <p className={`flex items-center gap-2 text-sm font-semibold ${featured ? 'text-diva-pink-200' : 'text-diva-pink-700'}`}>
        <Icon size={18} aria-hidden /> {badge}
      </p>
      <div className="mt-3 flex w-full flex-wrap items-baseline justify-between gap-x-4 gap-y-2">
        <h3 className={featured ? 'section-title' : 'text-2xl font-bold tracking-tight'}>{title}</h3>
        <p className="font-semibold">{price}</p>
      </div>
      <p className={`mt-3 leading-relaxed ${featured ? 'text-white' : 'text-slate-600'}`}>{description}</p>
      <ul className="mb-3 mt-5 grid gap-2 text-sm sm:grid-cols-2">
        {features.map((feature) => (
          <li key={feature} className="flex items-center gap-2">
            <Check size={16} aria-hidden className={featured ? 'text-diva-pink-300' : 'text-diva-pink-700'} />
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
    <section id="services" className="container mx-auto px-6 py-20 md:py-28">
      <div className="mb-12 flex flex-wrap items-end justify-between gap-5">
        <div className="max-w-3xl">
          <p className="eyebrow">Specialized Vacation Rental Services</p>
          <h2 className="section-title mt-3">Services Designed for Vacation Rental Success</h2>
          <p className="mt-5 text-lead text-slate-600">
            Unlike general house cleaners, we understand that your guest reviews and booking success depend on hospitality-grade cleanliness.
          </p>
        </div>
        <CompareServices lastYear={lastYear} />
      </div>

      <div className="grid gap-y-8 lg:grid-cols-2 lg:gap-x-12 xl:gap-x-20">
        <HostService service={turnover} featured />
        <HostService service={emergency} />
        <HostService service={management} />
      </div>

      <div className="mt-12 grid divide-y divide-diva-sand-200 rounded-3xl bg-diva-sand-100 p-6 md:grid-cols-3 md:divide-x md:divide-y-0 md:px-0 md:py-8">
        {additional.map((service) => (
          <article key={service.href} className="flex flex-col items-start py-5 first:pt-0 last:pb-0 md:px-6 md:py-0 xl:px-10">
            <p className="flex items-center gap-2 text-sm font-semibold text-diva-pink-700">
              <service.icon size={17} aria-hidden /> {service.badge}
            </p>
            <h3 className="mt-3 text-xl font-bold tracking-tight">{service.title}</h3>
            <p className="mt-1 font-semibold">{service.price}</p>
            <p className="my-3 text-sm leading-relaxed text-slate-700">{service.description}</p>
            <ul className="mb-3 text-sm leading-relaxed text-slate-700">
              {service.features.map((feature) => (
                <li key={feature} className="inline after:mx-1.5 after:text-diva-pink-700 after:content-['·'] last:after:content-none">{feature}</li>
              ))}
            </ul>
            <ServiceLink service={service} />
          </article>
        ))}
      </div>

      <div className="mx-auto mt-16 max-w-2xl text-center">
        <ShieldCheck className="mx-auto mb-4 text-diva-pink-700" size={36} aria-hidden />
        <h3 className="text-2xl font-bold md:text-3xl">Your Guest Reviews Are Guaranteed</h3>
        <p className="mt-4 leading-relaxed text-slate-600">
          If a guest mentions cleanliness in a negative review, we&apos;ll re-clean for free and work with you to address their concerns.
        </p>
        <a href="#contact" className="mt-3 inline-flex min-h-11 items-center gap-2 font-semibold text-diva-pink-700 hover:underline">
          Get Your Guarantee Today <ArrowRight size={17} aria-hidden />
        </a>
      </div>
    </section>
  );
}
