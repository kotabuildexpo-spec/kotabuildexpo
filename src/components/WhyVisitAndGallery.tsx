import {
  ChevronLeft,
  ChevronRight,
  Compass,
  Cpu,
  Factory,
  Home,
  Layers,
  Maximize2,
  Scale,
  X,
} from 'lucide-react';
import { useEffect, useState } from 'react';
import { GALLERY_ITEMS, GalleryItem, OFFICIAL_POSTERS, WHY_VISIT_ITEMS } from '../data/expoData';

type GalleryFilter = 'all' | GalleryItem['category'];

const GALLERY_FILTERS: { id: GalleryFilter; label: string }[] = [
  { id: 'all', label: 'All Showcase' },
  { id: 'architecture', label: 'Architecture & Real Estate' },
  { id: 'interiors', label: 'Luxury Interiors' },
  { id: 'construction', label: 'Construction & Materials' },
  { id: 'expo', label: 'Exhibition Stalls' },
];

interface LightboxEntry {
  image: string;
  title: string;
  caption: string;
}

function WhyIcon({ index }: { index: number }) {
  const cls = 'w-5 h-5';
  switch (index) {
    case 0:
      return <Layers className={cls} />;
    case 1:
      return <Cpu className={cls} />;
    case 2:
      return <Factory className={cls} />;
    case 3:
      return <Compass className={cls} />;
    case 4:
      return <Scale className={cls} />;
    default:
      return <Home className={cls} />;
  }
}

export default function WhyVisitAndGallery() {
  const [galleryFilter, setGalleryFilter] = useState<GalleryFilter>('all');
  const [lightboxState, setLightboxState] = useState<{
    items: LightboxEntry[];
    index: number;
  } | null>(null);

  const visibleGallery =
    galleryFilter === 'all'
      ? GALLERY_ITEMS
      : GALLERY_ITEMS.filter((item) => item.category === galleryFilter);

  useEffect(() => {
    if (!lightboxState) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxState(null);
      if (e.key === 'ArrowLeft') {
        setLightboxState((prev) =>
          prev
            ? {
                ...prev,
                index: (prev.index - 1 + prev.items.length) % prev.items.length,
              }
            : null
        );
      }
      if (e.key === 'ArrowRight') {
        setLightboxState((prev) =>
          prev
            ? {
                ...prev,
                index: (prev.index + 1) % prev.items.length,
              }
            : null
        );
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [lightboxState]);

  const activeLightboxItem =
    lightboxState && lightboxState.items[lightboxState.index]
      ? lightboxState.items[lightboxState.index]
      : null;

  function openGalleryLightbox(startIdx: number) {
    setLightboxState({
      items: visibleGallery.map((g) => ({
        image: g.image,
        title: g.title,
        caption: g.caption,
      })),
      index: startIdx,
    });
  }

  function openPosterLightbox(startIdx: number) {
    setLightboxState({
      items: OFFICIAL_POSTERS.map((p) => ({
        image: p.image,
        title: p.title,
        caption: `${p.title} — ${p.subtitle}`,
      })),
      index: startIdx,
    });
  }

  return (
    <>
      {/* 4. WHY VISIT KOTA BUILD EXPO? */}
      <section
        id="why-visit"
        className="relative py-20 lg:py-24 bg-arch-navy text-white overflow-hidden"
      >
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6">
          <div className="max-w-2xl mx-auto text-center mb-14">
            <p className="text-sm font-semibold text-[#69B4FF] mb-2">Visitor Advantages</p>
            <h2
              className="font-display font-extrabold text-white tracking-tight mb-3"
              style={{ fontSize: 'clamp(1.85rem, 3.2vw, 2.65rem)', textWrap: 'balance' }}
            >
              Why Visit KOTA BUILD EXPO?
            </h2>
            <p className="text-[#EAF4FF]/80 text-base leading-relaxed">
              Whether you are building a home, specifying materials for a commercial complex, or
              exploring Kota real estate investments, two days here save months of market research.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {WHY_VISIT_ITEMS.map((item, idx) => (
              <div
                key={item.number}
                className="rounded-2xl bg-white/6 border border-white/12 p-7 backdrop-blur-md hover:bg-[#1256A0]/25 hover:border-[#268BFF]/55 transition-all duration-200"
              >
                <div className="flex items-center justify-between mb-5">
                  <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-[#268BFF] to-[#1256A0] text-white flex items-center justify-center shadow-[0_8px_20px_rgba(38,139,255,0.3)]">
                    <WhyIcon index={idx} />
                  </div>
                  <span className="font-mono text-lg font-bold text-[#8AC4FF]/55 tabular-nums">
                    {item.number}
                  </span>
                </div>
                <h3 className="font-display font-bold text-lg text-white mb-2 capitalize">
                  {item.title}
                </h3>
                <p className="text-sm text-[#EAF4FF]/78 leading-relaxed">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* OFFICIAL EXPO POSTERS SHOWCASE (ALL 7 UPLOADED ASSETS) */}
      <section
        id="posters"
        className="py-20 lg:py-24 bg-arch-slate border-b border-[#1256A0]/12"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="max-w-2xl mx-auto text-center mb-12">
            <p className="text-sm font-semibold text-[#1256A0] mb-2">
              Official Event Campaigns
            </p>
            <h2
              className="font-display font-extrabold text-[#071B3A] tracking-tight mb-3"
              style={{ fontSize: 'clamp(1.85rem, 3.2vw, 2.65rem)', textWrap: 'balance' }}
            >
              Official Expo Posters &amp; Brochures
            </h2>
            <p className="text-slate-600 text-base leading-relaxed">
              Explore the official KOTA BUILD EXPO 2027 showcase posters featuring target
              exhibitors, visitor benefits, and real estate highlights. Click any poster to zoom.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {OFFICIAL_POSTERS.map((poster, idx) => (
              <button
                key={poster.id}
                type="button"
                onClick={() => openPosterLightbox(idx)}
                className="group bg-white rounded-2xl border border-[#1256A0]/15 overflow-hidden text-left shadow-[0_10px_28px_rgba(7,27,58,0.08)] hover:border-[#268BFF] hover:shadow-[0_18px_40px_rgba(7,27,58,0.14)] transition-all duration-200 flex flex-col cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#268BFF]"
              >
                <div className="relative aspect-[4/5] w-full bg-[#061630] p-2.5 overflow-hidden">
                  <img
                    src={poster.image}
                    alt={poster.title}
                    referrerPolicy="no-referrer"
                    loading="lazy"
                    className="w-full h-full object-contain rounded-lg group-hover:scale-[1.03] transition-transform duration-300"
                  />
                  <span className="absolute top-4 right-4 w-9 h-9 rounded-lg bg-[#071B3A]/80 border border-white/20 text-white flex items-center justify-center opacity-85 group-hover:opacity-100 group-hover:bg-[#268BFF] transition-all">
                    <Maximize2 className="w-4 h-4" />
                  </span>
                </div>
                <div className="p-4 border-t border-[#1256A0]/10">
                  <h3 className="font-display font-bold text-sm sm:text-base text-[#071B3A] leading-snug mb-1">
                    {poster.title}
                  </h3>
                  <p className="text-xs text-slate-600 leading-relaxed">{poster.subtitle}</p>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* 5. EXHIBITION GALLERY */}
      <section id="gallery" className="py-20 lg:py-24 bg-arch-light">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="max-w-2xl mx-auto text-center mb-10">
            <p className="text-sm font-semibold text-[#1256A0] mb-2">Visual Showcase</p>
            <h2
              className="font-display font-extrabold text-[#071B3A] tracking-tight mb-3"
              style={{ fontSize: 'clamp(1.85rem, 3.2vw, 2.65rem)', textWrap: 'balance' }}
            >
              Exhibition Gallery
            </h2>
            <p className="text-slate-600 text-base leading-relaxed">
              Modern architecture, luxury interiors, active construction engineering, building
              materials, exhibition stalls, and residential real estate projects.
            </p>
          </div>

          <div
            className="flex flex-wrap items-center justify-center gap-2 mb-10"
            role="tablist"
            aria-label="Filter Exhibition Gallery"
          >
            {GALLERY_FILTERS.map((filter) => {
              const active = galleryFilter === filter.id;
              return (
                <button
                  key={filter.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => {
                    setGalleryFilter(filter.id);
                    setLightboxState(null);
                  }}
                  className={`px-4 py-2 rounded-lg text-sm font-semibold transition-all duration-200 whitespace-nowrap shrink-0 cursor-pointer ${
                    active
                      ? 'bg-[#1256A0] text-white shadow-[0_6px_16px_rgba(18,86,160,0.28)]'
                      : 'bg-white text-[#071B3A] border border-[#1256A0]/15 hover:border-[#268BFF]'
                  }`}
                >
                  {filter.label}
                </button>
              );
            })}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {visibleGallery.map((item, idx) => (
              <button
                key={item.id}
                type="button"
                onClick={() => openGalleryLightbox(idx)}
                className="group relative h-72 rounded-2xl overflow-hidden border border-[#1256A0]/15 bg-[#071B3A] text-left cursor-pointer shadow-[0_10px_28px_rgba(7,27,58,0.08)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#268BFF]"
              >
                <img
                  src={item.image}
                  alt={item.title}
                  referrerPolicy="no-referrer"
                  loading="lazy"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div
                  className="absolute inset-0"
                  style={{
                    background:
                      'linear-gradient(180deg, rgba(7,27,58,0.05) 35%, rgba(7,27,58,0.92) 100%)',
                  }}
                />
                <div className="absolute inset-x-0 bottom-0 p-5 text-white">
                  <div className="text-xs font-semibold text-[#7EC1FF] mb-1">{item.tag}</div>
                  <h3 className="font-display font-bold text-lg leading-snug">{item.title}</h3>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Lightbox Modal (Shared for Official Posters & Architectural Gallery) */}
      {activeLightboxItem && lightboxState && (
        <div
          className="fixed inset-0 z-50 bg-[#071B3A]/95 backdrop-blur-md flex items-center justify-center p-4 sm:p-8"
          role="dialog"
          aria-modal="true"
          aria-label={activeLightboxItem.title}
          onClick={(e) => {
            if (e.target === e.currentTarget) setLightboxState(null);
          }}
        >
          <button
            type="button"
            onClick={() => setLightboxState(null)}
            aria-label="Close preview"
            className="fixed top-5 right-5 w-11 h-11 rounded-full bg-white/12 border border-white/25 text-white flex items-center justify-center hover:bg-[#268BFF] transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>

          {lightboxState.items.length > 1 && (
            <>
              <button
                type="button"
                onClick={() =>
                  setLightboxState((prev) =>
                    prev
                      ? {
                          ...prev,
                          index: (prev.index - 1 + prev.items.length) % prev.items.length,
                        }
                      : null
                  )
                }
                aria-label="Previous image"
                className="fixed left-4 sm:left-8 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-white/12 border border-white/25 text-white flex items-center justify-center hover:bg-[#268BFF] transition-colors cursor-pointer"
              >
                <ChevronLeft className="w-6 h-6" />
              </button>

              <button
                type="button"
                onClick={() =>
                  setLightboxState((prev) =>
                    prev
                      ? {
                          ...prev,
                          index: (prev.index + 1) % prev.items.length,
                        }
                      : null
                  )
                }
                aria-label="Next image"
                className="fixed right-4 sm:right-8 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-white/12 border border-white/25 text-white flex items-center justify-center hover:bg-[#268BFF] transition-colors cursor-pointer"
              >
                <ChevronRight className="w-6 h-6" />
              </button>
            </>
          )}

          <div className="max-w-4xl w-full text-center">
            <img
              src={activeLightboxItem.image}
              alt={activeLightboxItem.title}
              referrerPolicy="no-referrer"
              className="max-h-[78vh] w-auto mx-auto rounded-2xl border border-white/20 shadow-2xl mb-4"
            />
            <p className="text-white font-display font-semibold text-base sm:text-lg">
              {activeLightboxItem.caption}
            </p>
          </div>
        </div>
      )}
    </>
  );
}
