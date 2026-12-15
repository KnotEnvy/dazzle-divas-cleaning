import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, Phone } from 'lucide-react';
import Butterfly from '../../components/butterfly/Butterfly';
import Perch from '../../components/butterfly/Perch';
import { Piece } from '../../components/motion/Scene';
import DawnStage from './DawnStage';
import { HOVER, approach } from './dawnPath';
import styles from './acts.module.css';

const scenery = '/images/story/scene';
// The layers are 165svh wide on a phone, far past its screen. Asking for a third
// of that keeps the download sane; they are soft and mostly cropped anyway.
// The dune is the largest paint, so it is the one preloaded picture.
const wide = '(max-width: 767px) 480px, 105vw';

/** One depth plane: scroll moves the Piece, the mouse moves the inner layer. */
function Layer({ keys, narrowKeys, depth, className = '', style, children }) {
  return (
    <Piece aria-hidden="true" keys={keys} narrowKeys={narrowKeys} className={`pointer-events-none absolute inset-0 ${styles.far} ${className}`} style={style}>
      <div data-depth={depth} className="absolute inset-0">{children}</div>
    </Piece>
  );
}

// Chapter 0. The beach before sunrise. Scrolling flies the camera over the dune.
export default function Dawn() {
  return (
    <DawnStage className={styles.dawn} data-chapter="Dawn" data-clock="7:00 AM">
      <Image
        src={`${scenery}/dawn-sky.webp`}
        alt=""
        fill
        loading="eager"
        fetchPriority="low"
        sizes="100vw"
        quality={65}
        className="object-cover object-bottom"
      />
      <Layer depth={5} keys={[[0, {}], [0.6, { s: 1.22, y: -5 }]]}>
        <div className={styles.box}>
          <Image src={`${scenery}/dawn-clouds.webp`} alt="" width={2560} height={900} sizes={wide} loading="eager" fetchPriority="low" quality={60} className="absolute bottom-[48%] w-full" />
        </div>
      </Layer>

      {/* Night hangs over the top of the sky and lifts as the sun comes up. */}
      <Piece aria-hidden="true" keys={[[0, {}], [0.34, { o: 0.45 }]]} className="absolute inset-x-0 top-0 h-[72%] bg-gradient-to-b from-[#071426] via-[#123052]/55 to-transparent" />

      <Layer depth={9} keys={[[0, {}], [0.6, { s: 1.55, y: 2 }]]} className="z-[2]">
        <div className={styles.box}>
          <Image src={`${scenery}/ocean.webp`} alt="" width={2560} height={916} sizes={wide} loading="eager" fetchPriority="low" quality={60} className="absolute top-[52%] w-full" />
        </div>
      </Layer>

      {/* The copy wrapper makes no stacking context, so the headline can sit behind
          the dune while the quote buttons sit in front of it. */}
      <div className={`relative flex min-h-[100svh] flex-col items-center justify-between px-5 pb-6 pt-[5.5rem] text-center md:pb-10 md:pt-[6.25rem] ${styles.copy}`}>
        <Piece keys={[[0, {}], [0.02, {}], [0.3, { y: -80, s: 1.25 }]]} narrowKeys={[[0, {}], [0.02, {}], [0.27, { y: -78, s: 1.15 }]]} className="relative z-[3] mt-[4svh] origin-bottom md:mt-0">
          <p className="eyebrow flex items-center justify-center gap-3 text-white">
            <span className="h-px w-8 bg-current" /> Vacation rental experts <span className="h-px w-8 bg-current" />
          </p>
          <h1 className={`display-title mt-2 md:mt-3 ${styles.headline}`}>
            Volusia County&apos;s{' '}
            <span className="block"><em className="text-diva-pink-300">#1</em> vacation rental{' '}</span>
            cleaning service
          </h1>
        </Piece>

        <Piece keys={[[0, {}], [0.035, {}], [0.42, { y: -110 }]]} className="relative z-[10] w-full max-w-3xl">
          <p className="text-balance text-base font-medium leading-relaxed md:text-xl">
            Guaranteed guest-ready properties in <span className="whitespace-nowrap">2–4 hours.</span>
          </p>
          <p className="mt-1 flex flex-wrap items-center justify-center gap-x-2 text-sm text-slate-100 [&_a]:inline-flex [&_a]:min-h-8 [&_a]:items-center [&_a]:underline [&_a]:decoration-diva-pink-300/70 [&_a]:underline-offset-4 hover:[&_a]:decoration-white">
            <Link href="/services/vacation-rental-turnover" prefetch={false}>Photo-verified<span className="sr-only sm:not-sr-only">&nbsp;after every turnover</span></Link>
            <span aria-hidden>·</span>
            <Link href="/services/property-management" prefetch={false}>Monthly owner reports</Link>
          </p>
          <div id="hero-actions" className="mx-auto mt-3 flex max-w-sm flex-col items-stretch gap-2 sm:max-w-none sm:flex-row sm:items-start sm:justify-center sm:gap-4 md:mt-5">
            <div className="text-center">
              <a href="#contact" className="quote-link w-full">
                Get a free quote <ArrowRight size={18} aria-hidden />
              </a>
              <p className="mt-1.5 text-xs text-slate-100">Quote back within 24 hours</p>
            </div>
            <a href="tel:+13863015775" className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-white/60 bg-[#0b1d33]/70 px-5 font-semibold hover:bg-[#0b1d33]">
              <Phone size={17} aria-hidden /> Call (386) 301-5775
            </a>
          </div>
          <a href="#portfolio" className="mt-1 inline-flex min-h-11 items-center gap-2.5 whitespace-nowrap text-[0.8rem] text-slate-100 hover:text-white md:mt-4 md:gap-3 md:text-sm">
            <span className="relative block size-9 shrink-0 -rotate-6 overflow-hidden border-2 border-white bg-white md:size-12">
              <Image src="/images/swan_divas.jpg" alt="Folded towel swans on a freshly made bed beside the balcony of a Volusia County rental" fill sizes="48px" quality={70} className="object-cover object-[center_70%]" />
            </span>
            Real Volusia County turnover · see the prints <ArrowRight size={16} aria-hidden />
          </a>
        </Piece>
      </div>

      <Layer depth={20} keys={[[0, {}], [0.2, { s: 1.22, y: 5 }], [0.56, { s: 2.7, y: 42 }]]} className="z-[5]">
        <div className={styles.box}>
          <Image src={`${scenery}/lighthouse.webp`} alt="" width={188} height={700} sizes="120px" loading="eager" fetchPriority="low" className="absolute bottom-[24%] left-[55.5%] h-[30%] w-auto md:bottom-[23%] md:left-[14.5%] md:h-[42%]" />
          <Image src={`${scenery}/dune.webp`} alt="" width={2560} height={960} sizes={wide} preload fetchPriority="high" quality={60} className="absolute -bottom-[6%] w-full" />
          <Perch size={0.62} className={`bottom-[37%] left-[31.2%] max-md:hidden ${styles.palm}`} />
          <Perch size={0.62} className="bottom-[46%] left-[46.5%] md:hidden" />
        </div>
      </Layer>

      {/* The sun is not on the sand yet. This also carries the quote buttons. */}
      <Piece aria-hidden="true" keys={[[0, {}], [0.4, { o: 0.25 }]]} className="pointer-events-none absolute inset-x-0 bottom-0 z-[6] h-[50%] bg-gradient-to-t from-[#071426]/95 via-[#0b1d33]/60 to-transparent" />

      <Layer depth={34} keys={[[0, {}], [0.16, { x: -7, s: 1.2, r: -3 }], [0.46, { x: -58, s: 2.3, r: -16 }]]} className={`z-[1] md:z-[7] ${styles.palm}`} style={{ transformOrigin: '0% 40%' }}>
        <Image src={`${scenery}/palm-left.webp`} alt="" width={1123} height={1200} sizes="(max-width: 767px) 52vw, 33vw" loading="eager" fetchPriority="low" quality={60} className="absolute -left-[41vw] top-[14%] w-[56vw] md:-left-[9vw] md:top-[2%] md:w-[30vw]" />
      </Layer>
      <Layer depth={42} keys={[[0, {}], [0.14, { x: 8, s: 1.2, r: 3 }], [0.42, { x: 60, s: 2.4, r: 18 }]]} className={`z-[1] md:z-[7] ${styles.palm}`} style={{ transformOrigin: '100% 40%' }}>
        <Image src={`${scenery}/palm-right.webp`} alt="" width={1064} height={1200} sizes="(max-width: 767px) 52vw, 33vw" loading="eager" fetchPriority="low" quality={60} className="absolute -right-[30vw] top-[20%] w-[54vw] md:-right-[10vw] md:top-[4%] md:w-[31vw]" />
      </Layer>

      <Layer depth={60} keys={[[0, {}], [0.2, { s: 1.7, y: 6 }], [0.4, { s: 3.4, y: 78 }]]} className="z-[8]" style={{ transformOrigin: '50% 60%' }}>
        <div className={styles.box}>
          <Image src={`${scenery}/seaoats-fore.webp`} alt="" width={2560} height={789} sizes={wide} loading="lazy" quality={60} className="absolute -bottom-[42%] w-full md:-bottom-[40%]" />
        </div>
      </Layer>

      {/* Dark strip for the untinted header. */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 z-[8] h-32 bg-gradient-to-b from-[#030a14] from-40% to-transparent" />

      {[['wide', 'hidden md:block'], ['narrow', 'md:hidden']].map(([size, show]) => (
        <Piece
          key={size}
          aria-hidden="true"
          data-hero-butterfly=""
          keys={approach(HOVER[size])}
          className={`pointer-events-none absolute z-[9] ${show} ${styles.star}`}
          style={{ left: `${HOVER[size].x}%`, top: `${HOVER[size].y}%` }}
        >
          <div style={{ transform: `translate(-50%, -50%) rotate(${HOVER[size].tilt}deg)` }}>
            <div className={styles.hover}>
              <Butterfly state="rest" size={`min(${HOVER[size].vw}vw, ${HOVER[size].svh}svh)`} />
            </div>
          </div>
        </Piece>
      ))}
    </DawnStage>
  );
}
