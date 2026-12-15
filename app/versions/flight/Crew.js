import Image from 'next/image';
import { Heart, ShieldCheck, Star, Zap } from 'lucide-react';
import Perch from '../../components/butterfly/Perch';
import { Piece, Scene } from '../../components/motion/Scene';
import CrewStage from './CrewStage';
import styles from './acts.module.css';

// Lines from "What every turnover covers" on the vacation rental turnover page.
const tools = [
  { name: 'clean-spray', ratio: [405, 900], room: 'Kitchen', line: 'Counters, stove, microwave wiped' },
  { name: 'clean-brush', ratio: [900, 693], room: 'Bathrooms', line: 'Toilets, showers, tubs scrubbed' },
  { name: 'clean-bucket', ratio: [743, 900], room: 'Living & outdoor', line: 'Floors vacuumed & mopped' },
  { name: 'clean-duster', ratio: [551, 900], room: 'Living & outdoor', line: 'Dust & surface wipe-down' },
];

// Soap bubbles near the lens. `rise` is how many screens each one climbs.
const bubbles = [
  { name: 'bubble-1', rise: 1.5, place: 'bottom-[-4%] left-[-15vw] z-[1] w-[46vw] md:left-[-5vw] md:w-[24vw]' },
  { name: 'bubble-2', rise: 0.7, place: 'top-[30%] right-[7vw] w-[10vw] max-md:hidden' },
  { name: 'bubble-3', rise: 2.3, place: 'top-[70%] right-[-13vw] z-[4] w-[38vw] md:right-[-4vw] md:w-[15vw]' },
];

const trust = [
  [Star, '5.0 stars'],
  [ShieldCheck, <>Licensed &amp; insured</>],
  [Zap, 'Same-day service'],
  [Heart, '98% guest satisfaction'],
];

function Sink({ when }) {
  return (
    <figure className={styles.sinkPhoto}>
      <Image
        src={when === 'Before' ? '/images/dirtySink_divas.jpg' : '/images/cleanSink_divas.jpg'}
        alt={`Kitchen sink ${when.toLowerCase()} Dazzle Divas turnover`}
        fill
        quality={70}
        sizes="(max-width: 767px) 110vw, 100vw"
        className={when === 'Before' ? styles.dirty : styles.clean}
      />
      <figcaption className={`font-display ${styles.sinkLabel}`}>{when}</figcaption>
    </figure>
  );
}

// Chapter 2, 11:30 AM. Four tools, one real sink, one wipe. Then the proof.
export default function Crew() {
  return (
    <section data-chapter="The crew" data-clock="11:30 AM" aria-labelledby="crew-title">
      <CrewStage className={styles.crew}>
        <div className={styles.crewStage}>
          <div data-crew="title" className={styles.crewTitle}>
            <p className="text-lead text-sky-100">11:30 AM</p>
            <h2 id="crew-title" className={`display-title ${styles.crewType}`}>The crew walks in.</h2>
          </div>

          {bubbles.map(({ name, rise, place }) => (
            <div key={name} data-crew="bubble" data-rise={rise} aria-hidden="true" className={`${styles.bubble} ${place}`}>
              <Image src={`/images/story/pieces/${name}.webp`} alt="" width={500} height={500} sizes="(max-width: 767px) 50vw, 24vw" quality={60} className="h-auto w-full" />
            </div>
          ))}

          <ul className={styles.ring}>
            {tools.map(({ name, ratio, room, line }) => (
              <li key={name} className={styles.ringItem}>
                <div data-crew="tool" aria-hidden="true" className={styles.tool}>
                  <Image src={`/images/story/pieces/${name}.webp`} alt="" width={ratio[0]} height={ratio[1]} sizes="(max-width: 767px) 50vw, 26vw" quality={70} className="h-full w-auto object-contain" />
                </div>
                <p data-crew="line" className={styles.ringLine}>
                  <span className="block text-base text-sky-200 md:text-xl">{room}</span>
                  <span className={`font-display ${styles.ringType}`}>{line}</span>
                </p>
              </li>
            ))}
          </ul>

          <div data-crew="hub" className={styles.sink}>
            <Sink when="Before" />
            <div data-crew="clip" className={styles.clip}>
              <div data-crew="clean" className={styles.unclip}><Sink when="After" /></div>
            </div>
            <Perch size={0.9} className="left-[97%] top-[1%]" />
          </div>

          <div data-crew="blade" aria-hidden="true" className={styles.blade}>
            <Image src="/images/story/pieces/clean-squeegee.webp" alt="" width={841} height={900} sizes="(max-width: 767px) 120vw, 70vw" quality={75} className={styles.bladeArt} />
          </div>

          <p data-crew="caption" className={styles.sinkNote}>Real turnover, Volusia County — before and after.</p>
        </div>
      </CrewStage>

      <Scene as="div" mode="view" className="overflow-hidden bg-diva-sand-100 text-slate-900">
        <div className="container mx-auto px-6">
          <ul className="grid grid-cols-2 gap-3 border-b border-diva-sand-200 py-5 text-sm font-medium text-slate-600 md:flex md:justify-between md:py-7 md:text-base">
            {trust.map(([Icon, text], i) => (
              <li key={i} className="inline-flex items-center gap-2">
                <Icon className="shrink-0 text-diva-pink-700" size={18} aria-hidden /> {text}
              </li>
            ))}
          </ul>
        </div>

        <div className="relative pb-14 pt-8 md:pb-28 md:pt-16">
          <Piece
            as="p"
            keys={[[0, { x: -16 }], [0.5, { x: 0, e: 'out' }], [1, { x: 3 }]]}
            className="relative whitespace-nowrap pl-5 text-diva-pink-700 md:pl-[3vw]"
          >
            <span className={`stat-number ${styles.huge}`}>550+</span>
            <span className="eyebrow mt-2 block text-sm md:text-base">properties cleaned a year</span>
            <Perch size={1.5} className="left-[min(58vw,62rem)] top-[4%]" />
          </Piece>
          <Piece
            keys={[[0, { y: 16 }], [0.5, { y: 0, e: 'out' }]]}
            narrowKeys={[[0, { y: 5 }], [0.45, { y: 0, e: 'out' }]]}
            className="container relative mx-auto mt-8 px-6 md:-mt-[2.5vw] md:pl-[42%]"
          >
            <blockquote className="pull-quote text-3xl italic leading-snug md:text-5xl md:leading-[1.14]">
              &ldquo;From new construction to ultra luxury they have come through for me as a property manager.&rdquo;
            </blockquote>
            <p className="mt-5 text-base text-slate-600">
              Darnell Hatcher, Property Manager ·{' '}
              <a href="/reviews" className="inline-flex min-h-11 items-center whitespace-nowrap font-medium text-diva-pink-700 underline-offset-4 hover:underline">Google review</a>
            </p>
            <div className="mt-6 border-t border-diva-sand-200 pt-5 text-base text-slate-600 sm:flex sm:flex-wrap sm:items-baseline sm:gap-x-8">
              <p><span className="stat-number text-4xl text-slate-900">2–4 hr</span> average turnover</p>
              <p>Available today · Emergency turnovers available</p>
            </div>
          </Piece>
        </div>
      </Scene>
    </section>
  );
}
