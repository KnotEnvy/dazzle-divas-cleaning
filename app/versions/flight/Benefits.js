import Image from 'next/image';
import { getBenefits } from '../../components/home/BenefitsSection';
import { Piece, Scene } from '../../components/motion/Scene';
import Perch from '../../components/butterfly/Perch';
import styles from './Benefits.module.css';

// How each bubble floats up to its place. Offsets are % of the row, so every row
// rises as it enters, the bubbles at their own speed.
const rise = [
  { y: 62, x: -7, r: -24, s: 0.6, by: 0.42, narrow: -16 },
  { y: 112, x: 4, r: 30, s: 0.45, by: 0.48, narrow: 14 },
  { y: 84, x: 8, r: -38, s: 0.75, by: 0.45, narrow: -10 },
  { y: 100, x: -5, r: 34, s: 0.7, by: 0.47, narrow: 16 },
  { y: 60, x: 3, r: -22, s: 0.5, by: 0.42, narrow: -14 },
  { y: 118, x: 6, r: 28, s: 0.6, by: 0.49, narrow: 12 },
];

// Loose bubbles between the lens and the words: [image, classes, keys]
const loose = [
  [1, 'left-[-9%] top-[6%] w-[38vw] md:w-[24vw]', [[0, { y: 46, r: 0 }], [1, { y: -52, r: 70 }]]],
  [3, 'right-[-7%] top-[34%] w-[30vw] md:w-[17vw]', [[0, { y: 70, r: 20 }], [1, { y: -76, r: -50 }]]],
  [2, 'left-[46%] top-[70%] w-[16vw] md:w-[7vw]', [[0, { y: 40, x: -3 }], [0.5, { x: 2 }], [1, { y: -60, x: -2 }]]],
];

export default function Benefits({ lastYear }) {
  const benefits = getBenefits(lastYear);
  const rows = [benefits.slice(0, 3), benefits.slice(3)];
  return (
    <section id="why-choose-us" data-chapter="Guest-ready" data-clock="3:20 PM" className={`relative overflow-hidden py-20 md:py-32 ${styles.field}`}>
      <Scene as="div" mode="view" aria-hidden="true" className="pointer-events-none !absolute inset-0" stageClassName="h-full">
        {loose.map(([n, place, keys]) => (
          <Piece key={n} keys={keys} className={`absolute ${place}`}>
            <Image src={`/images/story/pieces/bubble-${n}.webp`} alt="" width={500} height={500} sizes="(min-width: 768px) 24vw, 38vw" className="h-auto w-full" />
          </Piece>
        ))}
      </Scene>

      <div className="container relative mx-auto px-6">
        <Perch size={1} className="right-10 top-4 md:right-[22%] md:top-10" />
        <h2 className="display-title max-w-[12ch] text-slate-900">Why hosts switch to Dazzle Divas</h2>
        <p className="mt-5 max-w-2xl text-lead text-slate-700">
          We don&apos;t just clean – we create 5-star guest experiences that protect your reviews and increase your bookings.
        </p>
        {rows.map((row, r) => (
          <Scene key={r} as="div" mode="view" className="mt-10 md:mt-16" stageClassName="grid gap-x-8 gap-y-9 sm:grid-cols-3 lg:gap-x-14">
            {row.map(({ figure, title, description, stat }, i) => {
              const index = r * 3 + i;
              const from = rise[index];
              return (
                <div key={title} className="text-center">
                  <Piece
                    keys={[[0, { y: from.y, x: from.x, r: from.r, s: from.s }], [from.by, { y: 0, x: 0, r: 0, s: 1, e: 'out' }], [0.66, {}], [1, { y: -9 - i * 5, r: from.r / -6 }]]}
                    narrowKeys={[[0.12 + i * 0.2, { y: 12, x: from.narrow, r: from.r, s: 0.6 }], [0.34 + i * 0.2, { y: 0, x: 0, r: 0, s: 1, e: 'back' }]]}
                    className={styles.figure}
                  >
                    <Image src={`/images/story/pieces/bubble-${(index % 3) + 1}.webp`} alt="" fill sizes="336px" className="object-contain" />
                    <p className={`stat-number text-slate-900 ${styles.number}`}>{figure}</p>
                  </Piece>
                  <h3 className="mt-3 text-xl sm:mt-5 font-semibold text-slate-900">{title}</h3>
                  <p className="mx-auto mt-2 max-w-sm leading-relaxed text-slate-700">{description}</p>
                  <p className="mt-3 font-semibold text-slate-900">{stat}</p>
                </div>
              );
            })}
          </Scene>
        ))}
      </div>
    </section>
  );
}
