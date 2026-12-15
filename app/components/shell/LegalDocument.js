import Breadcrumbs from './Breadcrumbs';
import PrintButton from './PrintButton';
import ReadingTrail from '../inner-local/ReadingTrail';

// Terms and privacy, set like a host guide: one quiet column, hairlines between
// the sections, and the contents list alongside.

/** One titled clause. The name sits in the margin on wider screens. */
export function Clause({ title, children }) {
  return (
    <div className="grid gap-x-8 gap-y-1.5 md:grid-cols-[12rem_1fr]">
      <h3 className="font-semibold leading-snug text-slate-900 md:pt-0.5">{title}</h3>
      <div>{children}</div>
    </div>
  );
}

export function List({ items }) {
  return (
    <ul className="list-disc space-y-2 pl-5 marker:text-diva-pink-600">
      {items.map((item) => <li key={item}>{item}</li>)}
    </ul>
  );
}

/** Phone, email and town. The street address is never published. */
export function Contact({ label }) {
  return (
    <div className="space-y-5">
      <Clause title={label}>
        <p className="flex flex-col items-start">
          <a href="tel:+13863015775" className="inline-flex min-h-11 items-center font-semibold text-slate-900 underline underline-offset-4 hover:text-diva-pink-700 md:min-h-8">(386) 301-5775</a>
          <a href="mailto:info@dazzledivascleaning.com" className="inline-flex min-h-11 items-center font-semibold text-slate-900 underline underline-offset-4 hover:text-diva-pink-700 md:min-h-8">info@dazzledivascleaning.com</a>
        </p>
      </Clause>
      <Clause title="Business location"><p>Daytona Beach, FL</p></Clause>
    </div>
  );
}

export default function LegalDocument({ title, effectiveDate, lastUpdated, intro, sections }) {
  const toc = [{ id: 'intro', title: 'Introduction' }, ...sections];
  return (
    <article className="leading-relaxed text-slate-700">
      <header className="bg-diva-sand-100">
        <div className="container mx-auto px-6 pb-12 pt-8 md:pb-16 md:pt-12">
          <Breadcrumbs items={[{ name: 'Home', href: '/' }, { name: title }]} />
          <h1 className="display-title mt-6 text-slate-900 md:mt-10">{title}</h1>
          <div className="mt-6 flex flex-wrap items-center gap-x-8 gap-y-1">
            <p><strong className="font-semibold text-slate-900">Effective Date:</strong> {effectiveDate}</p>
            <p><strong className="font-semibold text-slate-900">Last Updated:</strong> {lastUpdated}</p>
            <PrintButton />
          </div>
        </div>
      </header>

      <div className="container mx-auto px-6 pb-20 pt-10 md:pb-28 md:pt-16 lg:grid lg:grid-cols-[minmax(0,1fr)_17rem] lg:gap-16 xl:gap-24">
        <aside className="hidden lg:col-start-2 lg:row-start-1 lg:block print:hidden">
          <nav aria-label="On this page" className="sticky top-28">
            <p className="mb-4 font-display text-xl text-slate-900">On this page</p>
            <ReadingTrail items={toc.map(({ id, title: name }) => ({ id, title: name }))} />
          </nav>
        </aside>

        <div className="min-w-0 max-w-3xl lg:col-start-1 lg:row-start-1">
          <details className="group mb-10 border-y border-slate-300 lg:hidden print:hidden">
            <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between font-semibold text-slate-900 [&::-webkit-details-marker]:hidden">
              On this page
              <span aria-hidden className="text-2xl font-normal text-diva-pink-700 transition-transform group-open:rotate-45">+</span>
            </summary>
            <nav aria-label="On this page" className="pb-4">
              <ol>
                {toc.map(({ id, title: name }) => (
                  <li key={id}><a href={`#${id}`} className="flex min-h-11 items-center py-1.5 leading-snug">{name}</a></li>
                ))}
              </ol>
            </nav>
          </details>

          <div id="intro" className="scroll-mt-28 text-lg md:text-xl md:leading-relaxed">{intro}</div>

          {sections.map(({ id, title: name, content }) => (
            <section key={id} id={id} aria-labelledby={`${id}-heading`} className="mt-12 scroll-mt-20 border-t border-slate-300 pt-10 md:mt-16 md:pt-12">
              <h2 id={`${id}-heading`} className="font-display text-3xl leading-tight text-slate-900 md:text-4xl">{name}</h2>
              <div className="mt-6 space-y-6 md:mt-8">{content}</div>
            </section>
          ))}
        </div>
      </div>
    </article>
  );
}
