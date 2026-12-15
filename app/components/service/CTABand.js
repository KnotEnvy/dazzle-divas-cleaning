import Image from 'next/image';
import { Phone, ArrowRight } from 'lucide-react';
import { Scene, Piece } from '../motion/Scene';
import MagneticButton from '../motion/MagneticButton';
import Perch from '../butterfly/Perch';
import Cutout from '../inner/Cutout';
import { tune } from '../inner/intensity';
import styles from './CTABand.module.css';

/** The end of the turnover day: the beach at dusk, rising as the visitor arrives. */
export default function CTABand({ title, subtitle, quoteHref = '/#contact' }) {
  return (
    <Scene mode="view" className="bg-slate-900 text-white" stageClassName="overflow-hidden">
      <Image src="/images/story/scene/dusk-sky.webp" alt="" fill quality={60} sizes="100vw" className="object-cover object-bottom" />

      <div className="container relative z-10 mx-auto px-6 pb-[19rem] pt-24 md:pb-[26rem] md:pt-32">
        <div className="relative mx-auto max-w-3xl text-center">
          <Perch size={1.1} className="-top-8 left-1/2" />
          <h2 className="section-title">{title}</h2>
          {subtitle && <p className="mx-auto mt-5 max-w-2xl text-lg leading-relaxed text-white/90 md:text-xl">{subtitle}</p>}
          <div className="mt-9 flex flex-wrap justify-center gap-3">
            <MagneticButton href={quoteHref} className="quote-link">
              Get a free quote
              <ArrowRight size={18} aria-hidden />
            </MagneticButton>
            <MagneticButton
              href="tel:+13863015775"
              strength={0.18}
              className="inline-flex min-h-12 items-center gap-2 rounded-full border border-white/50 px-6 py-3 font-semibold text-white hover:bg-white/10"
            >
              <Phone size={18} aria-hidden />
              Call (386) 301-5775
            </MagneticButton>
          </div>
        </div>
      </div>

      <div aria-hidden className={`absolute inset-x-0 bottom-0 h-80 md:h-[30rem] ${styles.night}`}>
        <Piece keys={tune([[0.1, { y: 16 }], [0.8, { y: 0 }]])} className="absolute bottom-[38%] right-[8%] w-16 md:right-[6%] md:w-20 lg:bottom-[44%] lg:right-[13%] lg:w-[6.5rem]">
          <Cutout name="scene/lighthouse" sizes="7rem" shadow={false} />
          <span className={styles.lamp} />
        </Piece>
        <Piece keys={tune([[0.1, { y: 22 }], [0.8, { y: 0 }]])} className="absolute -bottom-6 left-1/2 -ml-[26rem] w-[52rem] md:-bottom-[12%] md:left-[-3%] md:ml-0 md:w-[106%]">
          <Cutout name="scene/dune" sizes="(min-width: 768px) 106vw, 52rem" shadow={false} />
        </Piece>
        <Piece keys={tune([[0.1, { y: 34 }], [0.85, { y: 6 }]])} className="absolute -bottom-28 left-1/2 -ml-[30rem] w-[60rem] md:-bottom-[42%] md:left-[-4%] md:ml-0 md:w-[108%]">
          <Cutout name="scene/seaoats-fore" sizes="(min-width: 768px) 108vw, 60rem" shadow={false} />
        </Piece>
      </div>
    </Scene>
  );
}
