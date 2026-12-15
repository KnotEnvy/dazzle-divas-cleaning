import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, Check } from 'lucide-react';
import { services } from '../../components/home/ServicesSection';
import CompareServices from '../../components/home/CompareServices';
import { REVIEW_GUARANTEE } from '../../components/home/guarantee';
import Perch from '../../components/butterfly/Perch';
import Keys from './Keys';
import RoomsWalk from './RoomsWalk';
import styles from './Rooms.module.css';

// The company's own photographs, one per service, and the paint on each door.
const rooms = {
  '/services/vacation-rental-turnover': { src: '/images/master2_divas.jpg', alt: 'Oceanfront bedroom ready for guests', crop: 'object-[center_78%]', paint: '#be185d' },
  '/services/emergency-cleaning': { src: '/images/kitchen_divas.jpg', alt: 'Clean kitchen with white cabinets and teal walls', crop: 'object-[48%_center]', paint: '#0e7490' },
  '/services/property-management': { src: '/images/livingroom2_divas.jpg', alt: 'Two-story living room facing the ocean', crop: 'object-[center_40%]', paint: '#17365c' },
  '/services/residential-house-cleaning': { src: '/images/gallery/turnover-26-living-room.jpg', alt: 'Tidy living room with a blue sofa', crop: 'object-[40%_center]', paint: '#d08a1d' },
  '/services/deep-cleaning': { src: '/images/bath2_divas.jpg', alt: 'Bathroom with a glass shower and fresh mats', crop: 'object-center', paint: '#5f7d73' },
  '/services/eco-friendly-cleaning': { src: '/images/diningRoom_divas.jpg', alt: 'Dining table with a plant in morning light', crop: 'object-[center_70%]', paint: '#7c4a63' },
};

function Leaf({ side, slats }) {
  return (
    <div data-leaf={side} aria-hidden="true" className={`${styles.leaf} ${side === 'right' ? styles.leafRight : ''}`}>
      <div className={styles.edge} />
      <div className={styles.face}>
        <div className={`${styles.panel} ${slats ? styles.slats : ''}`} />
        <div className={styles.panel} />
      </div>
      <span className={styles.knob} />
    </div>
  );
}

function Room({ service, wide, slats }) {
  const { title, price, description, badge, features, href } = service;
  const { src, alt, crop, paint } = rooms[href];
  return (
    <article data-room="" className={`${styles.room} ${wide ? styles.wide : ''}`}>
      <div data-doorway="" className={styles.doorway} style={{ '--paint': paint }}>
        <span data-perch-spot="" aria-hidden="true" className="pointer-events-none absolute right-8 top-[-18px] block h-px w-px" />
        <div className={styles.opening}>
          <div data-view="" className={styles.view}>
            <Image src={src} alt={alt} fill quality={70} sizes="(min-width: 768px) 54vw, 120vw" className={`object-cover ${crop}`} />
          </div>
        </div>
        <Leaf side="left" slats={slats} />
        <Leaf side="right" slats={slats} />
        <div data-glow="" aria-hidden="true" className={styles.glow} />
      </div>
      <div className={styles.copy}>
        <Perch size={0.8} className="right-4 top-3 md:hidden" />
        <p className="eyebrow">{badge}</p>
        <h3 className="mt-2 font-display text-3xl leading-tight tracking-tight text-slate-900 lg:text-[2.6rem]">{title}</h3>
        <p className="mt-2 text-lg font-semibold text-slate-900">{price}</p>
        <p className="mt-2 leading-relaxed text-slate-700">{description}</p>
        <ul className="mt-4 grid grid-cols-2 gap-x-3 gap-y-2 text-sm text-slate-800 lg:grid-cols-1 lg:text-base">
          {features.map((feature) => (
            <li key={feature} className="flex items-start gap-2">
              <Check size={17} aria-hidden className="mt-0.5 shrink-0 text-diva-pink-700" />
              {feature}
            </li>
          ))}
        </ul>
        <Link
          href={href}
          aria-label={`View details for ${title}`}
          className={wide ? 'quote-link mt-5' : 'mt-3 inline-flex min-h-11 items-center gap-2 font-semibold text-diva-pink-700 underline-offset-4 hover:underline'}
        >
          View details <ArrowRight size={17} aria-hidden />
        </Link>
      </div>
    </article>
  );
}

// Every service is a room. The doors open as the visitor walks past.
export default function Rooms({ lastYear }) {
  return (
    // The doors swing wider than the page. Clip, not hidden: the hallway is sticky.
    <section id="services" className="overflow-x-clip" data-chapter="Guest-ready" data-clock="3:00 PM">
      <RoomsWalk>
        <header className={styles.intro}>
          <p className="eyebrow">Specialized vacation rental services</p>
          <h2 className="display-title mt-4 text-slate-900">Services designed for vacation rental success</h2>
          <p className="mt-5 max-w-xl text-lead text-slate-700">
            Unlike general house cleaners, we understand that your guest reviews and booking success depend on hospitality-grade cleanliness.
          </p>
          <div className="mt-3"><CompareServices lastYear={lastYear} /></div>
        </header>
        {services.map((service, i) => <Room key={service.href} service={service} wide={i === 0} slats={i % 2 === 0} />)}
      </RoomsWalk>

      <div className="relative overflow-hidden bg-slate-900 text-white">
        <div className="container relative mx-auto px-6 pb-20 pt-60 md:py-40">
          <Keys />
          <h3 className="stat-number relative max-w-[11ch] text-5xl leading-[1.02] tracking-tight md:text-7xl xl:text-8xl">Your guest reviews are guaranteed</h3>
          <p className="mt-7 max-w-xl leading-relaxed text-slate-200 md:text-lg">{REVIEW_GUARANTEE}</p>
          <Link href="/terms-of-service#guarantee" className="mt-4 inline-flex min-h-11 items-center gap-2 font-semibold text-diva-pink-300 hover:underline">
            See how the guarantee works <ArrowRight size={17} aria-hidden />
          </Link>
        </div>
      </div>
    </section>
  );
}
