import { REVIEW_GUARANTEE } from './guarantee';

export default function BenefitsSection({ lastYear }) {
  const benefits = [
    {
      figure: "98%",
      title: "Vacation rental specialists",
      description: "Unlike general cleaners, we understand guest expectations, hospitality standards, and what creates 5-star reviews.",
      stat: "98% guest satisfaction vs 78% industry average"
    },
    {
      figure: "2–4 hr",
      title: "Fastest turnovers",
      description: "2–4 hour guaranteed turnovers vs 4–8 hours from competitors. Your property is ready when guests arrive.",
      stat: "50% faster than traditional services"
    },
    {
      figure: "0",
      title: "Review protection guarantee",
      description: REVIEW_GUARANTEE,
      stat: `Zero negative cleanliness reviews in ${lastYear}`
    },
    {
      figure: "24/7",
      title: "Emergency service",
      description: "Last-minute booking? Checkout disaster? We're the only service with true emergency availability.",
      stat: "2-hour emergency response time"
    },
    {
      figure: "~20%",
      title: "Higher property value",
      description: "Clean, well-maintained properties book for 15–20% higher rates and get more bookings.",
      stat: "~20% average revenue increase reported by hosts"
    },
    {
      figure: "500+",
      title: "Hospitality-trained team",
      description: "Our team is trained in hospitality standards, not just house cleaning. We think like hotel housekeepers.",
      stat: "500+ hours of specialized training"
    }
  ];

  return (
    <section id="why-choose-us" className="bg-diva-sand-100 py-12 md:py-24">
      <div className="container mx-auto px-6">
        <h2 className="section-title">Why hosts switch to Dazzle Divas</h2>
        <p className="mt-4 max-w-2xl text-sm leading-relaxed sm:text-lead text-slate-600">
          We don&apos;t just clean – we create 5-star guest experiences that protect your reviews and increase your bookings.
        </p>
        <div className="mt-7 grid gap-x-10 gap-y-6 sm:grid-cols-2 lg:mt-16 lg:grid-cols-3 lg:gap-y-14">
          {benefits.map(({ title, description, stat, figure }) => (
            <div key={title}>
              <div className="h-0.5 w-6 bg-diva-pink-600" />
              <p className="stat-number mt-2 text-[3.5rem] leading-none tracking-tight text-slate-900">{figure}</p>
              <h3 className="mt-2 text-lg font-semibold">{title}</h3>
              <p className="mt-1 text-sm leading-snug text-slate-600 md:text-base">{description}</p>
              <p className="mt-2 text-sm font-medium">{stat}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
