import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, Check } from 'lucide-react';
import CompareServices from '../../components/home/CompareServices';
import SecondaryService from '../../components/home/SecondaryService';
import { services } from '../../components/home/ServicesSection';
import { Piece, Scene } from '../../components/motion/Scene';
import Perch from '../../components/butterfly/Perch';

function DetailsLink({ service, className }) {
  return (
    <Link href={service.href} aria-label={`View details for ${service.title}`} className={className}>
      View details <ArrowRight size={17} aria-hidden />
    </Link>
  );
}

function Features({ items, className, iconClassName }) {
  return (
    <ul className={`grid grid-cols-2 gap-x-3 gap-y-2 text-sm ${className}`}>
      {items.map((feature) => (
        <li key={feature} className="flex items-center gap-2">
          <Check size={16} aria-hidden className={`shrink-0 ${iconClassName}`} /> {feature}
        </li>
      ))}
    </ul>
  );
}

const textLink = 'inline-flex min-h-11 items-center gap-2 font-semibold text-diva-pink-700 underline-offset-4 hover:underline';

// A fixed window with a larger photograph sliding behind it.
function SlidingWindow({ src, alt, sizes, keys, position, className, oversize, perch }) {
  return (
    <Scene as="div" mode="view" className={className} stageClassName="h-full overflow-hidden">
      <Piece className={`absolute ${oversize}`} keys={keys}>
        <Image src={src} alt={alt} fill quality={70} sizes={sizes} className={`object-cover ${position}`} />
      </Piece>
      <Perch size={1.2} className={perch} />
    </Scene>
  );
}

function HostService({ service, children, className = '' }) {
  return (
    <article className={className}>
      {children}
      <div className="relative px-6 pt-6 sm:px-0 lg:pt-8">
        <p className="eyebrow">{service.badge}</p>
        <h3 className="section-title mt-2">{service.title}</h3>
        <p className="mt-2 font-semibold">{service.price}</p>
        <p className="mt-2 max-w-md leading-relaxed text-slate-600">{service.description}</p>
        <Features items={service.features} className="my-4 max-w-md" iconClassName="text-diva-pink-700" />
        <DetailsLink service={service} className={textLink} />
        <Perch size={0.9} className="bottom-5 right-12 lg:hidden" />
      </div>
    </article>
  );
}

export default function Services({ lastYear }) {
  const [turnover, emergency, management, ...additional] = services;
  return (
    <section id="services" className="overflow-hidden bg-white">
      <div className="lg:grid lg:grid-cols-[1fr_50vw] lg:pt-28">
        <div className="relative px-6 pb-10 pt-16 sm:px-10 lg:pb-0 lg:pl-[max(1.5rem,calc((100vw-80rem)/2+1.5rem))] lg:pr-14 lg:pt-6">
          <p className="eyebrow">Specialized vacation rental services</p>
          <h2 className="section-title mt-3">Services designed for vacation rental success</h2>
          <p className="mt-4 max-w-xl text-base leading-relaxed text-slate-600 sm:text-lead">
            Unlike general house cleaners, we understand that your guest reviews and booking success depend on hospitality-grade cleanliness.
          </p>
          <Perch size={0.9} className="right-9 top-11 lg:hidden" />
          <div className="mt-3"><CompareServices lastYear={lastYear} /></div>
        </div>

        {/* Turnover leads: the tall window, and a card that overlaps it at its own speed. */}
        <Scene
          as="article"
          mode="view"
          stageClassName="lg:h-[min(110svh,62rem)]"
        >
          <div className="relative h-[112vw] max-h-[70svh] overflow-hidden lg:h-full lg:max-h-none">
            <Piece className="absolute inset-x-0 -bottom-[22%] -top-[9%]" keys={[[0, { y: -7 }], [1, { y: 7 }]]} narrowKeys={[[0, { y: -4 }], [1, { y: 4 }]]}>
              <Image
                src="/images/livingroom2_divas.jpg"
                alt="Oceanfront living room with tall windows, cleaned and reset"
                fill
                quality={70}
                sizes="(min-width: 1024px) 70vw, 115vw"
                className="object-cover object-[46%_30%]"
              />
            </Piece>
          </div>
          <Piece
            className="relative z-10 -mt-28 ml-6 bg-slate-900 p-6 text-white sm:ml-auto sm:mr-10 sm:max-w-lg sm:p-10 lg:absolute lg:-left-[20vw] lg:bottom-[9%] lg:m-0 lg:w-[34vw] lg:max-w-[36rem] lg:p-12"
            keys={[[0, { y: 16 }], [0.5, { y: 0, e: 'out' }], [1, { y: -5 }]]}
            narrowKeys={[[0, { y: 6 }], [0.5, { y: 0, e: 'out' }]]}
          >
            <Perch size={1.2} className="-top-6 right-12" />
            <p className="eyebrow text-diva-pink-200">{turnover.badge}</p>
            <h3 className="section-title mt-3">{turnover.title}</h3>
            <p className="mt-3 text-lg font-semibold">{turnover.price}</p>
            <p className="mt-2 leading-relaxed">{turnover.description}</p>
            <Features items={turnover.features} className="my-5" iconClassName="text-diva-pink-300" />
            <DetailsLink service={turnover} className="quote-link" />
          </Piece>
        </Scene>
      </div>

      <div className="mx-auto grid max-w-7xl gap-y-16 pb-20 pt-16 sm:px-6 lg:grid-cols-12 lg:gap-x-10 lg:pb-28 lg:pt-24">
        <HostService service={emergency} className="lg:col-span-6">
          <SlidingWindow
            src="/images/gallery/turnover-05-bedroom.jpg"
            alt="Bedroom with the lamps on and the bed made, ready for an evening arrival"
            sizes="(min-width: 1280px) 780px, (min-width: 640px) 70vw, 130vw"
            className="relative h-[68vw] sm:h-[26rem] lg:h-[32rem]"
            perch="right-[27%] top-[31%]"
            oversize="inset-y-0 -inset-x-[14%]"
            position="object-[40%_55%]"
            keys={[[0, { x: 10 }], [1, { x: -10 }]]}
          />
        </HostService>
        <HostService service={management} className="lg:col-span-5 lg:col-start-8 lg:mt-36">
          <SlidingWindow
            src="/images/master2_divas.jpg"
            alt="Oceanfront bedroom ready for guests"
            sizes="(min-width: 1280px) 760px, (min-width: 1024px) 55vw, 135vw"
            className="relative h-[105vw] max-h-[34rem] lg:h-[33rem] lg:max-h-none"
            perch="left-[68%] top-[42%]"
            oversize="-inset-x-[16%] -bottom-[12%] -top-[62%]"
            position="object-bottom"
            keys={[[0, { y: -11 }], [1, { y: 11 }]]}
          />
        </HostService>
      </div>

      <div className="bg-diva-sand-100">
        <div className="mx-auto grid max-w-7xl divide-y divide-diva-sand-200 px-6 py-6 md:grid-cols-3 md:divide-x md:divide-y-0 md:px-0 md:py-16">
          {additional.map((service) => (
            <SecondaryService key={service.href} title={service.title} price={service.price} badge={service.badge}>
              <p className="my-3 text-sm leading-relaxed text-slate-700">{service.description}</p>
              <p className="mb-3 text-sm leading-relaxed text-slate-700">{service.features.join(' · ')}</p>
              <DetailsLink service={service} className={textLink} />
            </SecondaryService>
          ))}
        </div>
      </div>
    </section>
  );
}
