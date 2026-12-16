import Image from 'next/image';
import Link from 'next/link';
import MotionToggle from './motion/MotionToggle';
import { Scene, Piece } from './motion/Scene';
import Perch from './butterfly/Perch';
import { FLIGHT } from './inner-local/intensity';

const navigationLinks = [
  { label: 'Services', href: '/services' },
  { label: 'Service Areas', href: '/cleaning' },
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
  { name: "All Volusia County", href: "/cleaning" },
];

const serviceLinks = [
  { label: 'Vacation rental turnover', href: '/services/vacation-rental-turnover' },
  { label: 'Emergency & same-day', href: '/services/emergency-cleaning' },
  { label: 'Property management', href: '/services/property-management' },
  { label: 'Residential house cleaning', href: '/services/residential-house-cleaning' },
  { label: 'Deep cleaning', href: '/services/deep-cleaning' },
  { label: 'Eco-friendly cleaning', href: '/services/eco-friendly-cleaning' },
  { label: 'Move-in & move-out', href: '/services/move-in-move-out-cleaning' },
  { label: 'Pricing', href: '/pricing' },
  { label: 'FAQ & info', href: '/faq' },
];

const LINK = 'inline-flex min-h-11 items-center py-1 leading-snug md:min-h-9';

function FooterLinks({ title, links }) {
  return (
    <div>
      <h3 className="mb-2 font-display text-xl text-white">{title}</h3>
      <ul>
        {links.map(({ href, label }) => (
          <li key={href}><Link href={href} prefetch={false} className={LINK}>{label}</Link></li>
        ))}
      </ul>
    </div>
  );
}

export default function Footer() {
  return (
    <Scene as="footer" mode="view" className="overflow-hidden bg-slate-900 text-sm text-slate-300 [&_a:hover]:text-diva-pink-300 [&_a:hover]:underline">
      <div className="container mx-auto px-6 pb-10 pt-14 md:pb-20 md:pt-24">
        {/* Our own towel swans, gliding along the line as the page comes to rest. */}
        <div className="flex flex-col gap-x-12 gap-y-8 border-b border-white/25 md:flex-row md:items-end md:justify-between">
          <p className="pull-quote max-w-xl text-[2rem] leading-[1.15] text-white md:pb-14 md:text-[2.25rem] lg:text-[2.75rem]">
            <span className="block">Checkout at 10.</span> <span className="block">Check-in at 4.</span>{' '}
            <span className="block">We take care of the middle.</span>
          </p>
          <Piece
            keys={[[0, { x: FLIGHT ? -46 : -26 }], [0.62, { x: 0, e: 'out' }]]}
            narrowKeys={[[0, { x: FLIGHT ? -50 : -34 }], [0.45, { x: 0, e: 'out' }]]}
            className="relative -mb-1 w-64 flex-none self-end md:-mb-2 md:w-[23rem]"
          >
            <Image
              src="/images/story/pieces/real-swans.webp"
              alt="Two towel swans folded into a heart by the Dazzle Divas crew"
              width={1000}
              height={623}
              sizes="(min-width: 768px) 368px, 256px"
              className="h-auto w-full"
            />
            <Perch size={0.9} className="left-[49%] top-[-6%]" />
          </Piece>
        </div>

        <div className="grid grid-cols-2 gap-x-6 gap-y-10 pt-10 md:pt-14 lg:grid-cols-[1.35fr_0.7fr_1.1fr_auto] lg:gap-8 xl:gap-12">
          <div className="col-span-2 lg:col-span-1">
            <h3 className="mb-2 font-display text-xl text-white">Dazzle Divas Cleaning</h3>
            <p className="max-w-sm leading-relaxed">Elevating vacation rentals across Volusia County with professional, guest-ready cleaning services since 2018.</p>
            <p className="mt-2">Licensed &amp; insured</p>
            <div className="mt-2 flex flex-wrap gap-x-5">
              <a className={LINK} href="https://facebook.com/dazzledivascleaning" target="_blank" rel="noopener noreferrer">Facebook</a>
              <a className={LINK} href="https://instagram.com/dazzledivascleaning" target="_blank" rel="noopener noreferrer">Instagram</a>
              <a className={LINK} href="/reviews">Google reviews</a>
            </div>
          </div>
          <FooterLinks title="Quick links" links={navigationLinks} />
          <FooterLinks title="Our services" links={serviceLinks} />
          <div className="relative col-span-2 min-w-0 lg:col-span-1">
            <Perch size={0.8} className="right-8 top-12 lg:-top-8 lg:right-10" />
            <h3 className="mb-2 font-display text-xl text-white">Get in touch</h3>
            <div className="flex flex-col items-start">
              <a className={`${LINK} text-base font-semibold text-white`} href="tel:+13863015775">Call (386) 301-5775</a>
              <a className={`${LINK} whitespace-nowrap`} href="mailto:info@dazzledivascleaning.com">info@dazzledivascleaning.com</a>
            </div>
            <p className="mt-1">Monday – Sunday · Call for appointment</p>
          </div>
        </div>

        <div className="mt-10 lg:mt-14">
          <h3 className="font-display text-xl text-white">Proudly serving Volusia County</h3>
          <ul className="mt-2 flex flex-wrap gap-x-6">
            {serviceAreas.map(({ name, href }) => (
              <li key={name} className="whitespace-nowrap">
                {href ? <Link className={LINK} href={href} prefetch={false}>{name}</Link> : <span className={LINK}>{name}</span>}
              </li>
            ))}
          </ul>
        </div>

        {/* Left aligned: the quote pill lives in the bottom right corner. */}
        <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-white/15 pt-6 text-xs text-slate-400">
          <MotionToggle className="min-h-11 rounded-full border border-white/35 px-5 text-sm font-medium text-white hover:border-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white" />
          <Link href="/privacy-policy" prefetch={false} className={LINK}>Privacy policy</Link>
          <Link href="/terms-of-service" prefetch={false} className={LINK}>Terms of service</Link>
          <p className="w-full md:w-auto">© {new Date().getFullYear()} Dazzle Divas Cleaning LLC. All rights reserved.</p>
        </div>
      </div>
    </Scene>
  );
}
