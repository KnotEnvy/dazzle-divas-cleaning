import { Scene, Piece } from '../motion/Scene';
import Perch from '../butterfly/Perch';
import SectionIntro from '../inner/SectionIntro';
import Cutout from '../inner/Cutout';
import { tune } from '../inner/intensity';

// Bottom of the pile first: one pillow a bedroom, and the navy one for the big homes.
const PILLOWS = [
  { name: 'clean-pillow-white', x: '3%', y: '0%', r: 19 },
  { name: 'clean-pillow-white', x: '15%', y: '17%', r: 12, flip: true },
  { name: 'clean-pillow-white', x: '5%', y: '35%', r: 22 },
  { name: 'clean-pillow-navy', x: '24%', y: '50%', r: 9, small: true },
];

// Server component. A real <table> (not cards) so crawlers, screen readers,
// and AI assistants can read each size/price pair as structured data.
// The pricing page's signature moment: the pile grows by a pillow a bedroom.
export default function TurnoverRateTable({ id, eyebrow, title, lead, caption, rows, note }) {
  const headingId = id ? `${id}-heading` : undefined;

  return (
    <section id={id} aria-labelledby={headingId} className="overflow-hidden bg-white py-20 md:py-28">
      <Scene as="div" mode="view" className="container mx-auto px-6" stageClassName="lg:grid lg:grid-cols-12 lg:items-center lg:gap-14">
        <div className="lg:col-span-7">
          <SectionIntro id={headingId} eyebrow={eyebrow} title={title} lead={lead} className="mb-8 md:mb-10" />
          <table className="w-full text-left">
            <caption className="caption-bottom pt-5 text-left text-sm text-slate-600">{caption}</caption>
            <thead>
              <tr className="border-b-2 border-slate-900 text-sm text-slate-600">
                <th scope="col" className="py-3 pr-3 font-medium">Property size</th>
                <th scope="col" className="hidden px-3 py-3 font-medium sm:table-cell">Bathrooms</th>
                <th scope="col" className="py-3 pl-3 text-right font-medium">Price per turnover</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-300">
              {rows.map((row) => (
                <tr key={row.size} className="align-top">
                  <th scope="row" className="relative py-6 pr-3 text-left font-normal">
                    <Perch size={0.75} className="right-2 top-0" />
                    <span className="block font-display text-xl leading-tight text-slate-900 md:text-2xl">{row.size}</span>
                    <span className="mt-1 block text-sm text-slate-600">
                      {row.note}
                      <span className="sm:hidden">{row.note && <br />}Bathrooms: {row.baths}</span>
                    </span>
                  </th>
                  <td className="hidden px-3 py-6 text-slate-700 sm:table-cell">{row.baths}</td>
                  <td className={`py-6 pl-3 text-right ${row.custom ? 'text-sm font-semibold text-diva-pink-700 md:text-base' : 'stat-number whitespace-nowrap text-2xl leading-tight text-slate-900 md:text-4xl'}`}>
                    {row.price}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {note && <p className="mt-6 max-w-2xl leading-relaxed text-slate-600">{note}</p>}
        </div>

        <div aria-hidden className="relative mx-auto mt-12 aspect-square w-full max-w-sm md:max-lg:overflow-hidden lg:col-span-5 lg:mt-0 lg:max-w-none">
          {PILLOWS.map((pillow, i) => {
            const at = 0.2 + i * 0.07;
            return (
              <Piece
                key={pillow.y}
                keys={tune([[at, { y: -70, r: i % 2 ? 24 : -24, o: 0 }], [at + 0.03, { o: 1 }], [at + 0.14, { y: 0, r: 0, e: 'in' }], [at + 0.17, { y: -1.2, e: 'out' }], [at + 0.2, { y: 0, e: 'in' }]])}
                narrowKeys={[[0.53 + i * 0.03, { x: i % 2 ? 100 : -100, y: -4, r: i % 2 ? 40 : -40 }], [0.62 + i * 0.03, { x: 0, y: 0, r: 0, e: 'out' }]]}
                className={`absolute ${pillow.small ? 'w-[48%]' : 'w-[82%]'}`}
                style={{ left: pillow.x, bottom: pillow.y }}
              >
                <div style={{ transform: `${pillow.flip ? 'scaleX(-1) ' : ''}rotate(${pillow.r}deg)` }}>
                  <Cutout name={pillow.name} sizes="(min-width: 1024px) 34vw, 20rem" />
                </div>
                {i === PILLOWS.length - 1 && <Perch size={1.1} className="left-1/2 top-0" />}
              </Piece>
            );
          })}
        </div>
      </Scene>
    </section>
  );
}
