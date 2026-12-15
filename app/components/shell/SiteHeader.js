'use client';

import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu, X, Phone, ChevronDown } from 'lucide-react';

const services = [
  { name: 'All Services', href: '/services' },
  { name: 'Vacation Rental Turnover', href: '/services/vacation-rental-turnover' },
  { name: 'Emergency Cleaning', href: '/services/emergency-cleaning' },
  { name: 'Property Management', href: '/services/property-management' },
  { name: 'Residential House Cleaning', href: '/services/residential-house-cleaning' },
  { name: 'Deep Cleaning', href: '/services/deep-cleaning' },
  { name: 'Eco-Friendly Cleaning', href: '/services/eco-friendly-cleaning' },
  { name: 'Move-In & Move-Out', href: '/services/move-in-move-out-cleaning' },
  { name: 'Pricing', href: '/pricing' },
];

const cities = [
  { name: 'All Service Areas', href: '/cleaning' },
  { name: 'Daytona Beach', href: '/cleaning/daytona-beach' },
  { name: 'Daytona Beach Shores', href: '/cleaning/daytona-beach-shores' },
  { name: 'Ormond Beach', href: '/cleaning/ormond-beach' },
  { name: 'Ormond-by-the-Sea', href: '/cleaning/ormond-by-the-sea' },
  { name: 'New Smyrna Beach', href: '/cleaning/new-smyrna-beach' },
  { name: 'Port Orange', href: '/cleaning/port-orange' },
  { name: 'Ponce Inlet', href: '/cleaning/ponce-inlet' },
];

const resources = [
  { name: 'Pricing', href: '/pricing' },
  { name: 'About Us', href: '/about' },
  { name: 'Host Guides', href: '/guides' },
  { name: 'FAQ', href: '/faq' },
];

export default function SiteHeader() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const progressRef = useRef(null);

  useEffect(() => {
    let rafId = 0;
    const update = () => {
      rafId = 0;
      const bar = progressRef.current;
      if (!bar) return;
      const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
      const ratio = maxScroll > 0 ? Math.min(1, Math.max(0, window.scrollY / maxScroll)) : 0;
      bar.style.transform = `scaleX(${ratio})`;
    };
    const onScroll = () => {
      if (!rafId) rafId = window.requestAnimationFrame(update);
    };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-slate-900/90 backdrop-blur-md border-b border-white/10 print:hidden">
      <div
        ref={progressRef}
        aria-hidden
        style={{ transform: 'scaleX(0)' }}
        className="absolute bottom-0 left-0 right-0 h-0.5 origin-left bg-gradient-to-r from-diva-pink-500 via-diva-cyan-400 to-diva-gold-400 transition-transform duration-75 ease-out will-change-transform"
      />
      <nav aria-label="Main" className="container mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          <Link href="/" prefetch={false} className="flex items-center gap-2 min-[375px]:gap-3 group" aria-label="Dazzle Divas Cleaning Vacation Rental Specialists home">
            <Image
              src="/images/Divas_logo-pink.jpg"
              alt=""
              width={48}
              height={48}
              className="h-12 w-12 rounded-full transition-transform group-hover:scale-105"
            />
            <div className="hidden min-[350px]:block md:hidden lg:block">
              <span className="block text-base font-bold sm:text-lg text-white leading-tight">Dazzle Divas Cleaning{' '}</span>
              <span className="block text-xs text-diva-pink-300">Vacation Rental Specialists</span>
            </div>
          </Link>

          <div className="hidden md:flex items-center gap-4 lg:gap-8">
            <DesktopDropdown label="Services" items={services} />
            <DesktopDropdown label="Service Areas" items={cities} />
            <DesktopDropdown label="Resources" items={resources} />
            <Link
              href="/#contact"
              prefetch={false}
              className="inline-flex min-h-11 items-center text-white/90 hover:text-diva-pink-300 font-medium transition-colors"
            >
              Contact
            </Link>
            <a
              href="tel:+13863015775"
              className="inline-flex items-center gap-2 bg-gradient-to-r from-diva-pink-600 to-diva-pink-700 text-white px-5 min-h-11 rounded-full font-semibold hover:shadow-glow-pink transition-shadow whitespace-nowrap"
            >
              <Phone size={16} aria-hidden />
              Call Now
            </a>
          </div>

          {/* Phones: one tap to call from any inner page, without opening the menu. */}
          <a
            href="tel:+13863015775"
            aria-label="Call (386) 301-5775"
            className="ml-auto min-[375px]:mr-1 grid size-11 flex-none place-items-center rounded-full bg-diva-pink-700 text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-diva-pink-300 md:hidden"
          >
            <Phone size={18} aria-hidden />
          </a>
          <button
            type="button"
            className="-mr-2.5 grid size-11 flex-none place-items-center rounded-full text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-diva-pink-300 md:hidden"
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileOpen}
            aria-controls="site-menu"
            onClick={() => setMobileOpen((v) => !v)}
          >
            {mobileOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {mobileOpen && (
          <div
            id="site-menu"
            onKeyDown={(event) => event.key === 'Escape' && setMobileOpen(false)}
            className="-mx-6 mt-4 max-h-[calc(100svh-5rem)] overflow-y-auto overscroll-contain border-t border-white/10 px-6 pb-8 pt-5 md:hidden"
          >
            {/* Call and quote first: most people who open this menu are ready to talk. */}
            <div className="grid grid-cols-2 gap-3">
              <a
                href="tel:+13863015775"
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-diva-pink-700 px-3 font-semibold text-white"
              >
                <Phone size={16} aria-hidden />
                Call Now
              </a>
              <Link
                href="/#contact"
                prefetch={false}
                onClick={() => setMobileOpen(false)}
                className="inline-flex min-h-12 items-center justify-center rounded-full border border-white/40 px-3 font-semibold text-white"
              >
                Contact
              </Link>
            </div>
            <MobileGroup label="Services" items={services} onNavigate={() => setMobileOpen(false)} />
            <MobileGroup label="Service Areas" items={cities} onNavigate={() => setMobileOpen(false)} />
            <MobileGroup label="Resources" items={resources} onNavigate={() => setMobileOpen(false)} />
          </div>
        )}
      </nav>
    </header>
  );
}

function DesktopDropdown({ label, items }) {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const hover = (next) => (event) => {
    // Touch fires enter right before click, which would open and shut it again.
    if (event.pointerType === 'mouse') setOpen(next);
  };
  return (
    <div
      className="relative"
      onPointerEnter={hover(true)}
      onPointerLeave={hover(false)}
      onBlur={(event) => !event.currentTarget.contains(event.relatedTarget) && setOpen(false)}
      onKeyDown={(event) => {
        if (event.key !== 'Escape' || !open) return;
        setOpen(false);
        event.currentTarget.querySelector('button').focus();
      }}
    >
      <button
        type="button"
        className="inline-flex min-h-11 items-center gap-1 whitespace-nowrap text-white/90 hover:text-diva-pink-300 font-medium transition-colors"
        aria-expanded={open}
        onClick={(event) => setOpen((v) => (event.nativeEvent.pointerType === 'mouse' ? true : !v))}
      >
        {label}
        <ChevronDown
          size={14}
          aria-hidden
          className={`transition-transform ${open ? 'rotate-180' : ''}`}
        />
      </button>
      {open && (
        <div className="absolute left-0 top-full pt-3 min-w-[250px]">
          <ul className="max-h-[calc(100svh-5.5rem)] overflow-y-auto overscroll-contain bg-slate-900/95 backdrop-blur-md border border-white/10 rounded-xl shadow-xl py-2">
            {items.map((item) => {
              const current = pathname === item.href;
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    aria-current={current ? 'page' : undefined}
                    onClick={() => setOpen(false)}
                    className={`flex min-h-10 items-center px-4 py-2 text-sm hover:bg-white/10 hover:text-diva-pink-300 transition-colors ${
                      current ? 'text-diva-pink-300' : 'text-white/90'
                    }`}
                  >
                    {item.name}
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      )}
    </div>
  );
}

function MobileGroup({ label, items, onNavigate }) {
  const pathname = usePathname();
  return (
    <div className="mt-7">
      <p className="mb-1 border-b border-white/15 pb-2 font-display text-xl text-white">{label}</p>
      <ul className="grid grid-cols-2 gap-x-4">
        {items.map((item) => (
          <li key={item.href}>
            <Link
              href={item.href}
              onClick={onNavigate}
              aria-current={pathname === item.href ? 'page' : undefined}
              className={`flex min-h-11 items-center py-1.5 text-[0.95rem] leading-tight hover:text-diva-pink-300 ${
                pathname === item.href ? 'text-diva-pink-300' : 'text-white/90'
              }`}
            >
              {item.name}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
