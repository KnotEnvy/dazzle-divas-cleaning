import { Scene, Piece } from '../motion/Scene';
import Perch from '../butterfly/Perch';
import SectionIntro from '../inner/SectionIntro';
import Cutout from '../inner/Cutout';
import { tune } from '../inner/intensity';

// Server component: takes lucide icons as props, so it must NOT be 'use client'.
// Used on /pricing (policy, price factors) and /about (standards).
const COLUMNS = {
  2: 'md:grid-cols-2',
  3: 'md:grid-cols-2 lg:grid-cols-3',
  4: 'md:grid-cols-2 lg:grid-cols-4',
};

/**
 * Ruled points under a heading, with one object leaning in from the top corner.
 * tone="dark" is the night version. art: any inner/Cutout name.
 */
export default function InfoGrid({ id, eyebrow, title, lead, items, footer, tone = 'light', columns = 3, art }) {
  const dark = tone === 'dark';
  const headingId = id ? `${id}-heading` : undefined;
  const object = art || (dark ? 'clean-lamp' : columns === 4 ? 'clean-squeegee' : 'clean-duster');

  return (
    <section
      id={id}
      aria-labelledby={headingId}
      className={dark ? 'bg-slate-900 text-white' : 'bg-diva-sand-100'}
    >
      <Scene as="div" mode="view" stageClassName="overflow-hidden py-20 md:py-28">
        <Piece
          keys={tune([[0.05, { y: -22, r: 16 }], [0.45, { y: 0, r: 0, e: 'out' }], [1, { y: -8, r: -5 }]])}
          narrowKeys={[[0.05, { y: -8, r: 14 }], [0.3, { y: 0, r: 0, e: 'out' }]]}
          className={`absolute ${dark ? '-right-6 top-8 w-28 md:right-[7%] md:top-12 md:w-44' : '-right-8 -top-6 w-32 md:right-[6%] md:w-56'}`}
        >
          <Cutout name={object} sizes="(min-width: 768px) 14rem, 8rem" />
        </Piece>
        <div className="container relative mx-auto px-6">
          <SectionIntro id={headingId} eyebrow={eyebrow} title={title} lead={lead} dark={dark} className="mb-12 max-w-3xl pr-16 md:mb-16 md:pr-56 lg:pr-0" />
          <ul className={`grid grid-cols-1 gap-x-10 ${COLUMNS[columns] || COLUMNS[3]}`}>
            {items.map((item) => {
              const Icon = item.icon;
              return (
                <li key={item.title} className={`relative flex gap-4 border-t py-7 lg:block ${dark ? 'border-white/25' : 'border-slate-900/20'}`}>
                  <Perch size={0.8} className="right-4 top-0" />
                  {Icon && <Icon size={26} strokeWidth={1.5} aria-hidden className={`shrink-0 ${dark ? 'text-diva-gold-200' : 'text-diva-pink-700'}`} />}
                  <div className="lg:mt-5">
                    <h3 className={`font-display text-2xl leading-tight ${dark ? 'text-white' : 'text-slate-900'}`}>{item.title}</h3>
                    <p className={`mt-2 leading-relaxed ${dark ? 'text-white/80' : 'text-slate-700'}`}>{item.body}</p>
                  </div>
                </li>
              );
            })}
          </ul>
          {footer && <p className={`mt-8 max-w-3xl text-lg leading-relaxed ${dark ? 'text-white/85' : 'text-slate-700'}`}>{footer}</p>}
        </div>
      </Scene>
    </section>
  );
}
