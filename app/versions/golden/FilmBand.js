import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { REVIEW_GUARANTEE } from '../../components/home/guarantee';
import LoopVideo from '../../components/motion/LoopVideo';
import { Piece, Scene } from '../../components/motion/Scene';
import Perch from '../../components/butterfly/Perch';

const sources = [
  { src: '/video/photo-reel-m.mp4', type: 'video/mp4', media: '(max-width: 767px)' },
  { src: '/video/photo-reel.webm', type: 'video/webm' },
  { src: '/video/photo-reel.mp4', type: 'video/mp4' },
];

// The window opens to full bleed while the film inside holds its size.
export default function FilmBand() {
  return (
    <Scene mode="view" className="bg-diva-sand-100 text-white" stageClassName="flex min-h-[86svh] items-end lg:min-h-[100svh]">
      <Piece className="absolute inset-0 overflow-hidden bg-slate-900" keys={[[0, { s: 0.6 }], [0.5, { s: 1, e: 'out' }]]}>
        <Piece className="absolute inset-0" keys={[[0, { s: 1.667 }], [0.5, { s: 1, e: 'out' }]]}>
          <LoopVideo sources={sources} label="film of finished rentals" controlClassName="right-6 top-1/2" className="absolute inset-0">
            {/* Phones get a portrait cut, so they get a poster cut the same way. */}
            <Image src="/video/photo-reel-m.webp" alt="" fill sizes="(min-width: 768px) 1px, 105vw" quality={70} className="object-cover md:hidden" />
            <Image src="/video/photo-reel.webp" alt="" fill sizes="(min-width: 768px) 100vw, 1px" quality={70} className="object-cover max-md:hidden" />
          </LoopVideo>
        </Piece>
        <div aria-hidden className="pointer-events-none absolute inset-x-0 bottom-0 h-3/4 bg-gradient-to-t from-slate-900/95 via-slate-900/75 via-50% to-transparent" />
      </Piece>
      <div className="container relative mx-auto px-6 pb-14 pt-[38svh] lg:pb-20">
        <p className="pull-quote text-xl italic text-diva-pink-200 sm:text-2xl">3:00 PM, the beds are made.</p>
        <h2 className="display-title mt-2 max-w-4xl">Your guest reviews are guaranteed</h2>
        <p className="mt-4 max-w-2xl leading-relaxed sm:text-lead">{REVIEW_GUARANTEE}</p>
        <Link href="/terms-of-service#guarantee" className="mt-3 inline-flex min-h-11 items-center gap-2 font-semibold text-diva-pink-200 hover:underline">
          See how the guarantee works <ArrowRight size={17} aria-hidden />
        </Link>
      </div>
      <Perch size={1.4} className="right-[16%] top-[26%]" />
      <Perch size={1} className="bottom-20 right-12 lg:right-[16%]" />
    </Scene>
  );
}
