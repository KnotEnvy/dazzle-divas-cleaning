import { Award, Clock, Shield, TrendingUp, Users, Zap } from 'lucide-react';

export default function BenefitsSection({ lastYear }) {
  const benefits = [
    {
      icon: Award,
      title: "Vacation Rental Specialists",
      description: "Unlike general cleaners, we understand guest expectations, hospitality standards, and what creates 5-star reviews.",
      stat: "98% guest satisfaction vs 78% industry average"
    },
    {
      icon: Clock,
      title: "Fastest Turnovers",
      description: "2-4 hour guaranteed turnovers vs 4-8 hours from competitors. Your property is ready when guests arrive.",
      stat: "50% faster than traditional services"
    },
    {
      icon: Shield,
      title: "Review Protection Guarantee",
      description: "Your guest reviews are guaranteed. If cleanliness affects a review, we'll re-clean for free.",
      stat: `Zero negative cleanliness reviews in ${lastYear}`
    },
    {
      icon: Zap,
      title: "24/7 Emergency Service",
      description: "Last-minute booking? Checkout disaster? We're the only service with true emergency availability.",
      stat: "2-hour emergency response time"
    },
    {
      icon: TrendingUp,
      title: "Higher Property Value",
      description: "Clean, well-maintained properties book for 15-20% higher rates and get more bookings.",
      stat: "~20% average revenue increase reported by hosts"
    },
    {
      icon: Users,
      title: "Hospitality-Trained Team",
      description: "Our team is trained in hospitality standards, not just house cleaning. We think like hotel housekeepers.",
      stat: "500+ hours of specialized training"
    }
  ];

  return (
    <section id="why-choose-us" className="container mx-auto grid items-start gap-12 px-6 py-20 md:py-28 lg:grid-cols-[2fr_3fr] lg:gap-20">
      <div className="lg:sticky lg:top-28">
        <h2 className="section-title">Why Dazzle Divas Beats Every Other Cleaning Service</h2>
        <p className="mt-5 text-lead text-slate-600">
          We don&apos;t just clean - we create 5-star guest experiences that protect your reviews and increase your bookings.
        </p>
        <p className="mt-4 leading-relaxed text-slate-600">
          We&apos;re not just cleaners - we&apos;re vacation rental success partners who understand the hospitality business.
        </p>
      </div>
      <div className="divide-y divide-slate-200">
        {benefits.map(({ title, description, stat, icon: Icon }) => (
          <div key={title} className="flex gap-5 py-7 first:pt-0 last:pb-0">
            <Icon aria-hidden className="mt-1 shrink-0 text-diva-pink-700" />
            <div>
              <h3 className="text-xl font-bold">{title}</h3>
              <p className="mt-2 leading-relaxed text-slate-600">{description}</p>
              <p className="mt-3 text-sm font-semibold">{stat}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
