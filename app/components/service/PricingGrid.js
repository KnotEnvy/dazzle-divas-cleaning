import { Check, ArrowRight } from 'lucide-react';
import Link from 'next/link';
import { Scene, Piece } from '../motion/Scene';
import Perch from '../butterfly/Perch';
import SectionIntro from '../inner/SectionIntro';
import { perVersion } from '../inner/intensity';
import styles from './PricingGrid.module.css';

// Each tag swings from its own hook and settles. Amplitude falls with every pass.
const swing = (i) => {
  // Kept small enough in both versions that no tag ever covers its neighbour's words.
  const side = (i % 2 ? -1 : 1) * perVersion(0.8, 1);
  const at = 0.06 + i * 0.03;
  return [
    [at, { r: 6.5 * side }],
    [at + 0.12, { r: -5 * side, e: 'io' }],
    [at + 0.23, { r: 2.6 * side, e: 'io' }],
    [at + 0.33, { r: 0, e: 'io' }],
  ];
};

/** Price tiers as door hangers, the one sign every rental guest knows. */
export default function PricingGrid({ eyebrow, title, subtitle, tiers, footnote, quoteHref = '/#contact' }) {
  return (
    <section className="overflow-hidden bg-white py-20 md:py-28">
      <div className="container mx-auto px-6">
        <SectionIntro eyebrow={eyebrow} title={title} lead={subtitle} className="mb-14 max-w-3xl md:mb-20" />

        <Scene as="div" mode="view">
          <div className="mx-auto grid max-w-lg gap-12 lg:max-w-none lg:grid-cols-3 lg:gap-8">
            {tiers.map((tier, i) => (
              <div key={tier.name} className="relative grid">
                <span aria-hidden className={styles.knob} />
                <Piece
                  keys={swing(i)}
                  narrowKeys={swing(0).map(([at, v]) => [at * 0.8 + i * 0.26, { ...v, r: v.r * 0.5 * (i % 2 ? -1 : 1) }])}
                  className={`relative flex flex-col px-7 pb-8 pt-36 ${styles.tag} ${tier.featured ? 'bg-diva-pink-700 text-white' : 'bg-diva-sand-100 text-slate-900'}`}
                  style={{ transformOrigin: '50% 4.25rem' }}
                >
                  <Perch size={1} className="right-12 top-12" />
                {tier.featured && (
                    <>
                        <p className="absolute inset-x-0 top-28 text-center text-xs font-semibold uppercase tracking-[0.18em]">Most Popular</p>
                    </>
                  )}
                  <h3 className="text-lg font-semibold">{tier.name}</h3>
                  {tier.tagline && <p className={`mt-1 ${tier.featured ? 'text-white/90' : 'text-slate-600'}`}>{tier.tagline}</p>}
                  <p className="mt-6 flex flex-wrap items-baseline gap-x-2 gap-y-1">
                    <span className="stat-number text-5xl leading-none">{tier.price}</span>
                    {tier.priceSuffix && <span className={tier.featured ? 'text-white/90' : 'text-slate-600'}>{tier.priceSuffix}</span>}
                  </p>
                  {tier.priceNote && <p className={`mt-3 text-sm ${tier.featured ? 'text-white/90' : 'text-slate-600'}`}>{tier.priceNote}</p>}
                  <ul className={`mb-8 mt-6 flex-grow space-y-2.5 border-t pt-6 ${tier.featured ? 'border-white/30' : 'border-slate-900/15'}`}>
                    {tier.features.map((feature) => (
                      <li key={feature} className="flex items-start gap-2.5 leading-snug">
                        <Check size={17} aria-hidden className={`mt-0.5 shrink-0 ${tier.featured ? 'text-white' : 'text-diva-pink-600'}`} />
                        {feature}
                      </li>
                    ))}
                  </ul>
                  <Link
                    href={quoteHref}
                    className={`inline-flex min-h-12 items-center justify-center gap-2 rounded-full px-5 py-3 font-semibold transition-colors ${
                      tier.featured ? 'bg-white text-diva-pink-800 hover:bg-diva-pink-50' : 'bg-slate-900 text-white hover:bg-slate-700'
                    }`}
                  >
                    Get a free quote
                    <ArrowRight size={16} aria-hidden />
                  </Link>
                </Piece>
              </div>
            ))}
          </div>
        </Scene>

        {footnote && <p className="mt-12 max-w-2xl text-slate-600">{footnote}</p>}
      </div>
    </section>
  );
}
