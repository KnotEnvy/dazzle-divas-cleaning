import SiteHeader from './SiteHeader';
import Footer from '../Footer';
import StickyQuotePill from '../motion/StickyQuotePill';

export default function PageShell({ children }) {
  return (
    <div className="flex flex-col min-h-screen bg-white">
      <SiteHeader />
      <main className="flex-grow pt-20">{children}</main>
      <Footer />
      <nav aria-label="Quick contact"><StickyQuotePill /></nav>
    </div>
  );
}
