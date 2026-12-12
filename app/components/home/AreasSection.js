import Link from 'next/link';
import { ArrowRight, MapPin } from 'lucide-react';

const serviceAreas = [
  {
    name: "Daytona Beach",
    tagline: "Race-week capacity reserved. Beachside, South Peninsula, and mainland.",
    href: "/cleaning/daytona-beach"
  },
  {
    name: "Daytona Beach Shores",
    tagline: "Condo-tower turnovers planned around front-desk keys, elevators, and loading zones.",
    href: "/cleaning/daytona-beach-shores"
  },
  {
    name: "Ormond Beach",
    tagline: "Snowbird-season specialty, oceanfront condos, both sides of the Granada.",
    href: "/cleaning/ormond-beach"
  },
  {
    name: "Ormond-by-the-Sea",
    tagline: "Beach houses and small condos along A1A to the Flagler County line.",
    href: "/cleaning/ormond-by-the-sea"
  },
  {
    name: "New Smyrna Beach",
    tagline: "Boutique vacation rentals, Flagler Avenue, Coronado Island, Bethune Beach.",
    href: "/cleaning/new-smyrna-beach"
  },
  {
    name: "Port Orange",
    tagline: "Mainland rentals and second homes, Spruce Creek to the Halifax riverfront.",
    href: "/cleaning/port-orange"
  },
  {
    name: "Ponce Inlet",
    tagline: "Oceanfront condos and riverfront homes near the lighthouse and Inlet Harbor.",
    href: "/cleaning/ponce-inlet"
  }
];

export default function AreasSection() {
  return (
    <section id="areas" className="bg-white py-20 md:py-28">
      <div className="container mx-auto px-6">
        <p className="eyebrow">Service Areas</p>
        <h2 className="section-title mt-3 max-w-3xl">Vacation rental cleaning across Volusia County</h2>
        <p className="mt-5 max-w-2xl text-lead text-slate-600">
          Local crews dispatched across our most-served cities. Click through for area-specific details, neighborhoods, and FAQs.
        </p>
        <div className="mt-12 grid gap-x-10 gap-y-6 sm:grid-cols-2 lg:grid-cols-4">
          <div className="flex items-center gap-3 rounded-2xl bg-diva-sand-100 p-6 lg:flex-col lg:items-start lg:justify-center">
            <MapPin className="text-diva-pink-700" aria-hidden />
            <p className="font-semibold"><span className="text-section font-bold lg:block">15+</span> Cities Covered</p>
          </div>
          {serviceAreas.map(({ name, tagline, href }) => (
            <article key={href} className="group relative flex flex-col border-t border-diva-sand-200 pt-5 hover:border-diva-pink-600">
              <h3 className="text-lg font-bold">{name}</h3>
              <p className="mb-4 mt-2 text-sm leading-relaxed text-slate-600">{tagline}</p>
              <Link
                href={href}
                aria-label={`City guide — View ${name} cleaning details`}
                className="mt-auto inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-diva-pink-700 after:absolute after:inset-0 group-hover:underline"
              >
                City guide <ArrowRight aria-hidden size={16} className="shrink-0" />
              </Link>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
