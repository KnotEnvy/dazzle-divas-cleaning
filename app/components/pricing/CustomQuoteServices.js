import { Check, Clock } from 'lucide-react';
import { Scene, Piece } from '../motion/Scene';
import Perch from '../butterfly/Perch';
import SectionIntro from '../inner/SectionIntro';
import Cutout from '../inner/Cutout';
import { tune } from '../inner/intensity';

const OBJECTS = [
  [/deep/i, 'clean-brush'],
  [/eco/i, 'clean-plant'],
  [/move/i, 'clean-keys'],
  [/./, 'clean-mug'],
];

// Server component: takes lucide icons as props, so it must NOT be 'use client'.
// For services with no published price. Each entry states the quote promise
// and lists what drives the price, instead of inventing a number.
export default function CustomQuoteServices({
  id,
  eyebrow,
  title,
  lead,
  services,
  quoteLabel = 'Custom quote within 24 hours',
  factorsLabel = 'Price factors',
}) {
  const headingId = id ? `${id}-heading` : undefined;

  return (
    <section id={id} aria-labelledby={headingId} className="overflow-hidden bg-white py-20 md:py-28">
      <div className="container mx-auto px-6">
        <SectionIntro id={headingId} eyebrow={eyebrow} title={title} lead={lead} />
        <ul className="grid gap-x-16 lg:grid-cols-2">
          {services.map((service, i) => {
            const object = service.art || OBJECTS.find(([test]) => test.test(service.name))[1];
            return (
              <li key={service.name} className="border-t border-slate-300">
                <Scene as="article" mode="view" stageClassName="grid grid-cols-[5.5rem_1fr] gap-x-6 py-10 sm:grid-cols-[10rem_1fr] sm:gap-x-8">
                  {/* Rises inside its own column: the words are on one side, a neighbour on the other. */}
                  <Piece
                    keys={tune([[0.08, { y: 12, r: i % 2 ? 22 : -22 }], [0.35, { y: 0, r: 0, e: 'out' }], [1, { r: i % 2 ? -7 : 7 }]])}
                    className="self-start"
                  >
                    <Cutout name={object} sizes="(min-width: 640px) 10rem, 5.5rem" />
                    <Perch size={0.9} className="left-1/2 top-0" />
                  </Piece>
                  <div>
                    <h3 className="font-display text-2xl leading-tight text-slate-900 md:text-3xl">{service.name}</h3>
                    <p className="mt-3 leading-relaxed text-slate-700">{service.summary}</p>
                    <p className="mt-4 flex items-center gap-2 font-semibold text-diva-pink-700">
                      <Clock size={17} aria-hidden className="shrink-0" />
                      {service.quoteLabel || quoteLabel}
                    </p>
                    <p className="mt-6 text-sm font-semibold text-slate-900">{factorsLabel}</p>
                    <ul className="mt-2 space-y-1.5">
                      {service.factors.map((factor) => (
                        <li key={factor} className="flex items-start gap-2.5 leading-snug text-slate-700">
                          <Check size={17} aria-hidden className="mt-0.5 shrink-0 text-diva-pink-600" />
                          {factor}
                        </li>
                      ))}
                    </ul>
                  </div>
                </Scene>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
