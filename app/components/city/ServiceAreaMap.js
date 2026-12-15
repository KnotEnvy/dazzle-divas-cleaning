import Image from 'next/image';
import { Scene, Piece } from '../motion/Scene';
import Perch from '../butterfly/Perch';
import { boost, FLIGHT } from '../inner-local/intensity';
import { findTown, TOWNS } from '../inner-local/towns';
import keepNames from '../inner-local/keepNames';
import s from './shoreline.module.css';

// The service area, seen from the town's own shoreline. Facing east, north is on
// the left, so the places we clean stand along the beach as flags from north to
// south. Server component: only Scene and Piece reach the browser.

const CLOTHS = [
  ['#be185d', '#ffffff'],
  ['#ffffff', '#0f172a'],
  ['#155e75', '#ffffff'],
  ['#fde68a', '#0f172a'],
];

// Outermost flags stand tallest and the rows step down toward the middle, so no
// name ever covers another, even at 390px.
function plant(neighborhoods, [near, far]) {
  const sorted = [...neighborhoods].sort((a, b) => a.y - b.y);
  const last = sorted.length - 1;
  return sorted.map((place, i) => {
    const fromEdge = Math.min(i, last - i);
    const left = i <= last / 2;
    const row = fromEdge * 2 + (left ? 0 : 1);
    return {
      name: place.name,
      left,
      at: last ? i / last : 0.5,
      x: 7 + (last ? i / last : 0.5) * 86,
      top: 46 + (row / Math.max(1, last)) * 27,
      foot: near + ((far - near) * Math.min(1, Math.max(0, place.x - 15) / 55)),
      cloth: CLOTHS[(i * 3) % CLOTHS.length],
      row,
    };
  });
}

// From pole top to pole top, always level with the higher of the two, so the
// butterfly clears the names instead of crossing them.
function flightPath(flags, start, step) {
  const path = [[0, { x: 74, y: 42 }]];
  flags.forEach((flag, i) => {
    path.push([start + i * step, { x: flag.x, y: flag.top - 5 }]);
    const next = flags[i + 1];
    if (!next) return;
    const down = next.top > flag.top;
    path.push([start + (i + 0.5) * step, { x: flag.x + (next.x - flag.x) * (down ? 0.85 : 0.15), y: Math.min(flag.top, next.top) - 5 }]);
  });
  path.push([1, { x: 93, y: flags.at(-1).top - 3 }]);
  return path;
}

function Layer({ name, width, height, sizes, className = '', flip }) {
  return (
    <Image
      src={`/images/story/scene/${name}.webp`}
      alt=""
      width={width}
      height={height}
      sizes={sizes}
      className={`h-auto w-full max-w-none ${flip ? s.mirror : ''} ${className}`}
    />
  );
}

export default function ServiceAreaMap({
  eyebrow = 'Service area',
  title,
  subtitle,
  cityLabel,
  neighborhoods,
  town: slug,
}) {
  const town = findTown(slug, cityLabel) || TOWNS['ormond-beach'];
  const { coast, light, flip } = town;
  const dusk = light === 'dusk';
  const hasDune = coast !== 'beach' && coast !== 'river';
  const flags = plant(neighborhoods, hasDune ? [93, 80] : [96, 90]);
  // The room takes the first third of the scene, so its flags start later.
  const start = coast === 'window' ? 0.42 : 0.14;
  const step = (0.8 - start) / flags.length;

  return (
    <>
      <Scene
        length={1}
        aria-labelledby="shoreline-heading"
        className={`${s.scene} ${s[light]} ${dusk ? 'bg-slate-900' : 'bg-slate-200'}`}
        stageClassName={`${s.stage} isolate overflow-hidden`}
      >
        <div aria-hidden="true" className="absolute inset-0">
          <div className={coast === 'river' ? 'absolute inset-0' : s.sky}>
            <Image
              src={coast === 'river' ? '/video/ocean-dawn.webp' : `/images/story/scene/${dusk ? 'dusk' : 'dawn'}-sky.webp`}
              alt=""
              fill
              sizes="(max-width: 767px) 400vw, 100vw"
              className={`object-cover ${coast === 'river' ? 'object-[70%_50%]' : 'object-[60%_100%]'}`}
            />
          </div>
          {coast !== 'river' && !dusk && (
            <Piece keys={boost([[0, { x: -5 }], [1, { x: 3 }]])} narrowKeys={[[0, { x: -6 }], [1, { x: 4 }]]} className={s.clouds}>
              <Layer name="dawn-clouds" width={2560} height={900} sizes="(max-width: 767px) 150vw, 80vw" flip={flip} />
            </Piece>
          )}
          {coast !== 'river' && (
            <Piece keys={boost([[0, { y: 4 }], [0.5, { y: 0, e: 'out' }]])} className={s.water}>
              <Image
                src="/images/story/scene/ocean.webp"
                alt=""
                fill
                sizes="(max-width: 767px) 300vw, 108vw"
                className={`object-cover object-bottom ${flip ? s.mirror : ''}`}
              />
            </Piece>
          )}
          <div className={s.wash} />
          {coast === 'lighthouse' && (
            <Piece keys={[[0, { x: 3, y: 6 }], [0.6, { x: 0, y: 0, e: 'out' }]]} className={s.lighthouse}>
              <Image src="/images/story/scene/lighthouse.webp" alt="" fill sizes="20vh" className="object-contain object-bottom" />
              <Piece keys={[[0, { o: 0 }], [0.5, { o: 0 }], [0.7, { o: 1 }]]} className={s.lamp} />
            </Piece>
          )}
          {town.palm && (
            <Piece keys={boost([[0, { x: 10, y: -6, r: 9 }], [0.7, { x: 0, y: 0, r: 0, e: 'out' }]])} narrowKeys={boost([[0, { x: 16 }], [0.7, { x: 0, e: 'out' }]])} className={s.palm}>
              <Layer name="palm-right" width={1064} height={1200} sizes="(max-width: 767px) 52vw, 34vw" />
            </Piece>
          )}
          {hasDune && (
            <Piece keys={boost([[0, { y: 9, s: 1.08 }], [0.55, { y: 0, s: 1, e: 'out' }]])} className={s.dune}>
              <Layer name="dune" width={2560} height={960} sizes="(max-width: 767px) 330vw, 100vw" flip={flip} />
            </Piece>
          )}
        </div>

        <ol aria-label={`Places we clean around ${cityLabel}`}>
          {flags.map((flag, i) => {
            const at = start + i * step;
            return (
              <Piece
                as="li"
                key={flag.name}
                keys={[[0, { s: 0.001, r: flag.left ? -50 : 50 }], [at, {}], [at + step * 1.7, { s: 1, r: 0, e: 'back' }]]}
                className={`${s.flag} ${flag.left ? '' : s.left}`}
                style={{
                  '--x': `${flag.x}%`,
                  '--top': `${flag.top}%`,
                  '--foot': `${flag.foot}%`,
                  '--cloth': flag.cloth[0],
                  '--ink': flag.cloth[1],
                  zIndex: flag.row,
                }}
              >
                <span aria-hidden="true" className={s.pole} />
                <span className={s.cloth}>{flag.name}</span>
              </Piece>
            );
          })}
        </ol>

        {/* She flies down the beach one flag ahead of you. */}
        <Piece
          keys={flightPath(flags, start, step)}
          narrowKeys={[[0, { x: 88, y: 41 }], [start, { x: 8, y: 42, e: 'io' }], [start + 0.66, { x: 88, y: 42 }], [1, { x: 92, y: 46 }]]}
          className="left-0 top-0"
          style={{ position: 'absolute' }}
        >
          <Perch size={0.8} />
        </Piece>

        <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-[100]">
          {coast !== 'window' && (
            <Piece
              // Not boosted: any higher and the lower edge of the picture would show.
              keys={[[0, { y: -24, s: FLIGHT ? 1.12 : 1 }], [0.4, { y: 0, s: 1, e: 'io' }]]}
              className={s.oats}
            >
              <Layer name="seaoats-fore" width={2560} height={789} sizes="(max-width: 767px) 370vw, 112vw" />
            </Piece>
          )}
          {coast === 'window' && (
            <Piece keys={[[0.02, { s: 1 }], [0.42, { s: FLIGHT ? 3 : 2.6, e: 'in' }]]} className={s.room}>
              <Image src="/images/story/scene/room-window.webp" alt="" fill sizes="100vw" className="object-cover" />
            </Piece>
          )}
        </div>

        <div className="container relative z-[110] mx-auto px-6 pt-24 md:pt-28 [@media(max-height:760px)]:pt-[5.75rem]">
          <div className={`max-w-2xl md:max-lg:max-w-lg ${dusk ? 'text-white' : 'text-slate-950'}`}>
            {eyebrow && <span className={`eyebrow ${dusk ? 'text-diva-pink-200' : 'text-diva-pink-950'}`}>{eyebrow}</span>}
            <h2 id="shoreline-heading" className="section-title mt-2 md:mt-3">{keepNames(title)}</h2>
            {subtitle && <p className="mt-3 text-base leading-relaxed md:mt-4 md:text-lg">{subtitle}</p>}
          </div>
        </div>
      </Scene>
      <div className="bg-diva-sand-100 px-6 py-5 text-center text-sm leading-relaxed text-slate-700">
        <p>{town.facing}</p>
        <p className="mt-1 text-slate-600">
          Stylized service area illustration. Flags represent neighborhoods served, not exact geographic positions.
        </p>
      </div>
    </>
  );
}
