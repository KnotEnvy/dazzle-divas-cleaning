import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, MapPin } from 'lucide-react';
import { Scene, Piece } from '../motion/Scene';
import Perch from '../butterfly/Perch';
import SectionIntro from '../inner/SectionIntro';
import { tune } from '../inner/intensity';
import { linkPhoto } from '../inner/subjects';

// Server component. Featured cities are tall photo doors to their pages.
// others: a name (plain text), or { name, href } once that city has a page.
export default function WhereWeWork({ id, eyebrow, title, lead, featured, others, othersLabel = 'Also serving' }) {
  const headingId = id ? `${id}-heading` : undefined;

  return (
    <section id={id} aria-labelledby={headingId} className="overflow-hidden bg-white py-20 md:py-28">
      <div className="container mx-auto px-6">
        <SectionIntro id={headingId} eyebrow={eyebrow} title={title} lead={lead} />

        <Scene as="div" mode="view">
          <ul className="grid gap-5 md:grid-cols-3">
            {featured.map((city, i) => {
              const view = linkPhoto(city.href);
              return (
                <li key={city.href} className="relative h-96 overflow-hidden bg-slate-900 md:h-[32rem]">
                  <Piece keys={tune([[0, { x: 2 - i * 2, y: -4, s: 1.16 }], [1, { x: 0, y: 4, s: 1.08 }]])} className="absolute inset-0">
                    <Image
                      src={view.src}
                      alt={view.alt}
                      fill
                      quality={65}
                      sizes={`(min-width: 768px) ${view.wide ? 62 : 33}vw, 100vw`}
                      className="object-cover"
                      style={{ objectPosition: view.objectPosition }}
                    />
                  </Piece>
                  <Perch size={1} className="right-10 top-12" />
                  <Link
                    href={city.href}
                    className="group absolute inset-0 flex flex-col justify-end bg-gradient-to-t from-slate-900 from-10% via-slate-900/75 via-40% to-transparent to-75% p-6 text-white focus-visible:outline focus-visible:outline-4 focus-visible:-outline-offset-4 focus-visible:outline-white md:p-7"
                  >
                    <h3 className="font-display text-3xl leading-tight">{city.name}</h3>
                    <p className="mt-2 leading-relaxed text-white/90">{city.description}</p>
                    <span className="mt-4 inline-flex items-center gap-2 font-semibold">
                      {city.cta}
                      <ArrowRight size={17} aria-hidden className="transition-transform group-hover:translate-x-1" />
                    </span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </Scene>

        {others?.length > 0 && (
          <div className="mt-12 flex flex-wrap items-center gap-x-8 gap-y-2 border-t border-slate-300 pt-6">
            <p className="text-sm font-semibold text-slate-600">{othersLabel}</p>
            <ul className="flex flex-wrap gap-x-8">
              {others.map((city) => {
                const { name, href } = typeof city === 'string' ? { name: city } : city;
                const label = <><MapPin size={18} strokeWidth={1.5} aria-hidden className="shrink-0 text-diva-pink-700" />{name}</>;
                const look = 'inline-flex min-h-11 items-center gap-2 font-display text-xl text-slate-900';
                return (
                  <li key={name}>
                    {href ? <Link href={href} className={`${look} underline decoration-diva-pink-300 underline-offset-4 hover:text-diva-pink-700`}>{label}</Link> : <span className={look}>{label}</span>}
                  </li>
                );
              })}
            </ul>
          </div>
        )}
      </div>
    </section>
  );
}
