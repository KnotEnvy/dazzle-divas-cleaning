import SiteHeader from './SiteHeader';
import Footer from '../Footer';
import StickyQuotePill from '../motion/StickyQuotePill';

export default function PageShell({ children }) {
  return (
    <div className="flex min-h-screen flex-col bg-white">
      <SiteHeader />
      <main className="flex-grow pt-20">{children}</main>
      <Footer />
      {/* Clears the docked phone bar, so it never covers the end of the footer. */}
      <div aria-hidden className="h-[calc(3.7rem+max(0.625rem,env(safe-area-inset-bottom)))] bg-slate-900 md:hidden print:hidden" />
      <nav aria-label="Quick contact"><StickyQuotePill /></nav>
    </div>
  );
}
