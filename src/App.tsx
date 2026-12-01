import { useEffect, useState } from 'react';
import { BrowserRouter, Routes, Route, useNavigate, useLocation } from 'react-router-dom';
import ExpoAssistant from './components/ExpoAssistant';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import BookingVenuePage from './pages/BookingVenuePage';

const SECTION_IDS = [
  'hero',
  'about',
  'categories',
  'why-visit',
  'posters',
  'gallery',
  'contact',
];

function AppContent() {
  const [preloaderDone, setPreloaderDone] = useState(false);
  const [activeSection, setActiveSection] = useState('hero');
  const [selectedCategory, setSelectedCategory] = useState('');

  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    const timer = setTimeout(() => {
      setPreloaderDone(true);
    }, 750);
    return () => clearTimeout(timer);
  }, []);

  // Handle hash links like /#about or /#contact across pages
  useEffect(() => {
    if (location.hash) {
      const targetId = location.hash.replace('#', '');
      setTimeout(() => {
        const el = document.getElementById(targetId);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth' });
        }
      }, 100);
    }
  }, [location]);

  useEffect(() => {
    if (location.pathname !== '/') {
      setActiveSection('');
      return;
    }

    const handleScroll = () => {
      const scrollPos = window.scrollY + 140;
      let current = 'hero';
      for (const id of SECTION_IDS) {
        const el = document.getElementById(id);
        if (el && el.offsetTop <= scrollPos) {
          current = id;
        }
      }
      setActiveSection(current);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [location.pathname]);

  function handleSelectCategoryForBooking(categoryName: string) {
    setSelectedCategory(categoryName);
    navigate('/booking');
  }

  return (
    <div className="min-h-screen bg-[#F4F7FC] text-[#071B3A]">
      {/* Branded Loading Animation Overlay */}
      <div
        aria-hidden={preloaderDone}
        className={`fixed inset-0 z-50 flex flex-col items-center justify-center bg-arch-navy transition-opacity duration-500 ${
          preloaderDone ? 'opacity-0 pointer-events-none invisible' : 'opacity-100'
        }`}
      >
        <div className="w-16 h-16 rounded-2xl bg-[#1256A0]/35 border border-[#268BFF]/50 flex items-center justify-center mb-5 shadow-[0_0_40px_rgba(38,139,255,0.28)]">
          <svg
            width="32"
            height="32"
            viewBox="0 0 24 24"
            fill="none"
            stroke="#7EC1FF"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M3 21h18" />
            <path d="M5 21V6l7-3 7 3v15" />
            <path d="M9 9h1M14 9h1M9 13h1M14 13h1M10 21v-4h4v4" />
          </svg>
        </div>
        <div className="font-display font-extrabold text-white text-xl tracking-wider text-center">
          KOTA BUILD EXPO 2027
        </div>
        <div className="text-xs font-medium text-[#7EC1FF] tracking-[0.22em] mt-1.5 mb-5">
          Build • Connect • Grow
        </div>
        <div className="w-52 h-1 rounded-full bg-white/15 overflow-hidden">
          <div className="h-full w-full bg-gradient-to-r from-[#268BFF] to-[#9CD0FF] animate-sweep" />
        </div>
      </div>

      <Navbar activeSection={activeSection} />

      <main>
        <Routes>
          <Route
            path="/"
            element={<Home onSelectCategoryForBooking={handleSelectCategoryForBooking} />}
          />
          <Route
            path="/booking"
            element={<BookingVenuePage selectedCategory={selectedCategory} />}
          />
        </Routes>
      </main>

      <Footer />
      <ExpoAssistant />
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <AppContent />
    </BrowserRouter>
  );
}