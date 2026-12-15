import Image from 'next/image';
import { Clock, MapPin, Phone, Shield } from 'lucide-react';
import Perch from '../../components/butterfly/Perch';
import ContactForm from '../../components/ContactForm';
import { Piece, Scene } from '../../components/motion/Scene';
import dune from '../../../public/images/story/scene/dune.webp';
import ocean from '../../../public/images/story/scene/ocean.webp';
import sky from '../../../public/images/story/scene/dusk-sky.webp';

function Detail({ icon: Icon, label, value, note }) {
  return (
    <>
      <Icon className="mt-1 size-6 shrink-0 text-diva-pink-300" aria-hidden />
      <span className="min-w-0">
        <span className="block font-semibold">{label}</span>
        <span className="block text-xl font-semibold sm:text-2xl">{value}</span>
        <span className="block text-sm leading-relaxed text-slate-200">{note}</span>
      </span>
    </>
  );
}

// The last word of the day comes up from behind the sea, well below the form.
const RISE = [[0.08, { y: 62 }], [0.62, { y: 0, e: 'out' }]];

export default function Contact() {
  return (
    <section id="contact" className="relative isolate overflow-clip bg-slate-950 text-white">
      {/* The form and the text beside it sit on still sky. Only the horizon below them moves. */}
      <div aria-hidden="true" className="absolute inset-x-0 bottom-[4rem] top-0 -z-10 md:bottom-[13vw]">
        <Image src={sky} alt="" fill sizes="100vw" className="object-cover object-bottom" />
      </div>

      <div className="container relative mx-auto grid max-w-6xl gap-x-20 gap-y-9 px-6 pt-16 md:pt-28 lg:grid-cols-2 lg:grid-rows-[auto_1fr]">
        <div className="relative min-w-0">
          <Perch className="right-6 top-0 lg:hidden" />
          <h2 className="section-title">Let&apos;s get your rental guest-ready</h2>
          <p className="mt-4 text-base leading-relaxed text-slate-200 sm:text-lead">
            Get your free quote within 24 hours. Same-day service available throughout Volusia County.
          </p>
        </div>

        {/* On phones the form comes straight after the promise it answers. */}
        <div className="relative min-w-0 lg:col-start-2 lg:row-span-2 lg:row-start-1">
          <ContactForm />
          {/* The butterfly waits in the margin beside the card, clear of every field. */}
          <span aria-hidden="true" className="pointer-events-none absolute inset-y-6 -right-3 w-px xl:-right-12">
            <span data-perch="0.5" className="sticky top-[42svh] block h-px w-px xl:hidden" />
            <span data-perch="1.1" className="sticky top-[42svh] block h-px w-px max-xl:hidden" />
          </span>
        </div>

        <div className="min-w-0">
          <h3 className="relative text-xl font-semibold">Get in touch<Perch className="right-9 top-3" /></h3>
          <div className="mt-5 space-y-6">
            <a href="tel:+13863015775" className="flex min-h-11 gap-4 transition-colors hover:text-diva-pink-200">
              <Detail icon={Phone} label="For immediate service" value="Call (386) 301-5775" note="Available 7 days a week" />
            </a>
            <div className="flex gap-4">
              <Detail icon={MapPin} label="Service area" value="All of Volusia County" note="Daytona Beach · Ormond Beach · New Smyrna Beach · Port Orange · Ormond-by-the-Sea" />
            </div>
            <div className="flex gap-4">
              <Detail icon={Clock} label="Response time" value="Same-day service" note="Emergency turnovers in 2–4 hours" />
            </div>
          </div>
          <div className="relative mt-8 border-t border-white/20 pt-6">
            <Perch className="-top-4 right-9" />
            <h3 className="flex items-center gap-4 text-xl font-semibold">
              <Shield className="size-7 shrink-0 text-diva-pink-300" aria-hidden />
              100% satisfaction guarantee
            </h3>
            <p className="mt-3 text-base leading-relaxed text-slate-200">
              If you&apos;re not completely satisfied with our service, we&apos;ll return the next day and re-clean for free.
              Your guest reviews are our priority.
            </p>
          </div>
        </div>
      </div>

      <Scene as="div" mode="view" className="mt-16 md:mt-28" stageClassName="h-[25rem] overflow-hidden md:h-[clamp(34rem,48vw,46rem)]">
        <Piece keys={RISE} className="absolute inset-x-0 top-0 px-6 text-center">
          <p className="text-base font-medium text-slate-100 md:text-xl">4:00 PM, check-in</p>
          <p className="stat-number mt-2 whitespace-nowrap text-[clamp(3rem,15.6vw,15.5rem)] leading-[1.05] tracking-[-0.035em]">Guest-ready.</p>
        </Piece>
        <div aria-hidden="true" className="absolute inset-x-0 bottom-0 top-[6.1rem] md:top-[clamp(12rem,20vw,21rem)]">
          <Image src={ocean} alt="" sizes="(min-width: 768px) 100vw, 900px" className="absolute left-0 top-0 h-[17rem] w-full object-cover object-right-top brightness-[0.5] saturate-[1.15] md:h-auto md:object-center" />
          <div className="absolute inset-x-0 bottom-0 h-3/4 bg-gradient-to-t from-slate-950 to-transparent" />
        </div>
        <Piece aria-hidden="true" className="absolute bottom-0 left-0 w-[58rem] max-w-none md:bottom-[min(0px,calc(46rem-48vw))] md:w-full" keys={[[0, { y: 22 }], [0.75, { y: 0 }]]}>
          <Image src={dune} alt="" sizes="(min-width: 768px) 100vw, 928px" className="h-auto w-full brightness-[0.28] saturate-[0.85]" />
          <div className="absolute inset-x-0 bottom-0 h-2/5 bg-gradient-to-t from-slate-900 to-transparent" />
          <Perch size={1.5} className="left-[15%] top-[33%]" />
        </Piece>
      </Scene>
    </section>
  );
}
