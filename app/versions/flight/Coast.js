import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, MapPin } from 'lucide-react';
import { serviceAreas } from '../../components/home/AreasSection';
import { Piece, Scene } from '../../components/motion/Scene';
import Perch from '../../components/butterfly/Perch';
import CoastFlight from './CoastFlight';
import styles from './Coast.module.css';

// North to south, the way the crew drives A1A.
const route = ['ormond-by-the-sea', 'ormond-beach', 'daytona-beach', 'daytona-beach-shores', 'port-orange', 'ponce-inlet', 'new-smyrna-beach']
  .map((slug) => serviceAreas.find(({ href }) => href === `/cleaning/${slug}`));
const fromTheAir = route.slice(0, 5);
const onTheGround = route.slice(5);

function City({ name, tagline, href, className, nameClass }) {
  return (
    <article className={`group relative ${className}`}>
      <h3 className={`font-display text-slate-900 transition-colors duration-300 group-hover:text-diva-pink-900 ${nameClass}`}>{name}</h3>
      <p className="mt-4 max-w-[14.5rem] text-base font-medium leading-relaxed text-slate-900 md:max-w-lg md:text-xl md:leading-relaxed lg:text-[1.4rem]">{tagline}</p>
      <Link
        href={href}
        aria-label={`City guide — View ${name} cleaning details`}
        className="mt-1 inline-flex min-h-11 items-center gap-2 font-semibold text-slate-900 underline decoration-diva-pink-700 decoration-2 underline-offset-[6px] md:text-lg after:absolute after:inset-0"
      >
        City guide <ArrowRight aria-hidden size={17} className="shrink-0" />
      </Link>
    </article>
  );
}

export default function Coast() {
  return (
    <section id="areas" data-chapter="The coast" data-clock="4:00 PM">
      <CoastFlight>
        <div className="px-6 pb-[34svh] pt-28 md:px-[6vw] md:pt-44">
          <p className="eyebrow !text-diva-pink-900">Service Areas</p>
          <h2 className="display-title mt-4 max-w-[15ch] text-slate-900 max-md:text-[2.1rem]">Vacation rental cleaning across Volusia County</h2>
          <p className="mt-5 max-w-[14.5rem] leading-relaxed text-slate-800 sm:text-lead md:max-w-[24rem] lg:max-w-xl">
            Local crews dispatched across our most-served cities. Click through for area-specific details, neighborhoods, and FAQs.
          </p>
          <p className="mt-6 flex items-center gap-3 font-semibold text-slate-900">
            <MapPin className="text-diva-pink-700" aria-hidden />
            <span><span className="stat-number text-section">15+</span> cities covered</span>
          </p>
        </div>
        <div className="space-y-[34svh] px-6 pb-[46svh] md:space-y-[44svh] md:px-[6vw]">
          {fromTheAir.map((city) => <City key={city.href} {...city} nameClass={styles.name} />)}
        </div>
      </CoastFlight>

      <Scene as="div" length={0.9} className={styles.end}>
        <div aria-hidden="true" className="pointer-events-none absolute inset-0">
          <Image src="/images/story/scene/dawn-sky.webp" alt="" fill sizes="100vw" className="object-cover object-top" />
          <Piece keys={[[0, { y: 10, s: 1.5 }], [1, { y: -4, s: 1.04 }]]} className="absolute inset-x-0 top-[6svh] h-[46svh]">
            <Image src="/images/story/scene/dawn-clouds.webp" alt="" fill sizes="(min-width: 768px) 100vw, 220vw" className="object-cover" />
          </Piece>
          <Piece keys={[[0, { y: 16 }], [1, { y: 0 }]]} className={styles.horizon}>
            <Image src="/images/story/scene/ocean.webp" alt="" fill sizes="(min-width: 768px) 100vw, 260vw" className="object-cover object-top" />
          </Piece>
          <Piece keys={[[0, { y: 46 }], [0.85, { y: 0, e: 'out' }]]} className={styles.tower}>
            <Image src="/images/story/scene/lighthouse.webp" alt="" fill sizes="17svh" className="object-contain object-bottom" />
            <Perch size={1} className="left-1/2 top-[-0.9rem]" />
          </Piece>
          <div className={styles.mist} />
        </div>
        <div className={`relative z-[1] px-6 pb-[42svh] pt-24 md:px-[6vw] ${styles.towns}`}>
          {onTheGround.map((city, i) => (
            <City key={city.href} {...city} className={i ? `mt-5 md:mt-6 ${styles.second}` : ''} nameClass={i ? styles.last : styles.first} />
          ))}
        </div>
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-[2]">
          <Piece keys={[[0, { y: 34, s: 1.05 }], [0.9, { y: 0, s: 1, e: 'out' }]]} className={styles.dune}>
            <Image src="/images/story/scene/dune.webp" alt="" fill sizes="(min-width: 768px) 110vw, 250vw" className="object-cover object-[72%_bottom]" />
          </Piece>
          <Piece keys={[[0, { y: 46, s: 1.25 }], [1, { y: 0, s: 1 }]]} className={styles.oats}>
            <Image src="/images/story/scene/seaoats-fore.webp" alt="" fill sizes="(min-width: 768px) 112vw, 220vw" className="object-cover object-bottom" />
          </Piece>
        </div>
      </Scene>
    </section>
  );
}
