import Image from 'next/image';
import Perch from '../../components/butterfly/Perch';
import { getBenefits } from '../../components/home/BenefitsSection';
import { Piece, Scene } from '../../components/motion/Scene';
import crab from '../../../public/images/story/pieces/real-crab-solo.webp';
import elephant from '../../../public/images/story/pieces/real-elephant.webp';
import Figure from './Figure';

// One spread: a lead figure, a pair, then a row of three beside the elephant.
const SLOTS = [
  // The lead figure's column is sized from its type, so a late font cannot nudge the copy.
  {
    item: 'md:col-span-2 md:grid md:grid-cols-2 md:items-end md:gap-x-10 lg:col-span-10 lg:col-start-3 lg:grid-cols-[calc(clamp(17rem,24vw,23rem)*1.8)_minmax(0,1fr)] lg:gap-x-12 xl:gap-x-16',
    figure: 'text-[clamp(9.5rem,44vw,13rem)] md:text-[11.5rem] lg:text-[clamp(17rem,24vw,23rem)]',
    copy: 'lg:pb-6',
    perch: 'right-5 top-[calc(40.5vw+1.9rem)] md:hidden',
  },
  {
    item: 'lg:col-span-7 md:flex md:flex-col md:justify-end',
    figure: 'text-[clamp(6rem,27vw,9rem)] md:text-[7.5rem] lg:text-[clamp(9.5rem,14.5vw,14rem)]',
    perch: 'right-8 top-[calc(24.8vw+1.9rem)] md:hidden',
  },
  {
    item: 'lg:col-span-5 md:flex md:flex-col md:justify-end',
    figure: 'text-[clamp(11rem,52vw,15rem)] lg:text-[clamp(15rem,23vw,22rem)]',
    perch: 'right-20 top-24 lg:right-16 lg:top-44',
  },
  { item: 'lg:col-span-3', figure: 'text-[clamp(6rem,27vw,9rem)] md:text-[7.5rem] lg:text-[clamp(5.5rem,8vw,7.5rem)]', perch: 'right-10 top-12 lg:hidden' },
  { item: 'lg:col-span-3', figure: 'text-[clamp(6rem,27vw,9rem)] md:text-[7.5rem] lg:text-[clamp(5.5rem,8vw,7.5rem)]', perch: 'right-4 top-16 md:hidden' },
  { item: 'lg:col-span-3', figure: 'text-[clamp(6rem,27vw,9rem)] md:text-[7.5rem] lg:text-[clamp(5.5rem,8vw,7.5rem)]' },
];

// Crabs walk sideways: short steps, a little rock on each one, then a halt.
const SCUTTLE = [
  [0.1, { x: -112, r: -4 }],
  [0.18, { x: -86, r: 3, y: -3 }],
  [0.25, { x: -66, r: -3, y: 0 }],
  [0.32, { x: -40, r: 3, y: -3 }],
  [0.39, { x: -20, r: -2, y: 0 }],
  [0.47, { x: 0, r: 0, e: 'out' }],
];

// The elephant gets up from behind the seam, a little sideways.
const PEEK = [
  [0.12, { x: 16, y: 104, r: 5 }],
  [0.5, { x: 0, y: 0, r: 0, e: 'out' }],
];

function Crab() {
  return (
    <Scene as="div" mode="view">
      <Piece keys={SCUTTLE} className="origin-bottom drop-shadow-[0_5px_5px_rgb(15_23_42/0.18)]">
        <Image src={crab} alt="Bath towels folded into a crab with button eyes" sizes="(min-width: 1024px) 400px, 270px" className="h-auto w-full" />
        <Perch size={0.8} className="left-[46%] top-[6%]" />
      </Piece>
    </Scene>
  );
}

export default function Benefits({ lastYear }) {
  const benefits = getBenefits(lastYear);

  return (
    <section id="why-choose-us" className="relative overflow-x-clip bg-diva-sand-100 pt-16 md:pt-28">
      <div className="container mx-auto px-6">
        <div className="lg:grid lg:grid-cols-12 lg:items-end lg:gap-x-10">
          <h2 className="section-title lg:col-span-6">Why hosts switch to Dazzle Divas</h2>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-600 sm:text-lead lg:col-span-5 lg:col-start-8 lg:mt-0">
            We don&apos;t just clean – we create 5-star guest experiences that protect your reviews and increase your bookings.
          </p>
        </div>

        <div className="mt-10 grid gap-y-14 md:grid-cols-2 md:gap-x-10 lg:mt-12 lg:grid-cols-12 lg:gap-x-10 lg:gap-y-0">
          {benefits.map(({ title, description, stat, figure }, i) => (
            <div key={title} className={`relative ${SLOTS[i].item} ${i === 1 || i === 2 ? 'lg:mt-24 lg:border-t lg:border-slate-900/20 lg:pt-12' : ''} ${i > 2 ? 'lg:mt-24 lg:border-t lg:border-slate-900/20 lg:pb-24 lg:pt-10' : ''}`}>
              <Figure className={SLOTS[i].figure}>{figure}</Figure>
              {SLOTS[i].perch && <Perch size={i < 2 ? 0.9 : 1.3} className={SLOTS[i].perch} />}
              <div className={`mt-4 max-w-md ${SLOTS[i].copy || ''}`}>
                <h3 className="text-xl font-semibold">{title}</h3>
                <p className="mt-2 text-base leading-relaxed text-slate-600">{description}</p>
                <p className="mt-3 text-base font-medium text-slate-900">{stat}</p>
              </div>
              {i === 0 && (
                <div className="pointer-events-none relative -ml-6 mt-10 h-28 border-b border-slate-900/20 md:col-span-2 lg:absolute lg:-bottom-24 lg:right-full lg:ml-0 lg:mt-0 lg:h-auto lg:border-0">
                  <div className="absolute bottom-[-4px] left-[-4.5rem] w-[17rem] lg:bottom-0 lg:left-auto lg:right-[-3.5rem] lg:w-[25rem]">
                    <Crab />
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Peeks over the seam with the next section. The frame ends above the branded snack in its trunk. */}
      <div className="pointer-events-none relative h-52 md:-mt-48 md:h-64 lg:static lg:mt-0 lg:h-0">
        <div className="absolute -right-20 bottom-0 w-[26rem] lg:right-[-7vw] lg:w-[clamp(25rem,35vw,34rem)]">
          <Scene as="div" mode="view" stageClassName="[overflow-x:visible] [overflow-y:clip]">
            <Piece keys={PEEK} className="relative aspect-[1000/415] overflow-hidden">
              <Image src={elephant} alt="Bath towels folded into an elephant with button eyes" sizes="(min-width: 1024px) 35vw, 416px" className="h-auto w-full" />
              <Perch className="left-[60%] top-[4%]" />
            </Piece>
          </Scene>
        </div>
      </div>
    </section>
  );
}
