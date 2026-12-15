import { Scene, Piece } from '../motion/Scene';

// Four figures on one ruled line. They arrive bunched to the left and spread out.
export default function AtAGlance({ items }) {
  return (
    <section className="overflow-hidden border-b border-slate-200 bg-white">
      <Scene as="div" mode="view" className="container mx-auto px-6">
        <dl className="grid grid-cols-2 lg:grid-cols-4">
          {items.map((item, i) => {
            const Icon = item.icon;
            return (
              <Piece
                key={item.label}
                keys={[[0.1, { x: -2.5 * i }], [0.36, { x: 0, e: 'out' }]]}
                narrowKeys={[[0.04, { x: i % 2 ? -8 : 0 }], [0.3, { x: 0, e: 'out' }]]}
                className={`flex flex-col border-slate-200 py-7 pr-4 lg:border-t-0 lg:py-10 ${i % 2 ? 'border-l pl-5' : ''} ${i > 1 ? 'border-t' : ''} ${i ? 'lg:border-l lg:pl-7' : ''}`}
              >
                <dt className="order-last mt-2 flex items-start gap-2 text-sm leading-snug text-slate-600">
                  {Icon && <Icon size={17} aria-hidden className="mt-px shrink-0 text-diva-pink-600" />}
                  {item.label}
                </dt>
                <dd className="stat-number text-3xl leading-none text-slate-900 lg:text-5xl">{item.value}</dd>
              </Piece>
            );
          })}
        </dl>
      </Scene>
    </section>
  );
}
