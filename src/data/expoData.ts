export type CategoryGroup = 'all' | 'realestate' | 'materials' | 'interiors';

export interface ExhibitorCategory {
  id: number;
  code: string;
  name: string;
  group: Exclude<CategoryGroup, 'all'>;
  groupLabel: string;
  description: string;
  image?: string;
}

export interface GalleryItem {
  id: number;
  category: 'architecture' | 'interiors' | 'construction' | 'expo';
  tag: string;
  title: string;
  caption: string;
  image: string;
}

export interface PosterItem {
  id: number;
  title: string;
  subtitle: string;
  image: string;
}

export interface WhyVisitItem {
  number: string;
  title: string;
  description: string;
}

export const OFFICIAL_POSTERS: PosterItem[] = [
  {
    id: 1,
    title: 'Why Visit Kota Build Expo 2027',
    subtitle: 'Exhibition Pavilions · Flats, Villas, Materials & Builders',
    image: '/assets/aistudio/Kota_Build_Expo_2027_Poster__16__f177aefd.png',
  },
  {
    id: 2,
    title: "Kota's Biggest Building Expo 2027",
    subtitle: 'Keynotes · Live Workshops · 16+ Exhibitor Categories',
    image: '/assets/aistudio/Kota_Build_Expo_2027_Poster__17__65548640.png',
  },
  {
    id: 3,
    title: 'Your Dream Home Awaits',
    subtitle: 'Explore · Invest · Build across 6 Core Sectors',
    image: '/assets/aistudio/Kota_Build_Expo_2027_Poster__14___1__ad8c9df0.png',
  },
  {
    id: 4,
    title: 'Target Exhibitors Directory',
    subtitle: 'Builders, Architects, Interiors, Contractors & Tech',
    image: '/assets/aistudio/Kota_Build_Expo_2027_Poster__15__938a7460.png',
  },
  {
    id: 5,
    title: 'Construction & Real Estate Expo',
    subtitle: 'One-Stop Destination for Homes & Property Investments',
    image: '/assets/aistudio/Kota_Build_Expo_2027_Promotional_Poster__3___1__365e56fa.png',
  },
  {
    id: 6,
    title: 'Plan · Build · Own · Grow',
    subtitle: 'Residential Plots, Villas, Flats & Interior Solutions',
    image: '/assets/aistudio/Kota_Build_Expo_2027_Promotional_Poster__4__1e41638c.png',
  },
  {
    id: 7,
    title: 'Official Expo Highlights Showcase',
    subtitle: 'Explore · Compare · Invest — City Park, Art Hill, Kota',
    image: '/assets/aistudio/Kota_Build_Expo_2027_Promotional_Poster__3__365e56fa.png',
  },
];

export const EXPO_IMAGES = {
  heroSkyline: '/src/assets/images/hero_kota_skyline_1795868113432.jpg',
  exhibitionHall: '/src/assets/images/expo_exhibition_hall_1795868114176.jpg',
  luxuryInterior: '/src/assets/images/luxury_interior_living_1795868114056.jpg',
  constructionSite: '/src/assets/images/construction_engineering_1795868114379.jpg',
  materialsShowroom: '/src/assets/images/architectural_materials_1795868115055.jpg',
  luxuryVilla: '/src/assets/images/luxury_villa_township_1795868115394.jpg',
} as const;

export const EVENT_INFO = {
  name: 'KOTA BUILD EXPO 2027',
  tagline: 'Build • Connect • Grow',
  subtitle: 'Real Estate | Construction | Interiors',
  dates: '16–17 January 2027',
  timings: '10:00 AM – 08:00 PM Daily',
  venue: 'City Park, Art Hill, Kota, Rajasthan, India',
  shortVenue: 'City Park, Art Hill, Kota',
  phones: ['+91 9785594000', '+91 7340016167'],
  whatsappNumber: '919785594000',
  email: 'kotabuildexpo@gmail.com',
  instagramUrl: 'https://www.instagram.com/kotabuildexpo/',
  instagramHandle: '@kotabuildexpo',
  mapEmbedUrl: 'https://maps.google.com/maps?q=City+Park,+Art+Hill,+Kota,+Rajasthan,+India&t=&z=15&ie=UTF8&iwloc=&output=embed',
  mapDirectionsUrl: 'https://www.google.com/maps/search/?api=1&query=City+Park+Art+Hill+Kota+Rajasthan+India',
};

export const MARQUEE_SECTORS = [
  'Builders & Developers',
  'Luxury Flats & Apartments',
  'Plots & Villas',
  'Architectural Studios',
  'Interior Designers',
  'Cement & Structural Steel',
  'Italian Marble & Tiles',
  'Designer Sanitaryware',
  'Modular Kitchens',
  'Smart Electrical & Lighting',
  'Construction Technology',
  'Flooring & Facades',
];

export const EXHIBITOR_CATEGORIES: ExhibitorCategory[] = [
  {
    id: 1,
    code: '01',
    name: 'Builders & Developers',
    group: 'realestate',
    groupLabel: 'Real Estate & Design',
    description: 'Integrated townships, commercial complexes, and RERA-registered landmark developments.',
    image: EXPO_IMAGES.heroSkyline,
  },
  {
    id: 2,
    code: '02',
    name: 'Flats & Apartments',
    group: 'realestate',
    groupLabel: 'Real Estate & Design',
    description: 'High-rise 2, 3 & 4 BHK residences, penthouses, and smart urban living spaces.',
    image: EXPO_IMAGES.luxuryVilla,
  },
  {
    id: 3,
    code: '03',
    name: 'Plots & Villas',
    group: 'realestate',
    groupLabel: 'Real Estate & Design',
    description: 'Gated residential plots, duplex bungalows, and curated luxury villa communities.',
    image: EXPO_IMAGES.luxuryVilla,
  },
  {
    id: 4,
    code: '04',
    name: 'Property Dealers',
    group: 'realestate',
    groupLabel: 'Real Estate & Design',
    description: 'Verified real estate advisory, commercial leasing, and investment portfolio specialists.',
  },
  {
    id: 5,
    code: '05',
    name: 'Architects',
    group: 'realestate',
    groupLabel: 'Real Estate & Design',
    description: 'Urban master planners, sustainable building consultants, and BIM design practices.',
  },
  {
    id: 6,
    code: '06',
    name: 'Interior Designers',
    group: 'interiors',
    groupLabel: 'Interiors & Tech',
    description: 'Turnkey luxury interiors, bespoke spatial styling, and residential & commercial decor.',
    image: EXPO_IMAGES.luxuryInterior,
  },
  {
    id: 7,
    code: '07',
    name: 'Contractors',
    group: 'materials',
    groupLabel: 'Building Materials',
    description: 'Civil, MEP, and turnkey EPC contracting partners for residential and industrial builds.',
    image: EXPO_IMAGES.constructionSite,
  },
  {
    id: 8,
    code: '08',
    name: 'Cement & Steel',
    group: 'materials',
    groupLabel: 'Building Materials',
    description: 'High-strength OPC/PPC cement, Fe-550D TMT bars, and structural steel solutions.',
    image: EXPO_IMAGES.constructionSite,
  },
  {
    id: 9,
    code: '09',
    name: 'Tiles & Marble',
    group: 'materials',
    groupLabel: 'Building Materials',
    description: 'Italian marble, Kota stone, porcelain slabs, granite, and architectural wall cladding.',
    image: EXPO_IMAGES.materialsShowroom,
  },
  {
    id: 10,
    code: '10',
    name: 'Sanitaryware',
    group: 'interiors',
    groupLabel: 'Interiors & Tech',
    description: 'Designer bath fittings, wellness showers, ceramic suites, and water-saving fixtures.',
    image: EXPO_IMAGES.materialsShowroom,
  },
  {
    id: 11,
    code: '11',
    name: 'Paints & Wallpapers',
    group: 'interiors',
    groupLabel: 'Interiors & Tech',
    description: 'Weatherproof exterior coatings, textured mineral finishes, and custom wall coverings.',
  },
  {
    id: 12,
    code: '12',
    name: 'Doors & Windows',
    group: 'materials',
    groupLabel: 'Building Materials',
    description: 'Acoustic uPVC & thermal-break aluminium fenestration, WPC frames, and security doors.',
  },
  {
    id: 13,
    code: '13',
    name: 'Electrical & Lighting',
    group: 'interiors',
    groupLabel: 'Interiors & Tech',
    description: 'Architectural LED lighting, modular switchgear, smart automation, and power systems.',
  },
  {
    id: 14,
    code: '14',
    name: 'Flooring',
    group: 'interiors',
    groupLabel: 'Interiors & Tech',
    description: 'Engineered hardwood, SPC waterproof planks, terrazzo, and outdoor deck surfaces.',
  },
  {
    id: 15,
    code: '15',
    name: 'Modular Kitchen',
    group: 'interiors',
    groupLabel: 'Interiors & Tech',
    description: 'Precision-built modular kitchens, quartz islands, built-in appliances, and wardrobes.',
    image: EXPO_IMAGES.luxuryInterior,
  },
  {
    id: 16,
    code: '16',
    name: 'Construction Technology',
    group: 'materials',
    groupLabel: 'Building Materials',
    description: 'Precast systems, solar-integrated roofing, site machinery, and green building tech.',
  },
];

export const ABOUT_HIGHLIGHTS = [
  {
    code: '01',
    title: 'Business Networking',
    description: 'Connect face-to-face with builders, developers, architects, and key trade decision-makers.',
  },
  {
    code: '02',
    title: 'New Business Opportunities',
    description: 'Expand dealer networks, launch new product lines, and secure high-value project contracts.',
  },
  {
    code: '03',
    title: 'Latest Building Materials',
    description: 'Source next-generation structural steel, cement, architectural stone, glazing, and finishes.',
  },
  {
    code: '04',
    title: 'Modern Construction Technology',
    description: 'Evaluate smart building automation, precast engineering, and energy-efficient systems.',
  },
  {
    code: '05',
    title: 'Real Estate Investment Opportunities',
    description: 'Compare verified flats, townships, commercial hubs, and residential plots across Kota.',
  },
  {
    code: '06',
    title: 'Interior & Home Solutions',
    description: 'Explore modular kitchens, designer lighting, sanitaryware, flooring, and turnkey decor.',
  },
];

export const WHY_VISIT_ITEMS: WhyVisitItem[] = [
  {
    number: '01',
    title: 'Discover latest building materials',
    description: 'Inspect and compare structural composites, natural marble, acoustic fenestration, and sustainable finishes firsthand.',
  },
  {
    number: '02',
    title: 'Explore modern construction technology',
    description: 'See smart home automation, precast building methods, solar integration, and precision engineering tools in action.',
  },
  {
    number: '03',
    title: 'Connect directly with manufacturers',
    description: 'Speak directly with brand principals and OEMs to negotiate project pricing, bulk supply, and distributorships.',
  },
  {
    number: '04',
    title: 'Meet architects and interior designers',
    description: 'Consult experienced design studios for space planning, material specification, and turnkey home transformation.',
  },
  {
    number: '05',
    title: 'Compare products and solutions',
    description: 'Evaluate durability, technical specs, warranties, and cost-efficiency across 16+ categories under one roof.',
  },
  {
    number: '06',
    title: 'Discover property and investment opportunities',
    description: 'Access exclusive expo offers on residential apartments, gated plots, luxury villas, and commercial properties.',
  },
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 1,
    category: 'architecture',
    tag: 'Modern Architecture',
    title: 'Commercial & Residential Skylines',
    caption: 'Modern Architecture — High-Rise Glass Towers & Urban Landmark Developments',
    image: EXPO_IMAGES.heroSkyline,
  },
  {
    id: 2,
    category: 'interiors',
    tag: 'Luxury Interiors',
    title: 'Contemporary Living & Modular Kitchens',
    caption: 'Luxury Interiors — Bookmatched Italian Marble Islands & Architectural Lighting',
    image: EXPO_IMAGES.luxuryInterior,
  },
  {
    id: 3,
    category: 'construction',
    tag: 'Construction Projects',
    title: 'Precision Civil & Steel Engineering',
    caption: 'Construction Projects — Structural Steel, Formwork & Curtain Wall Execution',
    image: EXPO_IMAGES.constructionSite,
  },
  {
    id: 4,
    category: 'construction',
    tag: 'Building Materials',
    title: 'Marble, Travertine & Architectural Hardware',
    caption: 'Building Materials — Curated Natural Stone, Sanitaryware & Engineered Timber',
    image: EXPO_IMAGES.materialsShowroom,
  },
  {
    id: 5,
    category: 'expo',
    tag: 'Exhibition Stalls',
    title: 'Executive Brand Pavilions & Scale Models',
    caption: 'Exhibition Stalls — International-Standard Trade Booths & B2B Networking Lounges',
    image: EXPO_IMAGES.exhibitionHall,
  },
  {
    id: 6,
    category: 'architecture',
    tag: 'Real Estate Projects',
    title: 'Gated Villas & Township Estates',
    caption: 'Real Estate Projects — Contemporary Villa Architecture & Landscaped Courtyards',
    image: EXPO_IMAGES.luxuryVilla,
  },
];
