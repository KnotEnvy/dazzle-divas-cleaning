import Image from 'next/image';
import { Scene, Piece } from '../motion/Scene';
import Perch from '../butterfly/Perch';
import Reveal from '../motion/Reveal';
import { FLIGHT } from '../inner-local/intensity';
import { findTown } from '../inner-local/towns';
import keepNames from '../inner-local/keepNames';
import { photo } from '../inner-local/photos';

// Server component: pages pass lucide icons in `highlights`.
// City pages get two of our own photos beside the text. Other pages (About)
// have no town, so the text simply runs without them.

function Highlights({ items }) {
  return (
    <ul className="grid gap-x-10 border-t border-slate-300 sm:grid-cols-2 lg:grid-cols-4">
      {items.map(({ icon: Icon, label, detail }) => (
        <li key={label} className="flex gap-4 border-b border-slate-200 py-5 lg:block lg:border-b-0 lg:py-7">
          {Icon && <Icon size={24} strokeWidth={1.6} className="mt-0.5 flex-none text-diva-pink-700" aria-hidden />}
          <div className="lg:mt-4">
            <p className="font-semibold text-slate-900">{label}</p>
            {detail && <p className="mt-1 text-sm leading-relaxed text-slate-600">{detail}</p>}
          </div>
        </li>
      ))}
    </ul>
  );
}

// Two of our own rooms behind a sliding glass door: the second photo glides over
// the first as you scroll, and stops where the two sit side by side.
function SlidingDoor({ town }) {
  const [room, door] = town.rooms.map(photo);
  return (
    <div className="relative">
      <div className="relative h-[92vw] max-h-[78svh] overflow-hidden bg-slate-200 md:h-[46vw]">
        <Piece
          keys={[[0.34, { x: 18 }], [0.64, { x: 0, e: 'io' }]]}
          narrowKeys={[[0.42, { x: 18 }], [0.62, { x: 0, e: 'io' }]]}
          className="absolute inset-y-0 -left-[18%] w-full"
        >
          <Image
            src={room.src}
            alt={room.alt}
            fill
            quality={65}
            sizes="(max-width: 767px) 125vw, 100vw"
            className="object-cover"
            style={{ objectPosition: room.position }}
          />
        </Piece>
        <Piece
          keys={[[0.34, { x: 36 }], [0.64, { x: 0, e: 'io' }]]}
          narrowKeys={[[0.42, { x: 38 }], [0.62, { x: 0, e: 'io' }]]}
          className="absolute inset-y-0 right-0 w-[47%] overflow-hidden border-l-[6px] border-white md:w-[42%] md:border-l-[10px]"
        >
          <Piece
            keys={[[0.34, { x: FLIGHT ? -16 : -8 }], [0.64, { x: 0, e: 'io' }]]}
            narrowKeys={[[0.42, { x: -10 }], [0.62, { x: 0, e: 'io' }]]}
            className="absolute -right-[38%] bottom-0 left-0 top-0"
          >
            <Image
              src={door.src}
              alt={door.alt}
              fill
              quality={65}
              sizes="(max-width: 767px) 125vw, 62vw"
              className="object-cover"
              style={{ objectPosition: door.position }}
            />
          </Piece>
        </Piece>
      </div>
      <Perch size={1.15} className="-top-5 left-[78%] md:left-[58%]" />
      <p className="container mx-auto mt-3 px-6 text-sm text-slate-600">Two rooms from our own Volusia County turnovers.</p>
    </div>
  );
}

export default function LocalContext({ eyebrow, title, body, highlights, town: slug }) {
  const town = findTown(slug, title);
  return (
    <Scene mode="view" className="overflow-hidden bg-white pb-12 pt-16 md:pt-24 lg:pb-16 lg:pt-28">
      <div className="container mx-auto grid gap-x-16 px-6 lg:grid-cols-[5fr_7fr]">
        <div>
          {eyebrow && <span className="eyebrow">{eyebrow}</span>}
          <h2 className="section-title mt-3 max-w-lg text-slate-900">{keepNames(title)}</h2>
        </div>
        <div className="mt-7 max-w-2xl space-y-5 text-lg leading-relaxed text-slate-700 lg:mt-8">
          {body.map((para, i) => <p key={i}>{para}</p>)}
        </div>
      </div>
      {town && <div className="mt-14 lg:mt-20"><SlidingDoor town={town} /></div>}
      {highlights?.length > 0 && (
        <Reveal direction="none" className="container mx-auto mt-12 px-6 lg:mt-14">
          <Highlights items={highlights} />
        </Reveal>
      )}
    </Scene>
  );
}
