import {
  ArrowRight,
  Bath,
  Building,
  Building2,
  Cpu,
  DoorOpen,
  Droplets,
  HardHat,
  Home,
  KeyRound,
  Layers,
  LayoutGrid,
  Lightbulb,
  Paintbrush,
  Palette,
  PenTool,
  UtensilsCrossed,
} from 'lucide-react';
import { useState } from 'react';
import {
  ABOUT_HIGHLIGHTS,
  CategoryGroup,
  EXHIBITOR_CATEGORIES,
  EXPO_IMAGES,
} from '../data/expoData';

interface AboutAndCategoriesProps {
  onSelectCategoryForBooking: (categoryName: string) => void;
}

const CATEGORY_TABS: { id: CategoryGroup; label: string }[] = [
  { id: 'all', label: 'All Categories (16)' },
  { id: 'realestate', label: 'Real Estate & Design' },
  { id: 'materials', label: 'Building Materials' },
  { id: 'interiors', label: 'Interiors & Tech' },
];

function CategoryIcon({ id }: { id: number }) {
  const cls = 'w-5 h-5';
  switch (id) {
    case 1:
      return <Building2 className={cls} />;
    case 2:
      return <Building className={cls} />;
    case 3:
      return <Home className={cls} />;
    case 4:
      return <KeyRound className={cls} />;
    case 5:
      return <PenTool className={cls} />;
    case 6:
      return <Palette className={cls} />;
    case 7:
      return <HardHat className={cls} />;
    case 8:
      return <Layers className={cls} />;
    case 9:
      return <LayoutGrid className={cls} />;
    case 10:
      return <Bath className={cls} />;
    case 11:
      return <Paintbrush className={cls} />;
    case 12:
      return <DoorOpen className={cls} />;
    case 13:
      return <Lightbulb className={cls} />;
    case 14:
      return <Droplets className={cls} />;
    case 15:
      return <UtensilsCrossed className={cls} />;
    default:
      return <Cpu className={cls} />;
  }
}

export default function AboutAndCategories({
  onSelectCategoryForBooking,
}: AboutAndCategoriesProps) {
  const [activeGroup, setActiveGroup] = useState<CategoryGroup>('all');
  const [aboutImgError, setAboutImgError] = useState(false);

  const visibleCategories =
    activeGroup === 'all'
      ? EXHIBITOR_CATEGORIES
      : EXHIBITOR_CATEGORIES.filter((cat) => cat.group === activeGroup);

  return (
    <>
      {/* 2. ABOUT THE EXPO */}
      <section id="about" className="py-20 lg:py-24 bg-arch-light">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-stretch">
            {/* Left Exhibition Visual */}
            <div className="lg:col-span-5 flex flex-col">
              <div className="relative h-full min-h-[380px] rounded-2xl overflow-hidden border border-[#1256A0]/15 bg-[#071B3A] shadow-[0_24px_54px_rgba(7,27,58,0.14)]">
                {!aboutImgError ? (
                  <img
                    src={EXPO_IMAGES.exhibitionHall}
                    alt="Kota Build Expo exhibition hall featuring architectural scale models and networking"
                    referrerPolicy="no-referrer"
                    onError={() => setAboutImgError(true)}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="w-full h-full bg-gradient-to-br from-[#071B3A] to-[#1256A0]" />
                )}
                <div
                  className="absolute inset-0"
                  style={{
                    background:
                      'linear-gradient(180deg, rgba(7,27,58,0.08) 40%, rgba(7,27,58,0.92) 100%)',
                  }}
                />
                <div className="absolute left-6 right-6 bottom-6 text-white">
                  <div className="text-xs font-semibold text-[#7EC1FF] mb-1">
                    City Park, Art Hill · Kota, Rajasthan
                  </div>
                  <h3 className="font-display font-bold text-xl sm:text-2xl leading-snug mb-2">
                    One Roof. Complete Industry Convergence.
                  </h3>
                  <p className="text-sm text-[#EAF4FF]/85 leading-relaxed">
                    Bringing builders, developers, architects, contractors, manufacturers, interior
                    designers, and property professionals together across two high-impact days.
                  </p>
                </div>
              </div>
            </div>

            {/* Right Editorial Narrative & 6 Pillars */}
            <div className="lg:col-span-7 flex flex-col justify-center">
              <p className="text-sm font-semibold text-[#1256A0] mb-2">About The Expo</p>
              <h2
                className="font-display font-extrabold text-[#071B3A] tracking-tight mb-4"
                style={{ fontSize: 'clamp(1.85rem, 3.2vw, 2.65rem)', textWrap: 'balance' }}
              >
                Rajasthan&apos;s Dedicated Marketplace for Building, Design &amp; Real Estate
              </h2>
              <p className="text-slate-600 text-base leading-relaxed mb-8">
                <strong>KOTA BUILD EXPO 2027</strong> is engineered as a high-trust business and
                discovery hub—connecting regional and national manufacturers, developers, and design
                leaders directly with institutional buyers, contractors, and homeowners.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
                {ABOUT_HIGHLIGHTS.map((item) => (
                  <div
                    key={item.code}
                    className="p-4 rounded-xl bg-white/90 border border-[#1256A0]/12 hover:bg-white hover:border-[#268BFF] shadow-[0_4px_14px_rgba(7,27,58,0.04)] transition-colors duration-200"
                  >
                    <div className="flex items-baseline gap-2.5 mb-1">
                      <span className="font-mono text-xs font-bold text-[#268BFF] tabular-nums">
                        {item.code}.
                      </span>
                      <h3 className="font-display font-bold text-sm sm:text-base text-[#071B3A]">
                        {item.title}
                      </h3>
                    </div>
                    <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                ))}
              </div>

              <div>
                <a
                  href="#stall-booking"
                  className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-xl font-semibold text-white bg-[#071B3A] hover:bg-[#1256A0] transition-colors duration-200 whitespace-nowrap"
                >
                  <span>Reserve Exhibition Space</span>
                  <ArrowRight className="w-4 h-4" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. EXHIBITOR CATEGORIES (16+) */}
      <section
        id="categories"
        className="py-20 lg:py-24 bg-arch-slate border-y border-[#1256A0]/12"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="max-w-2xl mx-auto text-center mb-10">
            <p className="text-sm font-semibold text-[#1256A0] mb-2">16+ Specialized Sectors</p>
            <h2
              className="font-display font-extrabold text-[#071B3A] tracking-tight mb-3"
              style={{ fontSize: 'clamp(1.85rem, 3.2vw, 2.65rem)', textWrap: 'balance' }}
            >
              Exhibitor Categories
            </h2>
            <p className="text-slate-600 text-base leading-relaxed">
              Browse all 16+ dedicated exhibition zones covering residential real estate, structural
              building materials, luxury interiors, and modern construction technology.
            </p>
          </div>

          {/* Interactive Category Filter Segmented Bar */}
          <div
            className="flex flex-wrap items-center justify-center gap-2 mb-10"
            role="tablist"
            aria-label="Filter Exhibitor Categories"
          >
            {CATEGORY_TABS.map((tab) => {
              const active = activeGroup === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveGroup(tab.id)}
                  className={`px-4 py-2 rounded-lg text-sm font-semibold transition-all duration-200 whitespace-nowrap shrink-0 cursor-pointer ${
                    active
                      ? 'bg-[#1256A0] text-white shadow-[0_6px_16px_rgba(18,86,160,0.28)]'
                      : 'bg-white text-[#071B3A] border border-[#1256A0]/15 hover:border-[#268BFF]'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          {/* 16+ Category Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {visibleCategories.map((cat) => (
              <article
                key={cat.id}
                className="group bg-white rounded-2xl border border-[#1256A0]/12 overflow-hidden flex flex-col hover:border-[#268BFF] hover:shadow-[0_14px_34px_rgba(7,27,58,0.1)] transition-all duration-200"
              >
                {/* Visual Header: Photorealistic thumbnail for anchor sectors or clean architectural blueprint header */}
                <div className="relative h-32 bg-gradient-to-br from-[#071B3A] via-[#0F2F5E] to-[#1256A0] overflow-hidden">
                  {cat.image ? (
                    <img
                      src={cat.image}
                      alt={cat.name}
                      referrerPolicy="no-referrer"
                      loading="lazy"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                  ) : (
                    <div
                      className="w-full h-full opacity-30"
                      style={{
                        backgroundImage:
                          'linear-gradient(rgba(255,255,255,0.16) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.16) 1px, transparent 1px)',
                        backgroundSize: '20px 20px',
                      }}
                    />
                  )}
                  <div
                    className="absolute inset-0"
                    style={{
                      background:
                        'linear-gradient(180deg, rgba(7,27,58,0.12) 0%, rgba(7,27,58,0.72) 100%)',
                    }}
                  />
                  <div className="absolute top-3 left-3.5 font-mono text-xs font-bold text-[#EAF4FF]/90 tabular-nums">
                    {cat.code}
                  </div>
                  <div className="absolute bottom-3 left-3.5 w-10 h-10 rounded-xl bg-gradient-to-br from-[#268BFF] to-[#1256A0] text-white flex items-center justify-center shadow-md">
                    <CategoryIcon id={cat.id} />
                  </div>
                </div>

                <div className="p-5 flex-1 flex flex-col">
                  <div className="text-xs font-medium text-[#1256A0] mb-1">{cat.groupLabel}</div>
                  <h3 className="font-display font-bold text-lg text-[#071B3A] mb-2">
                    {cat.name}
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed mb-4 flex-1">
                    {cat.description}
                  </p>
                  <button
                    type="button"
                    onClick={() => onSelectCategoryForBooking(cat.name)}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#1256A0] hover:text-[#268BFF] transition-colors cursor-pointer self-start"
                  >
                    <span>Book Stall</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
