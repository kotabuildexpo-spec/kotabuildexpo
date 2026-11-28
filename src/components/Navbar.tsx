import { Menu, X } from 'lucide-react';
import { useEffect, useState } from 'react';

interface NavbarProps {
  activeSection: string;
}

const NAV_LINKS = [
  { href: '#about', label: 'About' },
  { href: '#categories', label: 'Categories' },
  { href: '#gallery', label: 'Gallery' },
  { href: '#event-details', label: 'Venue' },
  { href: '#contact', label: 'Contact' },
];

export default function Navbar({ activeSection }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 36);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-200 ${
          scrolled
            ? 'bg-[#071B3A]/92 backdrop-blur-lg border-b border-[#268BFF]/20 py-3 shadow-[0_10px_30px_rgba(4,17,38,0.28)]'
            : 'bg-[#071B3A]/55 backdrop-blur-md border-b border-white/10 py-4'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 flex items-center justify-between gap-8">
          {/* Zone 1: Single-line Brand Wordmark */}
          <a
            href="#hero"
            className="flex items-center gap-2.5 text-white font-display font-extrabold text-base sm:text-lg tracking-tight whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#268BFF] rounded"
          >
            <svg
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="#268BFF"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
              className="shrink-0"
            >
              <path d="M3 21h18" />
              <path d="M5 21V6l7-3 7 3v15" />
              <path d="M9 9h1M14 9h1M9 13h1M14 13h1M10 21v-4h4v4" />
            </svg>
            <span>KOTA BUILD EXPO 2027</span>
          </a>

          {/* Zone 2: 5 concise single-line text links */}
          <nav aria-label="Primary Navigation" className="hidden md:flex items-center gap-7">
            {NAV_LINKS.map((link) => {
              const isActive = activeSection === link.href.slice(1);
              return (
                <a
                  key={link.href}
                  href={link.href}
                  className={`relative text-sm font-medium whitespace-nowrap shrink-0 py-1 transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#268BFF] rounded ${
                    isActive ? 'text-white' : 'text-[#EAF4FF]/80 hover:text-white'
                  }`}
                >
                  {link.label}
                  <span
                    className={`absolute left-0 bottom-0 h-0.5 bg-[#268BFF] transition-all duration-200 ${
                      isActive ? 'w-full' : 'w-0'
                    }`}
                  />
                </a>
              );
            })}
          </nav>

          {/* Zone 3: 1 primary CTA button + mobile menu trigger */}
          <div className="flex items-center gap-3 shrink-0">
            <a
              href="#stall-booking"
              className="hidden sm:inline-flex items-center justify-center px-5 py-2.5 rounded-lg text-sm font-semibold text-white bg-gradient-to-r from-[#268BFF] to-[#1256A0] hover:from-[#3897FF] hover:to-[#1664BA] shadow-[0_8px_20px_rgba(38,139,255,0.3)] transition-all duration-200 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              Book Your Stall
            </a>

            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Open navigation menu"
              aria-expanded={mobileOpen}
              className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-lg bg-white/10 border border-white/20 text-white hover:bg-white/20 transition-colors"
            >
              <Menu className="w-5 h-5" />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div
          className="fixed inset-0 z-50 bg-[#071B3A]/98 backdrop-blur-xl flex flex-col justify-between p-6 md:hidden"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile Navigation"
        >
          <div className="flex items-center justify-between">
            <span className="font-display font-extrabold text-white text-lg tracking-tight">
              KOTA BUILD EXPO 2027
            </span>
            <button
              type="button"
              onClick={() => setMobileOpen(false)}
              aria-label="Close navigation menu"
              className="inline-flex items-center justify-center w-11 h-11 rounded-lg bg-white/10 border border-white/20 text-white"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <nav className="flex flex-col gap-5 my-auto">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="font-display text-2xl font-bold text-white hover:text-[#268BFF] transition-colors py-1"
              >
                {link.label}
              </a>
            ))}
            <a
              href="#stall-booking"
              onClick={() => setMobileOpen(false)}
              className="mt-4 inline-flex items-center justify-center px-6 py-3.5 rounded-xl font-semibold text-white bg-gradient-to-r from-[#268BFF] to-[#1256A0] text-center"
            >
              Book Your Stall
            </a>
          </nav>

          <p className="text-xs text-[#EAF4FF]/60">
            16–17 January 2027 · City Park, Art Hill, Kota
          </p>
        </div>
      )}
    </>
  );
}
