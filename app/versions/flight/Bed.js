import Image from 'next/image';
import { Piece } from '../../components/motion/Scene';
import Perch from '../../components/butterfly/Perch';
import { ROOM_CHECKLISTS } from '../../components/gallery/galleryData';
import BedScene from './BedScene';
import WarmImages from './WarmImages';
import styles from './bed.module.css';

const PIECES = '/images/story/pieces';
const [LINENS, PILLOWS] = ROOM_CHECKLISTS.Bedroom;

function Cutout({ src, width, height, sizes }) {
  return <Image src={`${PIECES}/${src}`} alt="" width={width} height={height} sizes={sizes} loading="lazy" quality={70} className="h-auto w-full" />;
}

// Chapter 3. The sheet film fills the screen. "Bare." stands behind the bed, the sheet
// covers it, and when the sheet comes down the word has changed.
export default function Bed() {
  return (
    <div className={styles.bed}>
      <BedScene
        length={4}
        aria-labelledby="bed-heading"
        data-chapter="The bed"
        data-clock="1:00 PM"
        className={styles.scene}
        stageClassName={styles.stage}
        filmClassName={styles.film}
        behind={
          <div aria-hidden="true" className={`display-title ${styles.words}`}>
            <Piece as="span" className={styles.bare} keys={[[0, { y: 0 }], [0.3, { y: 8 }], [0.4, { o: 1 }], [0.41, { o: 0 }]]} narrowKeys={[[0, { y: 0 }], [0.3, { y: -7 }], [0.4, { o: 1 }], [0.41, { o: 0 }]]}>Bare.</Piece>
            <Piece as="span" className={styles.made} keys={[[0, { o: 0, y: 34 }], [0.4, { o: 0 }], [0.41, { o: 1 }], [0.52, { y: 34 }], [0.72, { y: 0, e: 'out' }]]}>Made.</Piece>
          </div>
        }
      >
        <WarmImages />

        <Piece
          className={styles.line}
          keys={[[0, { o: 0, y: 9, s: 0.94 }], [0.31, { o: 0 }], [0.37, { o: 1, y: 0, s: 1, e: 'out' }], [0.49, { o: 1, y: 0 }], [0.55, { o: 0, y: 22, e: 'in' }]]}
        >
          <Perch size={1.3} className={styles.overLine} />
          <h2 id="bed-heading" className="display-title">First, the sheet goes up.</h2>
          <p className="mt-5 text-lg text-slate-700 md:text-2xl">{LINENS}</p>
        </Piece>

        <Piece aria-hidden="true" className={styles.wall} keys={[[0, { o: 1 }], [0.2, { o: 1 }], [0.22, { o: 0 }]]}><Perch size={1.2} /></Piece>

        <div aria-hidden="true">
          <Piece className={`${styles.shadow} ${styles.pillowShadow}`} keys={[[0, { o: 0, s: 0.5 }], [0.65, { o: 0 }], [0.76, { o: 1, s: 1, e: 'out' }]]} />
          <Piece className={`${styles.prop} ${styles.pillowBack}`} keys={[[0, { x: 90, y: -50, r: 130, s: 1.5, o: 0 }], [0.6, { o: 0 }], [0.61, { o: 1 }], [0.71, { x: 0, y: 2.5, r: -5, s: 1, e: 'out' }], [0.74, { y: 0, r: 0, e: 'out' }]]}>
            <Cutout src="clean-pillow-white.webp" width={900} height={749} sizes="(min-width: 768px) 30vw, 56vw" />
          </Piece>
          <Piece className={`${styles.prop} ${styles.pillowFront}`} keys={[[0, { x: 70, y: 70, r: -160, s: 1.9, o: 0 }], [0.64, { o: 0 }], [0.65, { o: 1 }], [0.75, { x: 0, y: 2, r: 6, s: 1, e: 'out' }], [0.78, { y: 0, r: 0, e: 'out' }]]}>
            <Cutout src="clean-pillow-navy.webp" width={900} height={881} sizes="(min-width: 768px) 22vw, 42vw" />
            <Perch size={0.95} className="left-[56%] top-[-3%]" />
          </Piece>
          <Piece className={`${styles.shadow} ${styles.swanShadow}`} keys={[[0, { o: 0, s: 0.5 }], [0.76, { o: 0 }], [0.85, { o: 1, s: 1, e: 'out' }]]} />
          <Piece className={`${styles.prop} ${styles.swans}`} keys={[[0, { y: -110, r: -9, o: 1 }], [0.73, { y: -110, r: -9 }], [0.86, { y: 0, r: 0, e: 'back' }]]}>
            <Cutout src="real-swans.webp" width={1000} height={623} sizes="(min-width: 768px) 46vw, 88vw" />
          </Piece>
        </div>

        <div className={styles.notes}>
          <Piece as="p" keys={[[0, { o: 0, y: 4 }], [0.74, { o: 0 }], [0.79, { o: 1, y: 0, e: 'out' }]]}>{PILLOWS}</Piece>
          <Piece as="p" className="font-semibold" keys={[[0, { o: 0, y: 4 }], [0.84, { o: 0 }], [0.89, { o: 1, y: 0, e: 'out' }]]}>The towel swans come down last</Piece>
        </div>
      </BedScene>
      {/* The sheet hangs over the edge, so scrolling on looks like lifting it off the parade. */}
      <svg aria-hidden="true" viewBox="0 0 1440 110" preserveAspectRatio="none" className={styles.hem}>
        <defs>
          <linearGradient id="bed-hem" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#dedddb" /><stop offset="0.72" stopColor="#efeeec" /><stop offset="1" stopColor="#cfcecb" />
          </linearGradient>
        </defs>
        <path d="M0 0H1440V62C1380 96 1330 100 1268 70C1200 40 1150 58 1092 84C1020 114 962 104 900 72C842 44 790 50 728 80C660 112 596 108 534 74C474 42 420 52 356 84C292 112 232 102 172 72C112 44 58 48 0 78Z" fill="url(#bed-hem)" />
        <path d="M172 72C176 46 170 22 178 0M534 74C530 48 540 24 534 0M900 72C904 44 896 22 902 0M1268 70C1264 44 1272 20 1268 0" fill="none" stroke="#bdbbb7" strokeOpacity="0.6" strokeWidth="5" />
      </svg>
    </div>
  );
}
