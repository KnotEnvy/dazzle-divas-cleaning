import Image from 'next/image';
import { Phone, ArrowRight } from 'lucide-react';
import { Scene, Piece } from '../motion/Scene';
import MagneticButton from '../motion/MagneticButton';
import Breadcrumbs from '../shell/Breadcrumbs';
import Perch from '../butterfly/Perch';
import Cutout from '../inner/Cutout';
import { FLIGHT, tune } from '../inner/intensity';
import { heroSubject } from '../inner/subjects';
import styles from '../inner/inner.module.css';

// On load the hero sits near p 0.5 on desktop and 0.4 on a phone, so every move
// starts after that and plays as the visitor scrolls away. Nearer means faster.
const drift = (x, y, r, s = 1) => ({
  keys: tune([[0.58, {}], [1, { x, y, r, s }]]),
  narrowKeys: tune([[0.46, {}], [1, { x: x * 1.6, y: y * 0.7, r, s }]]),
});

/**
 * subject: optional key from inner/subjects.js. Left out, the last breadcrumb
 * decides which photographs and cutouts belong to the page.
 */
export default function ServiceHero({ eyebrow, title, subtitle, image, imageAlt = '', breadcrumbs, subject, quoteHref = '/#contact' }) {
  const art = heroSubject(subject, breadcrumbs);
  const main = art.photo || { src: image, alt: imageAlt };
  const { dark, lead, accent, print } = art;

  return (
    <Scene
      mode="view"
      className={dark ? 'bg-slate-900 text-white' : 'bg-diva-sand-100 text-slate-900'}
      stageClassName="flex flex-col overflow-hidden lg:min-h-[min(calc(100svh-9rem),56rem)] lg:justify-center"
    >
      <div className="container relative z-10 mx-auto px-6 pb-14 pt-8 lg:py-16">
        {/* Hero copy never animates: it is readable in the first HTML. */}
        <div className="lg:w-1/2 lg:pr-14">
          <Breadcrumbs items={breadcrumbs} theme={dark ? 'dark' : 'light'} />
          {eyebrow && <p className={`eyebrow mt-3 lg:mt-10 ${dark ? 'text-diva-pink-200' : ''}`}>{eyebrow}</p>}
          <h1 className="display-title mt-2 text-[clamp(2rem,9.2vw,2.5rem)] lg:mt-5 lg:text-[clamp(2.75rem,4.5vw,4.5rem)]">{title}</h1>
          <p className={`mt-4 max-w-xl leading-relaxed lg:mt-5 lg:text-lg xl:text-xl ${dark ? 'text-white/85' : 'text-slate-700'}`}>{subtitle}</p>
          <div className="mt-6 flex flex-wrap gap-3 lg:mt-8">
            <MagneticButton href={quoteHref} className="quote-link">
              Get a free quote
              <ArrowRight size={18} aria-hidden />
            </MagneticButton>
            <MagneticButton
              href="tel:+13863015775"
              strength={0.18}
              className={`inline-flex min-h-12 items-center gap-2 rounded-full border px-6 py-3 font-semibold ${
                dark ? 'border-white/40 text-white hover:bg-white/10' : 'border-slate-400 text-slate-900 hover:border-slate-900'
              }`}
            >
              <Phone size={18} aria-hidden />
              Call (386) 301-5775
            </MagneticButton>
          </div>
        </div>
      </div>

      {/* On a phone the photo gives up height first, so the quote button stays on the first screen. */}
      <div className="relative order-first h-[clamp(7rem,calc(50svh-12.5rem),19rem)] lg:absolute lg:inset-y-0 lg:right-0 lg:order-none lg:h-auto lg:w-[46%]">
        <div className="absolute inset-0 overflow-hidden lg:bottom-20">
          <Piece {...drift(0, 9, 0, 1.06)} className="absolute inset-0">
            <Image
              src={main.src}
              alt={main.alt}
              fill
              preload
              fetchPriority="high"
              quality={65}
              sizes={`(min-width: 1024px) ${main.wide ? 72 : 46}vw, 100vw`}
              className="object-cover"
              style={{ objectPosition: main.objectPosition }}
            />
          </Piece>
        </div>

        <Piece {...drift(-3, -9, -5)} className="absolute bottom-[7%] left-[-13%] hidden w-[42%] lg:block">
          <div className={styles.land} style={{ '--land-x': '-10%', '--land-r': '-9deg' }}>
            <div className="relative aspect-[4/3] -rotate-3 border-[10px] border-white bg-white shadow-2xl">
              <Image
                src={print.src}
                alt={print.alt}
                fill
                quality={65}
                sizes="20vw"
                className="object-cover"
                style={{ objectPosition: print.objectPosition }}
              />
            </div>
          </div>
        </Piece>

        <Piece
          {...drift(2, -24, 7)}
          className="absolute -bottom-6 right-[5%] lg:bottom-[2%] lg:left-[24%] lg:right-auto"
          style={{ width: lead.width }}
        >
          <div className={styles.land} style={{ '--land-delay': '90ms' }}>
            <div style={{ transform: lead.rotate && `rotate(${lead.rotate}deg)` }}>
              <Cutout name={lead.name} sizes="(min-width: 1024px) 22vw, 42vw" loading="eager" fetchPriority="low" />
            </div>
          </div>
          <Perch size={1.1} className="left-[62%] top-0" />
        </Piece>

        <Piece {...drift(-5, -42, -18)} className="absolute left-[6%] top-[60%] lg:left-[-7%] lg:top-[13%]" style={{ width: accent.width }}>
          <div className={styles.land} style={{ '--land-delay': '180ms', '--land-y': '-40%' }}>
            <div style={{ transform: accent.rotate && `rotate(${accent.rotate}deg)` }}>
              <Cutout name={accent.name} sizes="(min-width: 1024px) 8vw, 18vw" loading="eager" fetchPriority="low" />
            </div>
          </div>
        </Piece>

        {FLIGHT && (
          <Piece {...drift(6, -60, 24)} className="absolute right-[7%] top-[44%] hidden w-[6vw] lg:block">
            <Cutout name="bubble-2" sizes="6vw" shadow={false} />
          </Piece>
        )}
      </div>
    </Scene>
  );
}
