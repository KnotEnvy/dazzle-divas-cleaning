import Image from 'next/image';
import { Scene, Piece } from '../motion/Scene';
import Perch from '../butterfly/Perch';
import SectionIntro from '../inner/SectionIntro';
import { tune } from '../inner/intensity';
import { photo, sectionSubject } from '../inner/subjects';

const TILT = [-9, 6, -4, 8];

/**
 * The service pages' signature moment: four real photos arrive as one pile of
 * prints and are dealt out, one to each step.
 *
 * photos:  optional [{ src, alt, objectPosition }], one per step.
 * subject: optional key from inner/subjects.js when the words alone do not say it.
 */
export default function ProcessSteps({ eyebrow, title, subtitle, steps, photos, subject }) {
  const words = [title, subtitle, ...steps.flatMap((step) => [step.title, step.description])];
  const prints = photos || sectionSubject(subject, words).steps.map((id) => photo(id));
  const middle = (steps.length - 1) / 2;

  return (
    <section className="overflow-hidden bg-white py-20 md:py-28">
      <div className="container mx-auto px-6">
        <SectionIntro eyebrow={eyebrow} title={title} lead={subtitle} />
        {/* The prints are only dealt sideways once the steps stand in one row. */}
        <Scene as="div" mode="view" narrowWhen="(max-width: 1023.98px)">
          <ol className="grid gap-10 lg:grid-cols-4 lg:gap-7">
            {steps.map((step, i) => {
              const Icon = step.icon;
              const print = prints[i % prints.length];
              return (
                <li key={step.title} className="relative grid grid-cols-[8.5rem_1fr] items-start gap-5 sm:grid-cols-[14rem_1fr] lg:block" style={{ zIndex: steps.length - i }}>
                  <Piece
                    keys={[
                      [0.1 + i * 0.025, { x: ((middle - i) * 100) / steps.length, y: -2, r: TILT[i % 4] }],
                      [0.36 + i * 0.03, { x: 0, y: 0, r: 0, e: 'io' }],
                    ]}
                    narrowKeys={tune([
                      [0.04 + i * 0.12, { x: -46, r: TILT[i % 4] * 2 }],
                      [0.24 + i * 0.12, { x: 0, r: i % 2 ? 2 : -2, e: 'out' }],
                    ])}
                    className="relative border-[6px] border-white bg-white shadow-xl lg:border-[10px]"
                  >
                    <div className="relative aspect-square overflow-hidden bg-slate-200 lg:aspect-[4/5]">
                      <Image
                        src={print.src}
                        alt={print.alt}
                        fill
                        quality={65}
                        sizes="(min-width: 1024px) 38vw, (min-width: 640px) 18rem, 11rem"
                        className="object-cover"
                        style={{ objectPosition: print.objectPosition }}
                      />
                    </div>
                    <Perch size={0.9} className="left-1/2 top-0 lg:left-auto lg:right-3" />
                  </Piece>
                  <div className="lg:mt-6">
                    <p className="flex items-center gap-2 text-sm font-semibold text-diva-pink-700">
                      {Icon && <Icon size={18} aria-hidden />}
                      Step {i + 1}
                    </p>
                    <h3 className="mt-2 font-display text-2xl leading-tight text-slate-900">{step.title}</h3>
                    <p className="mt-2 leading-relaxed text-slate-600">{step.description}</p>
                  </div>
                </li>
              );
            })}
          </ol>
        </Scene>
      </div>
    </section>
  );
}
