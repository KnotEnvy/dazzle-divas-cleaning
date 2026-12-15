import Image from 'next/image';
import { Piece } from '../../components/motion/Scene';
import Perch from '../../components/butterfly/Perch';
import ParadeScene from './ParadeScene';
import WarmImages from './WarmImages';
import styles from './parade.module.css';

// Back row first. x is % of the stage away from each one's spot in the group photo.
// perch is [left %, top %, [from, to]]: where the butterfly rides, and when.
// The small crab sprints through early, then has to run back in for the picture.
const MARCHERS = [
  { name: 'swans', src: 'real-swans.webp', size: [1000, 623], sizes: '(min-width: 768px) 38vw, 70vw', waddle: '7,2.4,3', perch: [37, 0, [0, 0.46]],
    keys: [[0, { x: -92 }], [0.47, { x: 0 }]],
    narrowKeys: [[0, { x: -90 }], [0.06, { x: -90 }], [0.34, { x: 0, e: 'out' }]] },
  { name: 'elephant', src: 'real-elephant.webp', size: [1000, 811], sizes: '(min-width: 768px) 38vw, 64vw', waddle: '9,3,2.5', perch: [62, 3, [0.46, 0.94]],
    keys: [[0, { x: -58 }], [0.33, { x: -58 }], [0.61, { x: 0 }]],
    narrowKeys: [[0, { x: -130 }], [0.3, { x: -130 }], [0.6, { x: 0, e: 'out' }]] },
  { name: 'heart', src: 'real-swans-heart.webp', size: [1000, 429], sizes: '(min-width: 768px) 40vw, 66vw', waddle: '6,2,3',
    keys: [[0, { x: -78 }], [0.13, { x: -78 }], [0.5, { x: 0 }]],
    narrowKeys: [[0, { x: -110 }], [0.14, { x: -110 }], [0.46, { x: 0, e: 'out' }]] },
  { name: 'crabBig', src: 'real-crab-big.webp', size: [1000, 374], sizes: '(min-width: 768px) 36vw, 74vw', waddle: '16,4,7',
    keys: [[0, { x: -78 }], [0.22, { x: -78 }], [0.55, { x: 0, e: 'out' }]],
    narrowKeys: [[0, { x: -100 }], [0.2, { x: -100 }], [0.5, { x: 0, e: 'out' }]] },
  { name: 'crabSmall', src: 'real-crab-small.webp', size: [1000, 526], sizes: '(min-width: 768px) 22vw, 40vw', waddle: '20,6,12',
    keys: [[0, { x: -44 }], [0.43, { x: -44 }], [0.64, { x: 0, e: 'out' }]],
    narrowKeys: [[0, { x: -100 }], [0.26, { x: -100 }], [0.56, { x: 0, e: 'out' }]] },
  { name: 'crabSolo', src: 'real-crab-solo.webp', size: [1000, 507], sizes: '(min-width: 768px) 42vw, 46vw', waddle: '34,7,16',
    keys: [[0, { x: -130, s: 1.75, y: 6 }], [0.08, { x: -130 }], [0.36, { x: 50 }], [0.37, { x: 34, s: 1, y: 0 }], [0.6, { x: 34 }], [0.69, { x: 0, e: 'back' }]],
    narrowKeys: [[0, { x: -110 }], [0.18, { x: -110 }], [0.4, { x: 70 }], [0.6, { x: 70 }], [0.69, { x: 0, e: 'back' }]] },
];

const WORDS = [
  { text: 'Swans.', className: 'text-white', from: 0.1 },
  { text: 'Crabs.', className: 'text-diva-cyan-300', from: 0.22 },
  { text: 'One elephant.', className: 'text-diva-gold-300', from: 0.34 },
  { text: 'Hold still.', className: 'text-diva-pink-400', from: 0.56 },
];

// Chapter 4. Real towel work walks one way, the type runs the other. Then everyone
// stops for a photograph, and the photograph carries the story into the tunnel.
export default function Parade() {
  return (
    <ParadeScene
      length={4.8}
      narrowWhen="(max-width: 767.98px) and (orientation: portrait)"
      aria-labelledby="parade-heading"
      data-chapter="The towel parade"
      data-clock="2:00 PM"
      className={styles.parade}
      stageClassName={styles.stage}
    >
      <WarmImages />
      <Piece
        className={styles.print}
        keys={[[0, {}], [0.785, {}], [0.87, { s: 0.4, r: -5, y: -3, e: 'io' }], [0.93, { s: 0.38, r: -3, y: -3 }], [0.995, { s: 0.015, r: 40, y: 0, e: 'in' }], [1, { s: 0.01, o: 0 }]]}
        narrowKeys={[[0, {}], [0.785, {}], [0.87, { s: 0.62, r: -5, y: -4, e: 'io' }], [0.93, { s: 0.6, r: -3, y: -4 }], [0.995, { s: 0.015, r: 40, y: 0, e: 'in' }], [1, { s: 0.01, o: 0 }]]}
      >
        <div aria-hidden="true" className={styles.paper}>
          <span className="pull-quote italic">Nobody moved.</span>
        </div>
        <div className={styles.picture}>
          <div aria-hidden="true" className={styles.floor} />
          <Piece
            as="h2"
            id="parade-heading"
            className={`display-title ${styles.type}`}
            keys={[[0, { x: 405 }], [0.02, { x: 405 }], [0.64, { x: 0, e: 'linear' }]]}
            narrowKeys={[[0, {}], [1, {}]]}
          >
            {WORDS.map(({ text, className, from }) => (
              <Piece
                as="span"
                key={text}
                className={`${styles.word} ${className}`}
                keys={[[0, {}], [1, {}]]}
                narrowKeys={[[0, { x: 130 }], [from, { x: 130 }], [from + 0.14, { x: 0, e: 'out' }]]}
              >
                {text}{' '}
              </Piece>
            ))}
          </Piece>
          <p className={styles.note}>Photos of our own towel work, cut out and set loose.</p>
          <div aria-hidden="true">
            {MARCHERS.map(({ name, src, size, sizes, waddle, perch, keys, narrowKeys }) => (
              <Piece key={name} keys={keys} narrowKeys={narrowKeys} className={`${styles.marcher} ${styles[name]}`}>
                <span className={styles.ground} />
                <div data-waddle={waddle} className={styles.walk}>
                  <Image src={`/images/story/pieces/${src}`} alt="" width={size[0]} height={size[1]} sizes={sizes} quality={70} loading="lazy" className="h-auto w-full" />
                  {perch && (
                    <Piece className="absolute" style={{ left: `${perch[0]}%`, top: `${perch[1]}%` }} keys={[[0, { o: 0 }], [perch[2][0], { o: 0 }], [perch[2][0] + 0.005, { o: 1 }], [perch[2][1], { o: 1 }], [perch[2][1] + 0.005, { o: 0 }]]}>
                      <Perch size={1.1} />
                    </Piece>
                  )}
                </div>
              </Piece>
            ))}
          </div>
          <Piece aria-hidden="true" className={styles.flash} keys={[[0, { o: 0 }], [0.765, { o: 0 }], [0.78, { o: 1 }], [0.81, { o: 0 }]]} />
        </div>
      </Piece>
    </ParadeScene>
  );
}
