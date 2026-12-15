import Image from 'next/image';
import { Heart, ShieldCheck, Star, Zap } from 'lucide-react';
import Perch from '../../components/butterfly/Perch';
import WipePhoto from './WipePhoto';
import css from './Opening.module.css';

const trust = [
  [Star, '5.0 stars'],
  [ShieldCheck, 'Licensed & insured'],
  [Zap, 'Same-day service'],
  [Heart, '98% guest satisfaction'],
];

function Sink({ label }) {
  const clean = label === 'After';
  return (
    <>
      <div className={css.crop}>
        <div className={clean ? css.align : 'absolute inset-0'}>
          <Image
            src={clean ? '/images/cleanSink_divas.jpg' : '/images/dirtySink_divas.jpg'}
            alt={`Kitchen sink ${label.toLowerCase()} Dazzle Divas turnover`}
            fill
            quality={70}
            sizes={clean ? '(min-width: 1024px) 96vw, 130vw' : '(min-width: 1024px) 62vw, 100vw'}
            className="object-cover"
          />
        </div>
      </div>
      <figcaption className={`absolute bottom-4 rounded-full bg-white px-4 py-1 text-sm font-semibold text-slate-900 sm:bottom-6 ${clean ? 'left-4 sm:left-6' : 'right-4 sm:right-6'}`}>
        {label}
      </figcaption>
    </>
  );
}

export default function Proof() {
  return (
    <section className={`${css.rise} bg-diva-sand-100`}>
      <ul className="container mx-auto grid grid-cols-2 gap-3 px-6 py-6 text-sm font-medium text-slate-600 md:flex md:justify-between lg:py-7">
        {trust.map(([Icon, text]) => (
          <li key={text} className="inline-flex items-center gap-2">
            <Icon className="shrink-0 text-diva-pink-700" size={16} aria-hidden /> {text}
          </li>
        ))}
      </ul>

      <div className="grid items-center lg:grid-cols-[58vw_1fr]">
        <div>
          <WipePhoto
            className="h-[min(72svh,125vw)] lg:h-[min(94svh,64vw)]"
            before={<Sink label="Before" />}
            after={<Sink label="After" />}
          />
          <p className="px-6 pt-3 text-center text-xs text-slate-600 sm:text-sm lg:text-left">
            Real turnover, Volusia County — before and after.
          </p>
        </div>
        <div className="relative px-6 py-12 sm:px-10 lg:max-w-2xl lg:px-[5vw] lg:py-24">
          <Perch size={1.2} className="right-14 top-24 lg:hidden" />
          <Perch size={1} className="bottom-24 right-12 lg:hidden" />
          <p className="eyebrow"><span className="stat-number block text-[clamp(4.5rem,9vw,8.5rem)] leading-none tracking-tight">550+</span> properties cleaned a year</p>
          <blockquote className="pull-quote mt-8 text-[1.7rem] italic leading-snug md:text-4xl md:leading-tight">
            &ldquo;From new construction to ultra luxury they have come through for me as a property manager.&rdquo;
          </blockquote>
          <p className="mt-4 text-sm text-slate-600">
            Darnell Hatcher, Property Manager ·{' '}
            <a href="/reviews" className="inline-flex min-h-11 items-center whitespace-nowrap font-medium text-diva-pink-700 hover:underline">Google review</a>
          </p>
          <div className="mt-5 border-t border-diva-sand-200 pt-5 text-sm leading-relaxed text-slate-600">
            <p><span className="stat-number text-3xl text-slate-900">2–4 hr</span> average turnover</p>
            <p>Available today · Emergency turnovers available</p>
          </div>
        </div>
      </div>
    </section>
  );
}
