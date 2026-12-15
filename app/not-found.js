// app/not-found.js

import Image from 'next/image';
import Link from 'next/link';
import SiteHeader from './components/shell/SiteHeader';
import LostButterfly from './components/inner-local/LostButterfly';
import s from './components/inner-local/lost.module.css';

export const metadata = {
  title: 'Page Not Found',
  description:
    'That page does not exist. Find vacation rental cleaning services and service areas across Volusia County, Florida.',
  robots: { index: false, follow: true },
};

const destinations = [
  { href: '/', label: 'Home', detail: 'Start over from the top' },
  {
    href: '/services/vacation-rental-turnover',
    label: 'Vacation rental turnover',
    detail: '2-4 hour guest-ready turnovers',
  },
  { href: '/cleaning/daytona-beach', label: 'Service areas', detail: 'Daytona, Ormond, New Smyrna' },
  { href: '/faq', label: 'FAQ', detail: 'Booking, pricing, and scope' },
];

// Next.js sends this page's markup inside every other page's payload, so it stays
// small: the header and these links are enough to get home, without the footer.
export default function NotFound() {
  return (
    <>
      <SiteHeader />
      <main className="bg-white pt-20">
        <section className="relative min-h-[max(38rem,calc(100svh-5rem))] overflow-hidden bg-slate-200">
          <div aria-hidden="true" className="absolute inset-0">
            <div className={s.sky}>
              <Image src="/images/story/scene/dawn-sky.webp" alt="" fill sizes="100vw" loading="eager" fetchPriority="low" className="object-cover object-bottom" />
            </div>
            <div className={s.water}>
              <Image src="/images/story/scene/ocean.webp" alt="" fill sizes="(max-width: 767px) 250vw, 100vw" loading="eager" fetchPriority="low" className="object-cover object-bottom" />
            </div>
            <div className={s.wash} />
            <div className={s.dune}>
              <Image
                src="/images/story/scene/dune.webp"
                alt=""
                width={2560}
                height={960}
                sizes="(max-width: 767px) 330vw, 100vw"
                loading="eager" fetchPriority="low"
                className="h-auto w-full"
              />
            </div>
            <p className={`font-display ${s.numerals}`}><span>4</span><span>4</span></p>
          </div>
          <LostButterfly>
            <p className="eyebrow text-diva-pink-900">Error 404</p>
            <h1 className="display-title mt-3 max-w-3xl text-slate-950">We couldn&apos;t find that page</h1>
            <p className="mt-4 max-w-xl text-lg leading-relaxed text-slate-900">
              The link may be out of date, or the page may have moved. Here are the places most people are looking for.
            </p>
          </LostButterfly>
        </section>

        <div className="container mx-auto px-6 py-14 md:py-20">
          <ul className="grid border-t border-slate-300 md:grid-cols-2 md:gap-x-16">
            {destinations.map(({ href, label, detail }) => (
              <li key={href} className="border-b border-slate-300">
                <Link href={href} className="group flex items-center justify-between gap-6 py-5">
                  <span>
                    <span className="block font-display text-2xl text-slate-900 group-hover:text-diva-pink-700">{label}</span>
                    <span className="mt-1 block text-slate-600">{detail}</span>
                  </span>
                  <span aria-hidden="true" className="text-2xl text-diva-pink-700 transition-transform group-hover:translate-x-1.5">&rarr;</span>
                </Link>
              </li>
            ))}
          </ul>

          <div className="mt-10 flex flex-wrap gap-3">
            <Link href="/#contact" className="quote-link">Get a free quote</Link>
            <a
              href="tel:+13863015775"
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-slate-400 px-6 py-3 font-semibold text-slate-900 hover:border-slate-900"
            >
              Call (386) 301-5775
            </a>
          </div>
        </div>
      </main>
    </>
  );
}
