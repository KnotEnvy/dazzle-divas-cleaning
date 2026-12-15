import Image from 'next/image';
import { Scene, Piece } from '../motion/Scene';
import { tune } from '../inner/intensity';
import { photo } from '../inner/subjects';

// Alternating tall and wide frames give the rows an uneven, hand-laid rhythm.
const SHAPES = ['aspect-[3/4]', 'aspect-[3/2]', 'aspect-square', 'aspect-[4/3]'];
const MORE = ['turnover-01', 'turnover-04', 'turnover-12', 'turnover-23', 'turnover-32', 'turnover-40', 'turnover-13', 'turnover-36'].map((id) => photo(id));

function Row({ photos, shift, keys, narrowKeys, className = '' }) {
  return (
    <Piece keys={keys} narrowKeys={narrowKeys} className={`flex w-max gap-3 md:gap-5 ${className}`}>
      {photos.map((item, i) => (
        <div key={item.src} className={`relative h-44 shrink-0 overflow-hidden bg-slate-200 md:h-72 xl:h-80 ${SHAPES[(i + shift) % SHAPES.length]}`}>
          <Image
            src={item.src}
            alt={item.alt}
            fill
            quality={65}
            sizes="(min-width: 1280px) 30rem, (min-width: 768px) 27rem, 17rem"
            className="object-cover"
            style={{ objectPosition: item.objectPosition }}
          />
        </div>
      ))}
    </Piece>
  );
}

/**
 * The about page's signature moment: two rows of the company's own job photos
 * slide past each other as the visitor scrolls. They only move with the scroll.
 * No heading on purpose: it is a visual break, labelled for assistive tech.
 */
export default function PhotoStrip({ label, photos, caption, more = MORE }) {
  const all = [...photos, ...more];
  const half = Math.ceil(all.length / 2);

  return (
    <section aria-label={label} className="bg-diva-sand-100 py-16 md:py-24">
      <Scene as="div" mode="view" stageClassName="overflow-hidden">
        <figure>
          <Row photos={all.slice(0, half)} shift={0} keys={tune([[0, { x: 10 }], [1, { x: -12 }]])} narrowKeys={tune([[0, { x: 8 }], [1, { x: -90 }]])} className="ml-[-4vw]" />
          <Row photos={all.slice(half)} shift={1} keys={tune([[0, { x: -14 }], [1, { x: 6 }]])} narrowKeys={tune([[0, { x: -80 }], [1, { x: 4 }]])} className="ml-[-10vw] mt-3 md:mt-5" />
          {caption && <figcaption className="container mx-auto mt-6 px-6 text-slate-700">{caption}</figcaption>}
        </figure>
      </Scene>
    </section>
  );
}
