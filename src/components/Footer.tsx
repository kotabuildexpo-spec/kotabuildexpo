import { Instagram, MessageCircle } from 'lucide-react';
import { Link } from 'react-router-dom';
import { EVENT_INFO } from '../data/expoData';

export default function Footer() {
  return (
    <>
      <footer className="bg-arch-navy text-[#EAF4FF]/85 pt-16 pb-8 border-t border-[#268BFF]/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 pb-12 border-b border-white/10">
            <div>
              <div className="font-display font-extrabold text-lg text-white mb-1">
                {EVENT_INFO.name}
              </div>
              <p className="text-sm font-semibold text-[#69B4FF] mb-3">{EVENT_INFO.tagline}</p>
              <p className="text-sm text-[#EAF4FF]/70 leading-relaxed">
                Kota, Rajasthan&apos;s flagship trade exhibition for Real Estate, Construction,
                Building Materials &amp; Interior Design.
              </p>
            </div>

            <div>
              <h4 className="font-display font-bold text-white text-sm mb-4">Quick Links</h4>
              <ul className="space-y-2.5 text-sm">
                <li>
                  <Link to="/#about" className="hover:text-[#69B4FF] transition-colors">
                    About The Expo
                  </Link>
                </li>
                <li>
                  <Link to="/#categories" className="hover:text-[#69B4FF] transition-colors">
                    Exhibitor Categories
                  </Link>
                </li>
                <li>
                  <Link to="/#why-visit" className="hover:text-[#69B4FF] transition-colors">
                    Why Visit
                  </Link>
                </li>
                <li>
                  <Link to="/#gallery" className="hover:text-[#69B4FF] transition-colors">
                    Exhibition Gallery
                  </Link>
                </li>
                <li>
                  <Link to="/booking" className="hover:text-[#69B4FF] transition-colors">
                    Book Your Stall &amp; Venue
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="font-display font-bold text-white text-sm mb-4">Event Details</h4>
              <ul className="space-y-2.5 text-sm text-[#EAF4FF]/80">
                <li className="font-semibold text-white">{EVENT_INFO.name}</li>
                <li>{EVENT_INFO.dates}</li>
                <li>{EVENT_INFO.venue}</li>
                <li>{EVENT_INFO.timings}</li>
              </ul>
            </div>

            <div>
              <h4 className="font-display font-bold text-white text-sm mb-4">
                Contact &amp; Social
              </h4>
              <ul className="space-y-2.5 text-sm">
                <li>
                  <a href="tel:+919785594000" className="hover:text-[#69B4FF] transition-colors">
                    +91 9785594000
                  </a>
                </li>
                <li>
                  <a href="tel:+917340016167" className="hover:text-[#69B4FF] transition-colors">
                    +91 7340016167
                  </a>
                </li>
                <li>
                  <a
                    href={`mailto:${EVENT_INFO.email}`}
                    className="hover:text-[#69B4FF] transition-colors break-all"
                  >
                    {EVENT_INFO.email}
                  </a>
                </li>
              </ul>
              <a
                href={EVENT_INFO.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-white/8 border border-white/15 text-white text-sm font-semibold hover:bg-[#1256A0] transition-colors"
              >
                <Instagram className="w-4 h-4" />
                <span>{EVENT_INFO.instagramHandle}</span>
              </a>
            </div>
          </div>

          <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs sm:text-sm text-[#EAF4FF]/65">
            <span>Copyright © 2027 Kota Build Expo.</span>
            <span>Real Estate · Construction · Interiors</span>
          </div>
        </div>
      </footer>

      {/* Floating WhatsApp Enquiry Button */}
      <a
        href={`https://wa.me/${EVENT_INFO.whatsappNumber}?text=${encodeURIComponent(
          'Hello Kota Build Expo 2027, I would like details regarding stall booking and event participation.'
        )}`}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="WhatsApp Enquiry"
        className="fixed right-4 bottom-4 sm:right-6 sm:bottom-6 z-40 inline-flex items-center gap-2 px-4 py-3 sm:px-5 sm:py-3 rounded-full bg-[#128C7E] hover:bg-[#0E7468] text-white font-semibold text-sm shadow-[0_12px_28px_rgba(18,140,126,0.42)] transition-transform duration-200 hover:-translate-y-0.5"
      >
        <MessageCircle className="w-5 h-5 shrink-0" />
        <span className="hidden sm:inline whitespace-nowrap">WhatsApp Enquiry</span>
      </a>
    </>
  );
}