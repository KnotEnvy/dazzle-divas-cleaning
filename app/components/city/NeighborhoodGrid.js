import Image from 'next/image';
import { Scene, Piece } from '../motion/Scene';
import Perch from '../butterfly/Perch';
import { boost } from '../inner-local/intensity';
import { findTown } from '../inner-local/towns';
import keepNames from '../inner-local/keepNames';
import { photo } from '../inner-local/photos';

// Street names set large, with a stack of our own photos dealt beside them.

// The left prints come up from the middle of the pile, never across the words beside it.
const DEALT = [
  { place: 'left-[4%] top-[2%] rotate-[-7deg]', from: { x: 12, y: 16, r: -40 } },
  { place: 'right-[2%] top-[10%] rotate-[5deg]', from: { x: 34, y: -10, r: 36 } },
  { place: 'left-[0%] top-[43%] rotate-[4deg]', from: { x: 14, y: 12, r: 30 } },
  { place: 'right-[5%] top-[49%] rotate-[-4deg]', from: { x: 30, y: 34, r: -34 } },
];

function Pile({ ids }) {
  return (
    <div className="relative mx-auto aspect-[1/1.13] w-full max-w-[34rem]">
      {ids.map((id, i) => {
        const { src, alt, position } = photo(id);
        const { place, from } = DEALT[i];
        const at = 0.1 + i * 0.07;
        return (
          <div key={id} className={`absolute w-[54%] ${place}`}>
            <Piece
              keys={boost([[at, from], [at + 0.17, { x: 0, y: 0, r: 0, e: 'out' }]])}
              narrowKeys={[[at * 0.7, { ...from, y: 0 }], [at * 0.7 + 0.15, { x: 0, r: 0, e: 'out' }]]}
              className="bg-white p-2 pb-7 shadow-[0_18px_40px_-16px_rgb(15_23_42/0.5)] md:p-2.5 md:pb-9"
            >
              <div className="relative aspect-square overflow-hidden bg-slate-100">
                <Image
                  src={src}
                  alt={alt}
                  fill
                  sizes="(max-width: 1023px) 52vw, 300px"
                  className="object-cover"
                  style={{ objectPosition: position }}
                />
              </div>
            </Piece>
          </div>
        );
      })}
      <Perch size={1.1} className="left-[50%] top-[0%]" />
    </div>
  );
}

export default function NeighborhoodGrid({ eyebrow, title, subtitle, neighborhoods, town: slug }) {
  const town = findTown(slug, title);
  return (
    <Scene mode="view" className="overflow-hidden bg-diva-sand-50 py-16 md:py-24 lg:py-28">
      <div className="container mx-auto grid gap-12 px-6 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,1fr)] lg:items-center lg:gap-20">
        <div>
          {eyebrow && <span className="eyebrow">{eyebrow}</span>}
          <h2 className="section-title mt-3 text-slate-900">{keepNames(title)}</h2>
          {subtitle && <p className="mt-4 max-w-xl text-lg leading-relaxed text-slate-700">{subtitle}</p>}
          <ul className="mt-8 border-t border-diva-sand-200 md:mt-10">
            {neighborhoods.map((name) => (
              <li key={name} className="border-b border-diva-sand-200 py-2.5 font-display text-[1.45rem] leading-snug text-slate-900 md:py-3 md:text-3xl">
                {name}
              </li>
            ))}
          </ul>
        </div>
        {town && (
          <div>
            <Pile ids={town.pile} />
            <p className="mt-6 text-center text-sm text-slate-600">More of our own work around Volusia County.</p>
          </div>
        )}
      </div>
    </Scene>
  );
}
