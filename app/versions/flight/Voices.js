import { ArrowRight, Star } from 'lucide-react';
import { testimonials } from '../../components/home/TestimonialsSection';
import { Piece, Scene } from '../../components/motion/Scene';
import Butterfly from '../../components/butterfly/Butterfly';
import Perch from '../../components/butterfly/Perch';
import Glide from './Glide';
import styles from './Voices.module.css';

const by = (name) => testimonials.find((review) => review.name === name);
const flown = ['Darnell Hatcher', 'Delaney W', 'KBS', 'Jeff Thompson'].map(by);
const rest = testimonials.filter((review) => !flown.includes(review));
const scale = { 'Darnell Hatcher': styles.quote, 'Jeff Thompson': styles.huge };

// Each review comes up from far away, holds for most of its turn, then passes the
// lens on one side while the next arrives on the other.
function flight(i, count, narrow) {
  const turn = 1 / count;
  const a = i * turn;
  const side = i % 2 ? 1 : -1;
  const far = narrow ? { x: -side * 16, y: 8, z: -1500, ry: -side * 16, o: 0 } : { x: -side * 26, y: 6, z: -2200, ry: -side * 26, o: 0 };
  const past = narrow ? { x: side * 92, y: -7, z: 300, ry: side * 22, o: 0.2 } : { x: side * 78, y: -9, z: 460, ry: side * 30, o: 0.2 };
  const here = { x: 0, y: 0, z: 0, ry: 0, o: 1 };
  return [
    ...(i ? [[0, far], [a - turn * 0.08, far], [a + turn * 0.16, { ...here, z: -24, e: 'out' }]] : [[0, { ...here, z: -24 }]]),
    ...(i < count - 1
      ? [[a + turn * 0.72, { ...here, z: 24 }], [a + turn * 0.98, { ...past, e: 'in' }], [a + turn, { o: 0 }]]
      : [[1, { ...here, z: 24 }]]),
  ];
}

// A mascot crosses the lens at each change of voice: [size, position, keys]
const crossing = (at, from, mid, to) => [[0, { ...from, s: 0.4 }], [at - 0.07, {}], [at - 0.005, { ...mid, s: 2.1, e: 'linear' }], [at + 0.055, { ...to, s: 5, e: 'linear' }]];
const passing = [
  ['9rem', 'left-[42%] top-[46%]', crossing(0.25, { x: 70, y: 60, r: -50 }, { x: 4, y: 6, r: -62 }, { x: -110, y: -60, r: -74 })],
  ['8rem', 'left-[44%] top-[44%]', crossing(0.5, { x: -70, y: 64, r: 50 }, { x: -4, y: 4, r: 60 }, { x: 110, y: -66, r: 70 })],
  ['8.5rem', 'left-[42%] top-[46%]', crossing(0.75, { x: 64, y: 66, r: -40 }, { x: 6, y: 4, r: -52 }, { x: -104, y: -70, r: -66 })],
];

function Stars({ rating }) {
  return (
    <span className="inline-flex gap-1 text-diva-gold-400">
      <span className="sr-only">{rating} out of 5 stars</span>
      {Array.from({ length: rating }, (_, i) => <Star key={i} size={18} className="fill-current" aria-hidden />)}
    </span>
  );
}

function Review({ review, className }) {
  const { name, role, text, rating, source } = review;
  return (
    <figure className="relative">
      <Perch size={0.9} className="right-8 top-0" />
      <Stars rating={rating} />
      <blockquote className={`font-display mt-4 text-diva-pink-50 ${className}`}>&ldquo;{text}&rdquo;</blockquote>
      <figcaption className="mt-5 text-base text-diva-pink-100 md:mt-7 md:text-lg">
        <span className="font-semibold text-white">{name}</span> · {role}
        {source === 'google' && role !== 'Google review' && ' · Google review'}
      </figcaption>
    </figure>
  );
}

export default function Voices() {
  return (
    <section id="testimonials" data-chapter="Voices" data-clock="3:40 PM" className={`text-white ${styles.night}`}>
      <div className="container mx-auto px-6 pb-4 pt-24 md:pt-40">
        <h2 className="display-title max-w-[16ch]">What vacation rental owners say about us</h2>
        <p className="mt-5 max-w-2xl text-lead text-diva-pink-100">
          Real reviews from property managers, hosts, and guests across Volusia County.
        </p>
        <a href="/reviews" className="mt-3 inline-flex min-h-11 items-center gap-3 font-semibold hover:underline">
          <span className="inline-flex gap-1 text-diva-gold-400" aria-hidden="true">
            {Array.from({ length: 5 }, (_, i) => <Star key={i} size={18} className="fill-current" />)}
          </span>
          5.0 on Google
        </a>
      </div>

      <Glide as="div" length={flown.length} damping={9} stageClassName={styles.stage}>
        {flown.map((review, i) => (
          <Piece key={review.name} keys={flight(i, flown.length)} narrowKeys={flight(i, flown.length, true)} className={styles.slot}>
            <div className={styles.review}>
              <Review review={review} className={scale[review.name] ?? styles.medium} />
            </div>
          </Piece>
        ))}
        {passing.map(([size, place, keys]) => (
          <Piece key={size} keys={keys} aria-hidden="true" className={`pointer-events-none absolute ${place} ${styles.passing}`}>
            <Butterfly state="fly" size={size} />
          </Piece>
        ))}
      </Glide>

      <Scene as="div" mode="view" className="container mx-auto px-6 py-16 md:py-28" stageClassName="grid gap-x-16 gap-y-12 md:grid-cols-2 md:gap-y-24 lg:gap-x-28">
        {rest.map((review, i) => (
          <Piece
            key={review.name}
            keys={[[0, { y: i % 2 ? 26 : 5 }], [1, { y: i % 2 ? -14 : -5 }]]}
            narrowKeys={[[0, {}], [1, {}]]}
            className={i % 2 ? 'md:mt-24' : ''}
          >
            <Review review={review} className="text-xl leading-snug md:text-[1.7rem]" />
          </Piece>
        ))}
      </Scene>

      <div className="container mx-auto flex flex-wrap items-end justify-between gap-x-10 gap-y-8 px-6 pb-24 pt-4 md:pb-36">
        <div>
          <p className="mb-4 max-w-md font-display text-2xl leading-snug md:text-3xl">Ready to join the hosts we clean for across Volusia County?</p>
          <a href="#contact" className="inline-flex min-h-12 items-center justify-center rounded-full bg-white px-7 py-3 font-semibold text-diva-pink-800 transition-colors hover:bg-diva-pink-50">Get a free quote</a>
        </div>
        {/* Plain anchors avoid prefetching the cross-origin Google redirects. */}
        <div className="flex flex-wrap gap-x-7 font-semibold">
          <a href="/reviews" className="inline-flex min-h-11 items-center gap-2 hover:underline">
            <Star size={16} className="fill-current text-diva-gold-400" aria-hidden /> Read all our Google reviews
          </a>
          <a href="/review" className="inline-flex min-h-11 items-center gap-2 hover:underline">
            Leave us a review <ArrowRight size={16} aria-hidden />
          </a>
        </div>
      </div>
    </section>
  );
}
