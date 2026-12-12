import { Fragment } from 'react';
import Link from 'next/link';

const navigationLinks = [
  { label: 'Services', href: '/#services' },
  { label: 'Service Areas', href: '/#areas' },
  { label: 'Pricing', href: '/pricing' },
  { label: 'About Us', href: '/about' },
  { label: 'Host Guides', href: '/guides' },
  { label: 'Testimonials', href: '/#testimonials' },
  { label: 'FAQ', href: '/faq' },
  { label: 'Contact', href: '/#contact' },
];


const serviceAreas = [
  { name: "Daytona Beach", href: "/cleaning/daytona-beach" },
  { name: "Daytona Beach Shores", href: "/cleaning/daytona-beach-shores" },
  { name: "Ormond Beach", href: "/cleaning/ormond-beach" },
  { name: "Ormond-by-the-Sea", href: "/cleaning/ormond-by-the-sea" },
  { name: "New Smyrna Beach", href: "/cleaning/new-smyrna-beach" },
  { name: "Port Orange", href: "/cleaning/port-orange" },
  { name: "Ponce Inlet", href: "/cleaning/ponce-inlet" },
  { name: "All Volusia County", href: null },
];

const serviceLinks = [
  { label: 'Vacation rental turnover', href: '/services/vacation-rental-turnover' },
  { label: 'Emergency & same-day', href: '/services/emergency-cleaning' },
  { label: 'Property management', href: '/services/property-management' },
  { label: 'Residential house cleaning', href: '/services/residential-house-cleaning' },
  { label: 'Deep cleaning', href: '/services/deep-cleaning' },
  { label: 'Eco-friendly cleaning', href: '/services/eco-friendly-cleaning' },
  { label: 'Pricing', href: '/pricing' },
  { label: 'FAQ & info', href: '/faq' },
];

function FooterLinks({ title, links }) {
  return (
    <div>
      <h3 className="mb-1 font-semibold text-white">{title}</h3>
      <ul>
        {links.map(({ href, label }) => (
          <li key={href}><Link href={href} prefetch={false}>{label}</Link></li>
        ))}
      </ul>
    </div>
  );
}

export default function Footer() {
  return (
    <footer className="border-t border-white/10 bg-slate-900 text-sm leading-7 text-slate-300 [&_a:hover]:text-diva-pink-300 [&_a:hover]:underline">
      <div className="container mx-auto px-5 py-8 md:px-6 md:py-16">
        <div className="grid grid-cols-[0.85fr_1.15fr] gap-x-4 gap-y-4 lg:grid-cols-[1.3fr_0.8fr_1fr_1fr] lg:gap-12">
          <div className="col-span-2 lg:col-span-1">
            <h3 className="mb-1 font-semibold text-white">Dazzle Divas Cleaning</h3>
            <p>Elevating vacation rentals across Volusia County with professional, guest-ready cleaning services since 2018.</p>
            <p>Licensed &amp; insured</p>
            <div className="mt-2 flex flex-wrap gap-x-4">
              <a href="https://facebook.com/dazzledivascleaning" target="_blank" rel="noopener noreferrer">Facebook</a>
              <a href="https://instagram.com/dazzledivascleaning" target="_blank" rel="noopener noreferrer">Instagram</a>
              <a href="/reviews">Google reviews</a>
            </div>
          </div>
          <FooterLinks title="Quick links" links={navigationLinks} />
          <FooterLinks title="Our services" links={serviceLinks} />
          <div className="col-span-2 min-w-0 lg:col-span-1">
            <h3 className="mb-1 font-semibold text-white">Get in touch</h3>
            <a className="block" href="tel:+13863015775">Call (386) 301-5775</a>
            <a className="[overflow-wrap:anywhere]" href="mailto:info@dazzledivascleaning.com">info@dazzledivascleaning.com</a>
            <p>Monday – Sunday · Call for appointment</p>
          </div>
        </div>
        <div className="mt-4 lg:mt-12">
          <h3 className="font-semibold text-white">Proudly serving Volusia County</h3>
          <p>
            {serviceAreas.map(({ name, href }, index) => (
              <Fragment key={name}>
                {index > 0 && ' · '}
                {href ? <Link className="whitespace-nowrap" href={href} prefetch={false}>{name}</Link> : name}
              </Fragment>
            ))}
          </p>
        </div>
        <div className="mt-4 flex flex-wrap justify-between gap-x-6 text-xs leading-6 text-slate-400">
          <p>© {new Date().getFullYear()} Dazzle Divas Cleaning LLC. All rights reserved.</p>
          <p><Link href="/privacy-policy" prefetch={false}>Privacy policy</Link> · <Link href="/terms-of-service" prefetch={false}>Terms of service</Link></p>
        </div>
      </div>
    </footer>
  );
}
