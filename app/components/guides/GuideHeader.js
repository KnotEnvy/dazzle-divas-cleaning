import Breadcrumbs from '../shell/Breadcrumbs';

// Server component. Dark title band shared by the /guides index and every
// guide. Renders the page's only <h1>. Breadcrumbs (client) emits the
// BreadcrumbList JSON-LD. No hero photo on purpose: guides are text-first,
// and the h1 paints immediately instead of waiting on an image.
export default function GuideHeader({ eyebrow, title, dek, breadcrumbs, children }) {
  return (
    <header className="relative overflow-hidden bg-slate-900 text-white">
      <div className="relative container mx-auto px-6 pt-12 pb-14 md:pt-16 md:pb-20">
        <Breadcrumbs items={breadcrumbs} theme="dark" />
        <div className="mt-8 max-w-3xl">
          {eyebrow && (
            <p className="eyebrow text-diva-pink-200">
              {eyebrow}
            </p>
          )}
          <h1 className="display-title mt-6">
            {title}
          </h1>
          {dek && (
            <p className="mt-5 text-lg leading-relaxed text-white/85 md:text-xl">{dek}</p>
          )}
          {children}
        </div>
      </div>
    </header>
  );
}
