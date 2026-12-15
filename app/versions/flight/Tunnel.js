import Image from 'next/image';
import { Piece } from '../../components/motion/Scene';
import Perch from '../../components/butterfly/Perch';
import TunnelScene from './TunnelScene';
import WarmImages from './WarmImages';
import styles from './tunnel.module.css';

const photo = (name) => `/images/gallery/turnover-${name}.jpg`;

// In flight order. `wide` photographs are left out on phones.
const FRAMES = [
  ['03-living-room'], ['06-kitchen'], ['04-bedroom', 'wide'], ['26-living-room'], ['23-bedroom'],
  ['14-living-room', 'wide'], ['05-bedroom'], ['19-living-room'], ['07-kitchen', 'wide'], ['16-living-room'],
  ['11-bedroom', 'wide'], ['20-living-room'], ['22-bedroom', 'wide'], ['38-kitchen'], ['01-bedroom'],
];

// The prints that land at the end, above the polaroid table.
const PRINTS = [
  ['01-bedroom', 'a', 0.815, -24], ['26-living-room', 'd', 0.84, 28], ['06-kitchen', 'b', 0.865, 30],
  ['03-living-room', 'c', 0.89, -18], ['23-bedroom', 'e', 0.91, 26], ['19-living-room', 'f', 0.925, -20],
];

// Chapter 5. A flight through the company's own turnover photographs, out into daylight,
// where they come down as prints. GallerySection picks up from there.
export default function Tunnel() {
  return (
    <TunnelScene
      length={4.6}
      aria-labelledby="tunnel-heading"
      data-chapter="Photo-verified"
      data-clock="2:30 PM"
      className={styles.tunnel}
      stageClassName={styles.stage}
    >
      <WarmImages />
      <div aria-hidden="true" className={styles.flight}>
        {FRAMES.map(([name, only], i) => (
          <div key={name} data-frame={only || 'all'} className={`${styles.frame} ${only ? styles.wide : ''}`} style={{ zIndex: FRAMES.length - i }}>
            <Image src={photo(name)} alt="" fill sizes="(min-width: 768px) 42vw, 80vw" quality={65} loading="lazy" className="object-cover" />
          </div>
        ))}
      </div>
      <div aria-hidden="true" className={styles.dark} />
      <Piece aria-hidden="true" className={styles.daylight} keys={[[0, { s: 0, r: -14, o: 0 }], [0.665, { s: 0.01, o: 0 }], [0.69, { s: 0.04, o: 1 }], [0.82, { s: 1.15, r: 0, e: 'in' }]]} />

      <Piece className={styles.copy} keys={[[0, { o: 0, s: 0.7 }], [0.23, { o: 0 }], [0.31, { o: 1, s: 1, e: 'out' }], [0.61, { o: 1, s: 1 }], [0.67, { o: 0, s: 1.14, e: 'in' }]]}>
        <Perch size={1.5} className="-top-12 left-1/2 md:-top-16" />
        <h2 id="tunnel-heading" className="display-title"><span className="whitespace-nowrap">Photo-verified</span> after every turnover</h2>
        <p className="mt-5 text-balance text-base md:text-xl">Every room in here is one we turned over. The prints are on the table next.</p>
      </Piece>

      <div aria-hidden="true" className={styles.prints}>
        {PRINTS.map(([name, slot, at, spin]) => (
          <Piece
            key={name}
            className={`${styles.landed} ${styles[slot]}`}
            keys={[[0, { o: 0, s: 2.3, r: spin, y: -22 }], [at, { o: 0, s: 2.3 }], [at + 0.014, { o: 1, s: 1.9, y: -15 }], [at + 0.06, { o: 1, s: 1, r: 0, y: 0, e: 'out' }]]}
          >
            <div className="relative aspect-square">
              <Image src={photo(name)} alt="" fill sizes="(min-width: 768px) 42vw, 80vw" quality={65} loading="lazy" className="object-cover" />
            </div>
          </Piece>
        ))}
        <Piece className={styles.rest} keys={[[0, { o: 0 }], [0.68, { o: 0 }], [0.69, { o: 1 }]]}><Perch size={2} /></Piece>
      </div>
    </TunnelScene>
  );
}
