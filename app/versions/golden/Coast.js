import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import Perch from '../../components/butterfly/Perch';
import { serviceAreas } from '../../components/home/AreasSection';
import { Piece, Scene } from '../../components/motion/Scene';
import dune from '../../../public/images/story/scene/dune.webp';
import lighthouse from '../../../public/images/story/scene/lighthouse.webp';
import CoastChart from './CoastChart';
import styles from './Coast.module.css';
import { markerAt, markerX, river, riverGap, rowTemplate, sea, shore } from './shoreline';

const NORTH_TO_SOUTH = [
  'ormond-by-the-sea', 'ormond-beach', 'daytona-beach', 'daytona-beach-shores',
  'port-orange', 'ponce-inlet', 'new-smyrna-beach',
];
const cities = NORTH_TO_SOUTH.map((slug) => serviceAreas.find(({ href }) => href.endsWith(`/${slug}`)));

// Each view is its own drawing, stretched to the rows it shares a box with.
const VIEWS = [['narrow', 'lg:hidden'], ['wide', 'max-lg:hidden']];

function Chart({ draw, className = '', ...path }) {
  return (
    <svg viewBox="0 0 100 1000" preserveAspectRatio="none" aria-hidden="true" focusable="false" className={`absolute inset-0 h-full w-full overflow-visible ${className}`}>
      {VIEWS.map(([view, visible]) => (
        <path key={view} d={draw(view)} className={visible} vectorEffect="non-scaling-stroke" {...path} />
      ))}
    </svg>
  );
}

// Bands of deeper water, each sliding on its own tide.
const WATER = [
  { offset: 0, className: 'text-white', tide: 0 },
  { offset: 1.6, className: 'text-diva-navy-800/15', tide: 1.2 },
  { offset: 7, className: 'text-diva-navy-800/15', tide: 2.4 },
  { offset: 17, className: 'text-diva-navy-800/20', tide: 4 },
];

function Water() {
  return WATER.map(({ offset, className, tide }) => {
    const band = <Chart draw={(view) => sea(view, offset)} fill="currentColor" className={className} />;
    return tide
      ? <Piece key={offset} aria-hidden="true" className="absolute inset-0" keys={[[0, { x: tide }], [0.5, { x: 0 }], [1, { x: tide }]]}>{band}</Piece>
      : <div key={offset} aria-hidden="true" className="absolute inset-0">{band}</div>;
  });
}

function Lighthouse() {
  return (
    <div className="pointer-events-none absolute bottom-[calc(100%-6.5rem)] left-[calc((var(--x)-9.5)*1%-1.8rem)] w-[3.6rem] lg:bottom-[calc(100%-8.5rem)] lg:left-[calc((var(--x)-5.6)*1%-2.7rem)] lg:w-[5.4rem]">
      <Scene as="div" mode="view">
        <Piece className="origin-bottom" keys={[[0.12, { s: 0.55 }], [0.42, { s: 1, e: 'back' }]]}>
          <Image src={lighthouse} alt="" sizes="(min-width: 1024px) 87px, 58px" className="h-auto w-full" />
        </Piece>
        {/* One mound cropped from the dune photograph, so the tower has ground to stand on. */}
        <div className="absolute -bottom-[2.4rem] left-1/2 h-[4.6rem] w-[10rem] -translate-x-1/2 overflow-hidden [mask-image:radial-gradient(ellipse_50%_62%_at_50%_42%,#000_52%,transparent_100%)] lg:-bottom-[3.6rem] lg:h-[7rem] lg:w-[16rem]">
          <Image src={dune} alt="" sizes="(min-width: 1024px) 624px, 390px" className="absolute left-[-112%] top-[-4%] h-auto w-[244%] max-w-none" />
        </div>
      </Scene>
    </div>
  );
}

function City({ city: { name, tagline, href }, index }) {
  const inland = name === 'Port Orange'; // its marker sits on the river, not the beach
  const lit = name === 'Ponce Inlet';
  return (
    <li
      data-stop={`${markerAt('narrow', index)} ${markerAt('wide', index)}`}
      className={`relative ${styles.stop}`}
      style={{
        '--nx': markerX('narrow', index).toFixed(2),
        '--wx': markerX('wide', index).toFixed(2),
        '--inland-nx': inland ? riverGap('narrow', index).toFixed(2) : 0,
        '--inland-wx': inland ? riverGap('wide', index).toFixed(2) : 0,
        gridRow: index + 2,
      }}
    >
      {lit && <Lighthouse />}
      <span aria-hidden="true" className={`absolute top-[1.15rem] h-px bg-slate-900/50 max-lg:hidden ${lit ? 'opacity-0' : ''} ${styles.leader}`} />
      <span aria-hidden="true" className={`absolute top-[1.15rem] -ml-2 -mt-2 size-4 rounded-full border-[3px] border-white bg-diva-pink-600 shadow-sm ${styles.dot}`} />
      <Perch size={1.3} className={`top-5 ${styles.perch}`} />
      <div className={`group relative ${styles.label} ${lit ? styles.lit : ''}`}>
        <h3 className="font-display text-[1.4rem] leading-tight text-slate-900 group-hover:text-diva-pink-700 lg:whitespace-nowrap lg:text-[2rem]">{name === 'Ormond-by-the-Sea' ? <span className="whitespace-nowrap">{name}</span> : name}</h3>
        <p className="mt-1.5 text-sm leading-snug text-slate-700 lg:text-base lg:leading-snug">{tagline}</p>
        <Link
          href={href}
          aria-label={`City guide — View ${name} cleaning details`}
          className="inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-diva-pink-700 after:absolute after:inset-0 group-hover:underline"
        >
          City guide <ArrowRight aria-hidden size={16} className="shrink-0" />
        </Link>
      </div>
    </li>
  );
}

export default function Coast() {
  return (
    <section id="areas" className="relative overflow-hidden bg-diva-sand-100">
      <CoastChart
        line={<Chart draw={shore} fill="none" stroke="currentColor" strokeWidth="3.5" strokeLinecap="round" className="text-diva-pink-600" />}
      >
        <Water />
        <Chart draw={river} fill="none" stroke="currentColor" strokeWidth="9" strokeLinecap="round" className="text-diva-navy-800/20" />
        <Chart draw={shore} fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" className="text-slate-900/25" />

        <figure className="absolute right-[6%] top-28 z-20 w-[22%] max-xl:hidden">
          <Scene as="div" mode="view" className="overflow-hidden rounded-lg">
            <Piece keys={[[0, { y: 12 }], [1, { y: -2 }]]}>
              <div className="relative aspect-[4/5] scale-[1.28] translate-y-[9%]">
                <Image src="/images/stairsOcean_divas.jpg" alt="The Atlantic through the gable windows of a beachfront rental" fill sizes="(min-width: 1280px) 25vw, 1px" className="object-cover" />
              </div>
            </Piece>
          </Scene>
          <figcaption className="mt-3 text-center text-sm text-slate-700">The Atlantic, from one of our turnovers</figcaption>
        </figure>

        <div className={`relative z-20 ${styles.rows}`} style={{ '--rows': rowTemplate('narrow'), '--rows-wide': rowTemplate('wide') }}>
          <div className="container mx-auto px-6 pt-16 md:pt-28">
            <div className="lg:w-[42%] xl:w-[40%]">
              <p className="eyebrow">Service Areas</p>
              <h2 className="section-title mt-3">Vacation rental cleaning across Volusia County</h2>
              <p className="mt-4 max-w-[17.5rem] text-base sm:max-w-lg leading-relaxed text-slate-700 lg:text-lg">
                Local crews dispatched across our most-served cities. Click through for area-specific details, neighborhoods, and FAQs.
              </p>
            </div>
          </div>
          <ol className="contents">
            {cities.map((city, index) => <City key={city.href} city={city} index={index} />)}
          </ol>
        </div>

        <p aria-hidden="true" className="pull-quote absolute right-[5%] top-[62%] z-20 text-center text-5xl italic leading-tight tracking-wide text-diva-navy-900/50 max-lg:hidden">Atlantic<br />Ocean</p>

        <p className="absolute bottom-10 left-6 z-20 flex items-end gap-4 font-semibold text-slate-900 lg:bottom-16 lg:left-[max(1.5rem,calc(50vw-39rem))] lg:block">
          <span className="stat-number block text-[5rem] leading-[0.8] tracking-[-0.04em] lg:text-[9rem]">15+</span>
          <span className="block pb-1 text-base lg:mt-5 lg:pb-0 lg:text-lg">cities covered</span>
        </p>
      </CoastChart>
    </section>
  );
}
