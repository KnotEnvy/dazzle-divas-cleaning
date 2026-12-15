import Image from 'next/image';
import { Clock, MapPin, Phone, Shield } from 'lucide-react';
import ContactForm from '../../components/ContactForm';
import Perch from '../../components/butterfly/Perch';
import DuskFlock from './DuskFlock';
import styles from './Dusk.module.css';

// The quote form. Nothing pins or animates around the fields: the flock settles on
// the dune below once, then keeps still until a quote is sent.
export default function Dusk() {
  return (
    <section id="contact" data-chapter="Dusk" data-clock="7:45 PM" className={`relative isolate overflow-hidden text-white ${styles.dusk}`}>
      <Image src="/images/story/scene/dusk-sky.webp" alt="" fill sizes="(min-width: 768px) 100vw, 200vw" className="-z-20 object-cover object-bottom" />
      <div aria-hidden="true" className={`-z-10 ${styles.land}`}>
        <div className={styles.sea}>
          <Image src="/images/story/scene/ocean.webp" alt="" fill sizes="(min-width: 768px) 100vw, 200vw" className="object-cover object-top" />
        </div>
        <div data-roost="" className={styles.dune}>
          <Image src="/images/story/scene/dune.webp" alt="" fill sizes="(min-width: 1024px) 104vw, 830px" className="object-cover" />
        </div>
      </div>
      <DuskFlock />

      <div className={`container relative z-10 mx-auto grid max-w-6xl gap-9 px-6 pt-20 md:gap-12 md:pt-32 lg:grid-cols-2 lg:gap-20 ${styles.content}`}>
        <div className="min-w-0">
          <h2 className="display-title max-w-[12ch]">Let&apos;s get your rental guest-ready</h2>
          <p className="mt-5 max-w-lg text-lead text-slate-100">
            Get your free quote within 24 hours. Same-day service available throughout Volusia County.
          </p>
          <h3 className="mt-8 text-xl font-semibold md:mt-12">Get in touch</h3>
          <div className="mt-4 space-y-5 md:space-y-7">
            <a href="tel:+13863015775" className="flex items-center gap-4 transition-colors duration-300 hover:text-diva-pink-200">
              <Phone className="size-6 shrink-0 text-diva-pink-300" aria-hidden />
              <span className="min-w-0">
                <span className="block font-semibold">For immediate service</span>
                <span className="block text-2xl font-semibold sm:text-3xl">Call (386) 301-5775</span>
                <span className="block text-sm text-slate-200">Available 7 days a week</span>
              </span>
            </a>
            <div className="flex items-center gap-4">
              <MapPin className="size-6 shrink-0 text-diva-pink-300" aria-hidden />
              <div className="min-w-0">
                <p className="font-semibold">Service area</p>
                <p className="text-lg font-medium">All of Volusia County</p>
                <p className="text-sm text-slate-200">Daytona Beach · Ormond Beach · New Smyrna Beach · Port Orange · Ormond-by-the-Sea</p>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <Clock className="size-6 shrink-0 text-diva-pink-300" aria-hidden />
              <div className="min-w-0">
                <p className="font-semibold">Response time</p>
                <p className="text-lg font-medium">Same-day service</p>
                <p className="text-sm text-slate-200">Emergency turnovers in 2–4 hours</p>
              </div>
            </div>
          </div>
          <div className="mt-8 max-w-lg border-t border-white/25 pt-6">
            <div className="flex items-center gap-4">
              <Shield className="size-8 shrink-0 text-diva-pink-300" aria-hidden />
              <h3 className="text-xl font-semibold">100% satisfaction guarantee</h3>
            </div>
            <p className="mt-3 leading-relaxed text-slate-100">
              If you&apos;re not completely satisfied with our service, we&apos;ll return the next day and re-clean for free.
              Your guest reviews are our priority.
            </p>
          </div>
        </div>
        {/* Landing spots in the gaps, so the mascot never sits on the card. */}
        <div className="relative min-w-0">
          <Perch size={0.8} className="right-6 top-[-1.4rem] lg:right-[-3.2rem] lg:top-6" />
          <Perch size={0.8} className="bottom-[-2.6rem] right-10 lg:right-[-3.2rem]" />
          <ContactForm />
        </div>
      </div>
    </section>
  );
}
