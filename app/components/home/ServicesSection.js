import Link from 'next/link';
import { ArrowRight, Brush, Building, Calendar, Check, Droplets, Leaf, Zap } from 'lucide-react';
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

export default function ServicesSection() {
  return (
    <section id="services" className="container mx-auto px-6 py-20 md:py-28">
      <div className="mb-12 max-w-3xl">
        <p className="eyebrow">Specialized Vacation Rental Services</p>
        <h2 className="section-title mt-3">Services Designed for Vacation Rental Success</h2>
        <p className="mt-5 text-lead text-slate-600">
          Unlike general house cleaners, we understand that your guest reviews and booking success depend on hospitality-grade cleanliness.
        </p>
      </div>
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {services.map(({ title, description, icon: Icon, price, features, badge, href }) => (
          <article key={href} className="flex flex-col rounded-3xl border border-slate-200 p-6 transition-colors first:border-diva-sand-200 first:bg-diva-sand-50 hover:border-diva-pink-300 xl:p-8">
            <div className="mb-5 flex items-center gap-3 text-sm font-semibold text-diva-pink-700">
              <Icon size={22} aria-hidden /> {badge}
            </div>
            <h3 className="text-xl font-bold">{title}</h3>
            <p className="mt-1 font-semibold">{price}</p>
            <p className="mt-4 leading-relaxed text-slate-600">{description}</p>
            <ul className="my-6 space-y-2 text-sm text-slate-700">
              {features.map((feature) => (
                <li key={feature} className="flex items-center gap-2">
                  <Check size={16} aria-hidden className="shrink-0 text-diva-pink-700" /> {feature}
                </li>
              ))}
            </ul>
            <Link href={href} className="mt-auto inline-flex min-h-11 items-center justify-center gap-2 rounded-full bg-slate-900 px-4 text-sm font-semibold text-white hover:bg-diva-navy-950">
              View full service page <ArrowRight size={16} aria-hidden />
            </Link>
            <CompareServices />
          </article>
        ))}
      </div>
      <div className="mt-12 flex flex-col items-start justify-between gap-6 rounded-3xl bg-slate-900 p-8 text-white lg:flex-row lg:items-center lg:p-12">
        <div className="max-w-2xl">
          <h3 className="text-2xl font-bold md:text-3xl">Your Guest Reviews Are Guaranteed</h3>
          <p className="mt-4 leading-relaxed text-slate-200">
            If a guest mentions cleanliness in a negative review, we&apos;ll re-clean for free and work with you to address their concerns.
          </p>
        </div>
        <a href="#contact" className="quote-link shrink-0">Get Your Guarantee Today</a>
      </div>
    </section>
  );
}
