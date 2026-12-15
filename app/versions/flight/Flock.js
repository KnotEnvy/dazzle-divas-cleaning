import { ShieldCheck, Star, Zap } from 'lucide-react';
import { Piece } from '../../components/motion/Scene';
import Perch from '../../components/butterfly/Perch';
import FlockFigures from './FlockFigures';
import styles from './Flock.module.css';

const captions = [
  {
    figure: '550+',
    text: 'properties cleaned a year',
    keys: [[0, { y: 4, o: 0 }], [0.06, {}], [0.14, { y: 0, o: 1, e: 'out' }], [0.29, {}], [0.35, { y: -4, o: 0, e: 'in' }]],
  },
  {
    figure: '98%',
    text: 'guest satisfaction',
    keys: [[0, { y: 4, o: 0 }], [0.38, {}], [0.46, { y: 0, o: 1, e: 'out' }], [0.6, {}], [0.66, { y: -4, o: 0, e: 'in' }]],
  },
  {
    figure: '2–4 hr',
    text: 'average turnover',
    note: 'Available today · Emergency turnovers available',
    keys: [[0, { y: 4, o: 0 }], [0.69, {}], [0.77, { y: 0, o: 1, e: 'out' }]],
  },
];

const facts = [
  [Star, '5.0 stars'],
  [ShieldCheck, 'Licensed & insured'],
  [Zap, 'Same-day service'],
];

// The proof figures, spelled out by the flock. Copy moved here from ProofSection.
export default function Flock() {
  return (
    <section data-chapter="The flock" data-clock="2:45 PM" aria-labelledby="flock-heading">
      <FlockFigures figures={captions.map((c) => c.figure)} narrowFigures={['550+', '98%', '2–4\nhr']}>
        <h2 id="flock-heading" className={`font-display text-2xl text-slate-900 md:text-4xl ${styles.heading}`}>
          A year of days like this one
        </h2>
        <div data-figure-box="" aria-hidden="true" className={`stat-number ${styles.box}`} />
        <div className={styles.captions}>
          {captions.map(({ figure, text, note, keys }) => (
            <Piece key={figure} keys={keys} className={styles.caption}>
              <p className="text-balance text-2xl text-slate-900 md:text-4xl">
                <span className={`stat-number ${styles.number}`}>{figure}</span>{' '}
                <span className="font-display">{text}</span>
              </p>
              {note && <p className="mt-3 text-base text-slate-700 md:text-lg">{note}</p>}
            </Piece>
          ))}
        </div>
      </FlockFigures>

      <div className="relative bg-diva-sand-100 pb-20 pt-8 md:pb-32 md:pt-12">
        <div className="container relative mx-auto px-6">
          <Perch size={1.1} className="right-8 top-0 lg:right-16 lg:top-10" />
          <blockquote className="pull-quote max-w-[20ch] text-[2.4rem] italic leading-[1.08] tracking-tight text-slate-900 sm:text-6xl lg:text-[5.6rem]">
            &ldquo;From new construction to ultra luxury they have come through for me as a property manager.&rdquo;
          </blockquote>
          <div className="mt-8 flex flex-wrap items-center justify-between gap-x-12 gap-y-6 md:mt-14">
            <p className="text-base text-slate-700">
              Darnell Hatcher, Property Manager ·{' '}
              <a href="/reviews" className="inline-flex min-h-11 items-center whitespace-nowrap font-semibold text-diva-pink-700 hover:underline">Google review</a>
            </p>
            <ul className="flex flex-wrap gap-x-8 gap-y-3 text-base font-medium text-slate-700">
              {facts.map(([Icon, label]) => (
                <li key={label} className="inline-flex items-center gap-2">
                  <Icon className="shrink-0 text-diva-pink-700" size={18} aria-hidden /> {label}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
