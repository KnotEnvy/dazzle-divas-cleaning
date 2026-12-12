// app/components/Layout.js
import Footer from './Footer';
import SmoothScroll from './SmoothScroll';

export default function Layout({ children }) {
  return (
    <div className="flex flex-col min-h-screen">
      <SmoothScroll />
      {/* Head metadata is provided by app/layout.js */}
      <main className="flex-grow">
        <div className="relative w-full">{children}</div>
      </main>
      <Footer />
      {/* Clears the fixed mobile CTA bar so it never covers the footer */}
      <div aria-hidden="true" className="h-[68px] md:hidden" />
    </div>
  );
}
