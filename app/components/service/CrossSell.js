import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { Scene, Piece } from '../motion/Scene';
import Perch from '../butterfly/Perch';
import { tune } from '../inner/intensity';
import { linkPhoto } from '../inner/subjects';

// Neighbouring cards rise at different speeds and meet on one line.
const LAG = [9, 20, 13];

/** Where to go next. Each link is a door: a real photo of what is behind it. */
export default function CrossSell({ title, items }) {
  return (
    <section className="overflow-hidden bg-diva-sand-100 py-20 md:py-28">
      <div className="container mx-auto px-6">
        {title && <h2 className="section-title mb-10 max-w-3xl text-slate-900 md:mb-14">{title}</h2>}
        <Scene as="div" mode="view">
          <ul className="grid gap-x-8 gap-y-10 md:grid-cols-2 lg:grid-cols-3 lg:gap-y-16">
            {items.map((item, i) => {
              const Icon = item.icon;
              const view = item.photo || linkPhoto(item.href);
              return (
                <Piece as="li" key={item.href} keys={tune([[0.05, { y: LAG[i % 3] }], [0.45, { y: 0, e: 'out' }]])} narrowKeys={[[0, {}]]}>
                  <Perch size={0.9} className="left-14 top-0 md:left-auto md:right-8" />
                  <Link href={item.href} className="group relative grid grid-cols-[6.5rem_1fr] gap-x-5 md:block">
                    {view && (
                      <div className="relative row-span-3 aspect-[4/5] overflow-hidden bg-slate-200 md:aspect-[3/2]">
                        <Image
                          src={view.src}
                          alt=""
                          fill
                          quality={65}
                          sizes="(min-width: 1024px) 30vw, (min-width: 768px) 46vw, 11rem"
                          className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                          style={{ objectPosition: view.objectPosition }}
                        />
                      </div>
                    )}
                    <div className={view ? '' : 'col-span-2'}>
                      <h3 className="flex items-start justify-between gap-3 font-display text-2xl leading-tight text-slate-900 group-hover:text-diva-pink-700 md:mt-5">
                        {item.title}
                        {Icon && <Icon size={22} strokeWidth={1.5} aria-hidden className="mt-1 hidden shrink-0 text-diva-pink-700 md:block" />}
                      </h3>
                      <p className="mt-2 leading-relaxed text-slate-600">{item.description}</p>
                      <span className="mt-3 inline-flex items-center gap-1.5 font-semibold text-diva-pink-700">
                        Learn more
                        <ArrowRight size={16} aria-hidden className="transition-transform group-hover:translate-x-1" />
                      </span>
                    </div>
                  </Link>
                </Piece>
              );
            })}
          </ul>
        </Scene>
      </div>
    </section>
  );
}
