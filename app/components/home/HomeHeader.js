'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { AnimatePresence, motion } from 'framer-motion';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import { ArrowUp, Menu, X } from 'lucide-react';
import { scrollBehavior } from '../../hooks/useSmoothScroll';

const navigation = [
  { name: 'Services', href: '#services' },
  { name: 'Portfolio', href: '#portfolio' },
  { name: 'Why Us', href: '#why-choose-us' },
  { name: 'Testimonials', href: '#testimonials' },
  { name: 'FAQ', href: '/faq' },
  { name: 'Contact', href: '#contact' }
];

function NavLink({ href, ...props }) {
  return href.startsWith('#') ? <a href={href} {...props} /> : <Link href={href} {...props} />;
}

export default function HomeHeader() {
  const reducedMotion = useReducedMotion();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [showBackToTop, setShowBackToTop] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const y = window.scrollY;
      setIsScrolled(y > 10);
      setShowBackToTop(y > 800);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      {/*
        Modern Header — untinted glass on scroll.

        OWNER DECISION (Aug 2026, after real-world testing on device): no
        background tint at all. Just the blur, with pink-400 links reading
        over whatever scrolls underneath. A solid white bar and a white/70
        frosted tint were both built, tested, and rejected — this is the look
        that won. Do not "fix" it back.

        Known, accepted trade-off: pink-400 (#f472b6) over a white section
        measures 2.65:1, below the WCAG AA 4.5:1 minimum for body text. The
        owner has confirmed this twice. If it ever needs revisiting, the way
        to keep this exact look AND pass AA is a darker link colour rather
        than a background tint.
      */}
      <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled ? 'backdrop-blur-md shadow-lg' : 'bg-transparent'}`}>
        <nav className="container mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <Link href="/" aria-label="Dazzle Divas Cleaning Vacation Rental Specialists home" className="flex items-center space-x-3 rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pink-600 focus-visible:ring-offset-2">
              <Image src="/images/Divas_logo-pink.jpg" alt="Dazzle Divas Cleaning logo" width={48} height={48} className="h-12 w-12 rounded-full" />
              <div>
                <span className="block text-lg font-bold text-diva-pink-400">
                  Dazzle Divas Cleaning{' '}
                </span>
                <span className="block text-xs text-diva-pink-600">
                  Vacation Rental Specialists
                </span>
              </div>
            </Link>

            <div className="hidden lg:flex items-center space-x-8">
              {navigation.map((item) => (
                <NavLink
                  key={item.name}
                  href={item.href}
                  className="text-diva-pink-400 hover:text-pink-600 font-medium transition-colors rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pink-600 focus-visible:ring-offset-2"
                >
                  {item.name}
                </NavLink>
              ))}
              <a href="tel:+13863015775" className="bg-gradient-to-r from-pink-600 to-pink-700 text-white px-6 py-2 rounded-full font-semibold hover:shadow-lg transition-all duration-300">
                Call Now
              </a>
            </div>

            <button
              className="lg:hidden -mr-2 p-3 rounded-lg text-diva-pink-400"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              aria-label={isMenuOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={isMenuOpen}
              aria-controls="mobile-menu"
            >
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </nav>

        {/* Mobile Menu */}
        <AnimatePresence>
          {isMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={reducedMotion ? { duration: 0 } : undefined}
              id="mobile-menu"
              className="lg:hidden bg-diva-navy-950 border-t border-white/10 overflow-hidden"
            >
              <div className="container mx-auto px-6 py-4 space-y-1">
                {navigation.map((item) => (
                  <NavLink
                    key={item.name}
                    href={item.href}
                    className="block text-white hover:text-diva-pink-300 font-medium py-3 min-h-[44px]"
                    onClick={() => setIsMenuOpen(false)}
                  >
                    {item.name}
                  </NavLink>
                ))}
                <a href="tel:+13863015775" className="!mt-4 block bg-pink-600 text-white px-6 py-3 rounded-full font-semibold text-center min-h-[44px]">
                  Call (386) 301-5775
                </a>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* Scroll to top button */}
      {showBackToTop && (
        <button
          type="button"
          onClick={() => window.scrollTo({ top: 0, behavior: scrollBehavior() })}
          aria-label="Back to top"
          className="fixed bottom-24 right-4 md:bottom-6 md:right-6 flex h-12 w-12 items-center justify-center bg-pink-600 text-white rounded-full shadow-lg hover:bg-pink-700 transition-colors duration-300 z-40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
        >
          <ArrowUp className="w-5 h-5" aria-hidden="true" />
        </button>
      )}
    </>
  );
}
