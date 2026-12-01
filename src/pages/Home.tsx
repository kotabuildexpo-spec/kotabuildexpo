import HeroSection from '../components/HeroSection';
import AboutAndCategories from '../components/AboutAndCategories';
import WhyVisitAndGallery from '../components/WhyVisitAndGallery';
import ContactSection from './ContactSection';

interface HomeProps {
  onSelectCategoryForBooking: (categoryName: string) => void;
}

export default function Home({ onSelectCategoryForBooking }: HomeProps) {
  return (
    <>
      <HeroSection />
      <AboutAndCategories onSelectCategoryForBooking={onSelectCategoryForBooking} />
      <WhyVisitAndGallery />
      <ContactSection />
    </>
  );
}