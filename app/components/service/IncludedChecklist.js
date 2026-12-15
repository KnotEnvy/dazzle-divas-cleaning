import Image from 'next/image';
import { Check } from 'lucide-react';
import { Scene, Piece } from '../motion/Scene';
import Perch from '../butterfly/Perch';
import SectionIntro from '../inner/SectionIntro';
import Cutout from '../inner/Cutout';
import { perVersion, tune } from '../inner/intensity';
import { photo, roomPhoto, sectionSubject } from '../inner/subjects';

/**
 * A tall real photo holds still beside the list while a tool works its way down it.
 * Columns named after a room show that room. subject: see inner/subjects.js.
 */
export default function IncludedChecklist({ eyebrow, title, subtitle, categories, subject }) {
  const words = [title, subtitle, ...categories.flatMap((c) => [c.name, ...c.items])];
  const art = sectionSubject(subject, words);
  const room = photo(art.room);

  return (
    <section className="bg-diva-sand-100 py-20 md:py-28">
      <Scene as="div" mode="view" className="container mx-auto px-6" stageClassName="lg:grid lg:grid-cols-12 lg:gap-16">
        <div className="relative mb-14 lg:order-last lg:col-span-5 lg:mb-0">
          <div className="relative lg:sticky lg:top-28">
            <div className="relative -mr-6 aspect-[4/3] overflow-hidden bg-slate-200 lg:mr-0 lg:aspect-[4/5] lg:max-h-[calc(100svh-9rem)] lg:w-full">
              <Piece keys={tune([[0, { y: -2, s: 1.12 }], [1, { y: 2, s: 1.02 }]])} className="absolute inset-0">
                <Image
                  src={room.src}
                  alt={room.alt}
                  fill
                  quality={70}
                  sizes="(min-width: 1024px) 60vw, 100vw"
                  className="object-cover"
                  style={{ objectPosition: room.objectPosition }}
                />
              </Piece>
            </div>
            <Piece
              keys={[[0.15, { y: -24, r: perVersion(-14, -26) }], [0.5, { y: 0, r: 4, e: 'io' }], [0.85, { y: 8, r: perVersion(-6, -14), e: 'io' }]]}
              narrowKeys={[[0.05, { x: 22, r: 18 }], [0.3, { x: 0, r: -4, e: 'out' }]]}
              className="absolute -bottom-10 left-[4%] w-[26%] max-w-36 lg:-left-[14%] lg:bottom-[6%] lg:w-[36%] lg:max-w-52"
            >
              <Cutout name={art.tool} sizes="(min-width: 1024px) 13rem, 9rem" />
            </Piece>
          </div>
        </div>

        <div className="lg:col-span-7">
          <SectionIntro eyebrow={eyebrow} title={title} lead={subtitle} className="mb-10" />
          <div className="grid gap-x-10 sm:grid-cols-2">
            {categories.map((category) => {
              const Icon = category.icon;
              const view = roomPhoto(category.name);
              return (
                <div key={category.name} className="relative border-t border-slate-900/20 py-8">
                  <Perch size={0.8} className="right-4 top-0" />
                  <div className="flex items-center gap-4">
                    {view ? (
                      <div className="relative size-16 shrink-0 overflow-hidden rounded-full bg-slate-200">
                        <Image src={view.src} alt="" fill quality={60} sizes="6rem" className="object-cover" style={{ objectPosition: view.objectPosition }} />
                      </div>
                    ) : (
                      Icon && <Icon size={26} strokeWidth={1.5} aria-hidden className="shrink-0 text-diva-pink-700" />
                    )}
                    <h3 className="font-display text-2xl leading-tight text-slate-900">{category.name}</h3>
                  </div>
                  <ul className="mt-5 space-y-2.5">
                    {category.items.map((item) => (
                      <li key={item} className="flex items-start gap-2.5 leading-snug text-slate-700">
                        <Check size={17} aria-hidden className="mt-0.5 shrink-0 text-diva-pink-600" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>
        </div>
      </Scene>
    </section>
  );
}
