import { ArrowRight, Calendar, Link, MapPin } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { EVENT_INFO, EXPO_IMAGES, MARQUEE_SECTORS } from '../data/expoData';

interface CountdownState {
  days: string;
  hours: string;
  minutes: string;
  seconds: string;
}

const TARGET_DATE = new Date('2027-01-16T10:00:00+05:30').getTime();

function computeCountdown(): CountdownState {
  const diff = Math.max(0, TARGET_DATE - Date.now());
  const d = Math.floor(diff / (1000 * 60 * 60 * 24));
  const h = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const m = Math.floor((diff / (1000 * 60)) % 60);
  const s = Math.floor((diff / 1000) % 60);
  return {
    days: String(d).padStart(2, '0'),
    hours: String(h).padStart(2, '0'),
    minutes: String(m).padStart(2, '0'),
    seconds: String(s).padStart(2, '0'),
  };
}

const STATS = [
  { target: 16, suffix: '+', label: 'Exhibitor Categories', detail: 'Complete build & real estate spectrum' },
  { target: 150, suffix: '+', label: 'Exhibitor Stalls', detail: 'Regional & national industry brands' },
  { target: 15000, suffix: '+', label: 'Expected Visitors', detail: 'Buyers, architects & trade dealers' },
  { target: 2, suffix: ' Days', label: 'Grand Exhibition', detail: '16–17 January 2027 in Kota' },
];

export default function HeroSection() {
  const [countdown, setCountdown] = useState<CountdownState>(() => computeCountdown());
  const [heroImgError, setHeroImgError] = useState(false);
  const [counts, setCounts] = useState<number[]>(STATS.map(() => 0));
  const statsRef = useRef<HTMLDivElement | null>(null);
  const animatedRef = useRef(false);

  useEffect(() => {
    const timer = setInterval(() => {
      setCountdown(computeCountdown());
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    const el = statsRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting && !animatedRef.current) {
          animatedRef.current = true;
          const duration = 1200;
          const start = performance.now();

          const frame = (now: number) => {
            const progress = Math.min((now - start) / duration, 1);
            const eased = 1 - Math.pow(1 - progress, 3);
            setCounts(STATS.map((item) => Math.floor(eased * item.target)));
            if (progress < 1) {
              requestAnimationFrame(frame);
            } else {
              setCounts(STATS.map((item) => item.target));
            }
          };

          requestAnimationFrame(frame);
        }
      },
      { threshold: 0.25 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <>
      <section
        id="hero"
        className="relative min-h-screen flex items-center pt-28 pb-16 overflow-hidden bg-[#071B3A] text-white"
      >
        {/* Background Visual */}
        <div className="absolute inset-0 z-0">
          {!heroImgError ? (
            <img
              src={EXPO_IMAGES.heroSkyline}
              alt="Modern luxury skyscrapers and contemporary real estate architecture at twilight"
              referrerPolicy="no-referrer"
              onError={() => setHeroImgError(true)}
              className="w-full h-full object-cover"
            />
          ) : (
            <div className="w-full h-full bg-gradient-to-br from-[#071B3A] via-[#1256A0] to-[#071B3A]" />
          )}
          {/* Dark blue gradient scrim ensuring high contrast (>= 4.5:1) */}
          <div
            className="absolute inset-0"
            style={{
              background:
                'linear-gradient(110deg, rgba(7,27,58,0.94) 0%, rgba(7,27,58,0.84) 52%, rgba(18,86,160,0.68) 100%)',
            }}
          />
          <div
            className="absolute inset-0 opacity-20 pointer-events-none"
            style={{
              backgroundImage:
                'linear-gradient(rgba(255,255,255,0.08) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.08) 1px, transparent 1px)',
              backgroundSize: '56px 56px',
            }}
          />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 w-full">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
            {/* Left Dominant Editorial Column */}
            <div className="lg:col-span-7 flex flex-col justify-center">
              {/* Unboxed Clean Typographic Metadata */}
              <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs sm:text-sm font-medium text-[#EAF4FF]/85 mb-5">
                <span className="text-[#69B4FF] font-semibold">Rajasthan&apos;s Premier Trade Expo</span>
                <span aria-hidden="true" className="text-white/40">·</span>
                <span>16+ Exhibitor Categories</span>
                <span aria-hidden="true" className="text-white/40">·</span>
                <span>Kota, Rajasthan</span>
              </div>

              <h1
                className="font-display font-extrabold tracking-tight text-white leading-[1.06] mb-4"
                style={{ fontSize: 'clamp(2.4rem, 5vw, 4.15rem)', textWrap: 'balance' }}
              >
                KOTA BUILD EXPO 2027
              </h1>

              <p className="font-display text-xl sm:text-2xl font-bold text-[#268BFF] tracking-wide mb-2">
                {EVENT_INFO.tagline}
              </p>

              <p className="text-base sm:text-lg text-[#EAF4FF]/90 font-medium mb-8 max-w-xl">
                Real Estate <span className="text-[#268BFF] mx-1.5">|</span> Construction{' '}
                <span className="text-[#268BFF] mx-1.5">|</span> Interiors
              </p>

              {/* Event Date & Venue Cards */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-xl mb-9">
                <div className="flex items-center gap-3.5 p-4 rounded-xl bg-[#071B3A]/75 border border-white/15 backdrop-blur-md">
                  <div className="w-10 h-10 rounded-lg bg-[#268BFF]/20 border border-[#268BFF]/35 flex items-center justify-center text-[#7EC1FF] shrink-0">
                    <Calendar className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-xs text-[#EAF4FF]/70">Event Dates</div>
                    <div className="font-display font-bold text-white text-sm sm:text-base">
                      {EVENT_INFO.dates}
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-3.5 p-4 rounded-xl bg-[#071B3A]/75 border border-white/15 backdrop-blur-md">
                  <div className="w-10 h-10 rounded-lg bg-[#268BFF]/20 border border-[#268BFF]/35 flex items-center justify-center text-[#7EC1FF] shrink-0">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-xs text-[#EAF4FF]/70">Exhibition Venue</div>
                    <div className="font-display font-bold text-white text-sm sm:text-base">
                      {EVENT_INFO.shortVenue}
                    </div>
                  </div>
                </div>
              </div>

              {/* Primary & Secondary CTA Buttons */}
              <div className="flex flex-wrap items-center gap-4">
                <a
                  href="/booking"
                  className="inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-xl font-semibold text-white bg-gradient-to-r from-[#268BFF] to-[#1256A0] hover:from-[#3A99FF] hover:to-[#1765BA] shadow-[0_14px_32px_rgba(38,139,255,0.38)] transition-all duration-200 whitespace-nowrap shrink-0"
                >
                  <span>Book Your Stall</span>
                  <ArrowRight className="w-4 h-4" />
                </a>

                <a
                  href="#categories"
                  className="inline-flex items-center justify-center px-7 py-3.5 rounded-xl font-semibold text-white bg-white/10 border border-white/30 hover:bg-white hover:text-[#071B3A] backdrop-blur-md transition-all duration-200 whitespace-nowrap shrink-0"
                >
                  Explore Expo
                </a>
              </div>
            </div>

            {/* Right Glassmorphic Countdown & Architectural Showcase Panel */}
            <div className="lg:col-span-5 flex flex-col">
              <div className="h-full flex flex-col justify-between rounded-2xl bg-[#071B3A]/78 border border-white/18 backdrop-blur-xl p-6 shadow-[0_28px_64px_rgba(4,17,38,0.5)]">
                {/* 2 Architectural Preview Images */}
                <div className="grid grid-cols-2 gap-3 mb-6">
                  <div className="relative h-40 rounded-xl overflow-hidden border border-white/15 bg-[#1256A0]/30">
                    <img
                      src={EXPO_IMAGES.luxuryVilla}
                      alt="Luxury residential villas and real estate projects"
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#071B3A]/85 via-transparent to-transparent" />
                    <span className="absolute left-3 bottom-2.5 text-xs font-semibold text-white">
                      Real Estate
                    </span>
                  </div>

                  <div className="relative h-40 rounded-xl overflow-hidden border border-white/15 bg-[#1256A0]/30">
                    <img
                      src={EXPO_IMAGES.luxuryInterior}
                      alt="Modern luxury interiors and modular kitchens"
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#071B3A]/85 via-transparent to-transparent" />
                    <span className="absolute left-3 bottom-2.5 text-xs font-semibold text-white">
                      Luxury Interiors
                    </span>
                  </div>
                </div>

                {/* Live Animated Countdown Timer */}
                <div>
                  <div className="flex items-center justify-between text-xs font-semibold text-[#EAF4FF]/80 mb-3">
                    <span>Countdown to Expo Opening</span>
                    <span className="text-[#7EC1FF] font-mono tabular-nums">16 Jan 2027 · 10:00 IST</span>
                  </div>

                  <div
                    className="grid grid-cols-4 gap-2.5 mb-6"
                    role="timer"
                    aria-label="Countdown to Kota Build Expo 2027"
                  >
                    {[
                      { value: countdown.days, label: 'Days' },
                      { value: countdown.hours, label: 'Hours' },
                      { value: countdown.minutes, label: 'Minutes' },
                      { value: countdown.seconds, label: 'Seconds' },
                    ].map((unit) => (
                      <div
                        key={unit.label}
                        className="rounded-xl bg-white/7 border border-white/12 py-3.5 px-2 text-center"
                      >
                        <div className="font-mono tabular-nums text-2xl sm:text-3xl font-bold text-white leading-none">
                          {unit.value}
                        </div>
                        <div className="text-[11px] font-medium text-[#8AC4FF] mt-1.5">
                          {unit.label}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="pt-4 border-t border-white/12 flex items-center justify-between gap-3 text-xs sm:text-sm text-[#EAF4FF]/85">
                  <span className="truncate">{EVENT_INFO.venue}</span>
                  <a
                    href="#event-details"
                    className="font-semibold text-[#69B4FF] hover:text-white transition-colors whitespace-nowrap shrink-0"
                  >
                    View Map →
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Scrolling Sector Marquee */}
      <div
        className="marquee-container bg-[#071B3A] border-y border-[#268BFF]/25 py-3.5 overflow-hidden"
        aria-label="Featured Exhibition Sectors"
      >
        <div className="animate-marquee">
          {[...MARQUEE_SECTORS, ...MARQUEE_SECTORS].map((sector, idx) => (
            <div
              key={`${sector}-${idx}`}
              className="flex items-center gap-5 px-6 text-xs sm:text-sm font-display font-semibold tracking-wide text-[#EAF4FF] whitespace-nowrap"
            >
              <span className="w-1.5 h-1.5 rotate-45 bg-[#268BFF] shrink-0" aria-hidden="true" />
              <span>{sector}</span>
            </div>
          ))}
        </div>
      </div>

      {/* 4-Column Animated Statistics Strip */}
      <section
        ref={statsRef}
        aria-label="Exhibition Key Figures"
        className="bg-gradient-to-b from-[#EAF4FF] to-white border-b border-[#1256A0]/12 py-12"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {STATS.map((stat, idx) => (
            <div
              key={stat.label}
              className="bg-white rounded-2xl border border-[#1256A0]/12 p-6 text-center shadow-[0_8px_24px_rgba(7,27,58,0.05)] hover:border-[#268BFF] transition-colors duration-200"
            >
              <div className="font-display font-extrabold text-3xl sm:text-4xl text-[#1256A0] tabular-nums leading-tight mb-1">
                {counts[idx].toLocaleString('en-IN')}
                {stat.suffix}
              </div>
              <div className="font-display font-bold text-base text-[#071B3A]">{stat.label}</div>
              <div className="text-xs text-slate-600 mt-1">{stat.detail}</div>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
