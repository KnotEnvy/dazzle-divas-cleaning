import Image from 'next/image';
import Breadcrumbs from '../shell/Breadcrumbs';
import Perch from '../butterfly/Perch';
import { Scene, Piece } from '../motion/Scene';
import { boost } from '../inner-local/intensity';
import { guideArt } from '../inner-local/guideArt';

// Server component. Title band shared by the /guides index and every guide, with
// the page's only <h1>. The words never move. One of our own job photos hangs over
// the edge of the band into the article, with one object standing in front of it.
//
// slug is optional: without it (the index) a default room and object are shown.
export default function GuideHeader({ eyebrow, title, dek, breadcrumbs, children, slug }) {
  const art = guideArt(slug);
  return (
    <Scene mode="view" as="header" className="bg-diva-sand-100 text-slate-900">
      <div className="container mx-auto px-6 pb-0 pt-10 md:pt-14 lg:grid lg:grid-cols-[minmax(0,7fr)_minmax(0,4fr)] lg:gap-20 lg:pb-20">
        <div>
          <Breadcrumbs items={breadcrumbs} />
          {eyebrow && <p className="eyebrow mt-8 lg:mt-12">{eyebrow}</p>}
          <h1 className="display-title mt-4 lg:text-[clamp(2.75rem,4.3vw,4.25rem)]">{title}</h1>
          {dek && <p className="mt-5 max-w-[44rem] text-lg leading-relaxed text-slate-700 md:text-xl">{dek}</p>}
          {children}
        </div>

        <div className="relative -mr-6 ml-[22%] mt-10 h-[62vw] max-h-[26rem] translate-y-8 lg:-mb-40 lg:ml-0 lg:mr-0 lg:mt-12 lg:h-auto lg:max-h-none lg:min-h-[30rem] lg:translate-y-0">
          <div className="absolute inset-0 overflow-hidden bg-slate-200">
            <Piece keys={[[0.4, {}], [1, { y: 3 }]]} className="absolute -inset-y-[12%] inset-x-0">
              <Image
                src={art.photo.src}
                alt={art.photo.alt}
                fill
                preload
                fetchPriority="high"
                quality={65}
                sizes="(min-width: 1024px) 60vh, 90vw"
                className="object-cover"
              />
            </Piece>
          </div>
          <Piece
            keys={boost([[0.5, {}], [1, { x: -2, y: -14, r: -7 }]])}
            narrowKeys={[[0.45, {}], [1, { x: -3, y: -9, r: -7 }]]}
            className="absolute bottom-[-7%] left-[-22%]"
            style={{ width: `${art.width}%` }}
          >
            <Image
              src={`/images/story/pieces/${art.name}.webp`}
              alt=""
              width={art.w}
              height={art.h}
              sizes="(min-width: 1024px) 14vw, 34vw"
              className="h-auto w-full drop-shadow-[0_18px_16px_rgb(15_23_42/0.35)]"
            />
          </Piece>
          <Perch size={1.1} className="left-[2%] top-0" />
        </div>
      </div>
    </Scene>
  );
}
