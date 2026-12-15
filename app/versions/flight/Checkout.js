import Image from 'next/image';
import Butterfly from '../../components/butterfly/Butterfly';
import Perch from '../../components/butterfly/Perch';
import { Piece } from '../../components/motion/Scene';
import CheckoutStage from './CheckoutStage';
import { GUST, reaches } from './gustPath';
import styles from './acts.module.css';

// What the guests left, hanging where the iris found it. x and y are the centre
// in % of the stage and w the width in vw; z is depth in px. `from` is the pose
// deep in the scene before it drifts up to its place. `n` is the phone layout.
const mess = [
  { name: 'mess-sheet', ratio: [900, 865], x: 91, y: 24, w: 27, z: -160, spin: [-16, 9], lift: -46, n: { x: 81, y: 23, w: 50 } },
  { name: 'mess-cups', ratio: [900, 781], x: 68, y: 45, w: 15, z: 130, spin: [24, -8], lift: -62, n: { x: 19, y: 23, w: 30 } },
  { name: 'mess-beach-towel', ratio: [900, 870], x: 53, y: 88, w: 20, z: 60, spin: [-22, 6], lift: -30, n: { x: 20, y: 77, w: 43 } },
  { name: 'mess-pizza-box', ratio: [900, 839], x: 77, y: 76, w: 25, z: 190, spin: [10, -5], lift: -54, perch: true, n: { x: 74, y: 73, w: 52 } },
  { name: 'mess-flipflops', ratio: [900, 895], x: 95, y: 60, w: 14, z: 20, spin: [-30, 12], lift: -70, n: { x: 96, y: 52, w: 27 } },
  { name: 'mess-sand', ratio: [900, 491], x: 27, y: 101, w: 30, z: 100, spin: [5, -3], lift: -24, wideOnly: true },
  { name: 'shell-1', ratio: [468, 500], x: 44, y: 13, w: 6, z: -60, spin: [40, -14], lift: -34, wideOnly: true },
];

function flight({ z, spin: [far, near], lift }, x, y) {
  const go = reaches(x - 24);
  const away = 150 - x;
  return [
    // Far off and bunched near the middle while the iris opens.
    [0, { x: (50 - x) * 0.82, y: (48 - y) * 0.8, z: -1500, r: far * 2.4, ry: far }],
    [0.3, { x: 0, y: 2, z, r: near, ry: far * 0.5, e: 'out' }],
    // Weightless drift while the words are read.
    [go, { y: -2, z: z + 46, r: near * 0.2, ry: far * -0.35 }],
    // The front arrives: a shove, then gone toward the lens.
    [go + 0.035, { x: 7, y: lift * 0.12, z: z + 110, r: near * 0.2 + 26, ry: 24 }],
    [go + 0.15, { x: away, y: lift, z: z + 420, r: near * 0.2 + 210, ry: -70, e: 'in' }],
  ];
}

// The type goes too, a line at a time.
const line = (x) => [
  [0, { s: 0.92 }],
  [0.32, { s: 1, e: 'out' }],
  [reaches(x), {}],
  [reaches(x) + 0.16, { x: 64, r: 9, y: -8, o: 0.2, e: 'in' }],
];

// Chapter 1, 11:00 AM. The guests are gone and everything hangs in mid-air.
export default function Checkout() {
  return (
    <CheckoutStage className={styles.checkout} data-chapter="Checkout" data-clock="11:00 AM" aria-labelledby="checkout-title">
      <div className={styles.messStage}>
        <div className={styles.shout}>
          <p className={styles.shoutTime}>11:00 AM, checkout</p>
          <h2 id="checkout-title" className={`display-title ${styles.shoutType}`}>
            <Piece as="span" keys={line(14)} className="origin-left">They had{' '}</Piece>
            <Piece as="span" keys={line(18)} className="origin-left">a great{' '}</Piece>
            <Piece as="span" keys={line(22)} className="origin-left">time.</Piece>
          </h2>
        </div>

        {/* The gust carries the next chapter's colour across the screen. */}
        <Piece aria-hidden="true" keys={[[0, { x: -135 }], [GUST[0], {}], [GUST[1], { x: 0 }]]} narrowKeys={[[0, { x: -150 }], [GUST[0], {}], [GUST[1], { x: 0 }]]} className={styles.front}>
          <svg viewBox="0 0 100 100" preserveAspectRatio="none" className={styles.frontEdge}>
            <path d="M0,0 L52,0 C88,10 96,24 70,36 C56,43 62,50 84,56 C104,64 88,82 48,86 C30,89 24,95 26,100 L0,100 Z" fill="#22d3ee" opacity="0.55" />
            <path d="M0,0 L30,0 C66,10 76,24 50,36 C36,43 44,50 64,57 C84,65 68,80 32,85 C14,88 8,95 10,100 L0,100 Z" fill="#0f2b47" />
          </svg>
        </Piece>

        <ul aria-hidden="true" className={styles.mess}>
          {mess.map(({ name, ratio, x, y, w, n, perch, wideOnly, ...move }) => (
            <Piece
              as="li"
              key={name}
              keys={flight(move, x, y)}
              narrowKeys={n && flight({ ...move, z: move.z * 0.4 }, n.x, n.y)}
              className={`${styles.object} ${wideOnly ? 'max-md:hidden' : ''}`}
              style={{ '--x': `${x}%`, '--y': `${y}%`, '--w': `${w}vw`, ...(n && { '--nx': `${n.x}%`, '--ny': `${n.y}%`, '--nw': `${n.w}vw` }) }}
            >
              <div data-depth={Math.round(14 + (move.z + 160) / 7)} className="relative">
                <Image src={`/images/story/pieces/${name}.webp`} alt="" width={ratio[0]} height={ratio[1]} sizes={n ? `(max-width: 767px) ${n.w}vw, ${w}vw` : `${w}vw`} quality={70} className="h-auto w-full" />
                {perch && <Perch size={0.9} className="left-[56%] top-[4%]" />}
              </div>
            </Piece>
          ))}
        </ul>

        <Piece
          aria-hidden="true"
          data-leader=""
          keys={[
            [0, { x: -78, y: 10 }], [0.5, {}],
            [0.56, { x: -34, y: -6, r: 12 }],
            [0.62, { x: -4, y: 20, r: -8 }],
            [0.69, { x: 24, y: -12, r: 16 }],
            [0.76, { x: 56, y: 8, r: 4 }],
            [0.8, { x: 82, y: -14, r: 20 }],
          ]}
          className={styles.leader}
        >
          <div className="rotate-[24deg]"><Butterfly state="rest" size="min(17vw, 30svh)" /></div>
        </Piece>

        <Piece keys={[[0, { x: -10, o: 0 }], [0.77, {}], [0.88, { x: 0, o: 1, e: 'out' }]]} className={styles.due}>
          <p className="text-lead text-sky-100">The last guests left at 11.</p>
          <p className={`display-title ${styles.dueType}`}>Check-in is at 4 PM.</p>
        </Piece>
      </div>
    </CheckoutStage>
  );
}
