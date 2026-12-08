import { useEffect, useState } from 'react';
import { MotionConfig } from 'framer-motion';
import { LanguageProvider } from './context/LanguageContext';
import { Navbar } from './components/layout/Navbar';
import { Footer } from './components/layout/Footer';
import { HeroSection } from './components/sections/HeroSection';
import { AboutSection } from './components/sections/AboutSection';
import { MenuSection } from './components/sections/MenuSection';
import { SpecialitiesSection } from './components/sections/SpecialitiesSection';
import { GallerySection } from './components/sections/GallerySection';
import { ChefsSection } from './components/sections/ChefsSection';
import { ReviewsSection } from './components/sections/ReviewsSection';
import { LocationSection } from './components/sections/LocationSection';
import { ContactSection } from './components/sections/ContactSection';
import { BotanicalCursor } from './components/ui/BotanicalCursor';
import { ScrollingChefIcon } from './components/ui/ScrollingChefIcon';
import { PageTransitionCurtain } from './components/ui/MotionPrimitives';
import { ReservationModal } from './components/ui/ReservationModal';
import { CuisineFlagSlider } from './components/ui/CuisineFlagSlider';
import type { MenuCategoryId } from './types/restaurant';

export function App() {
  const [reserveOpen, setReserveOpen] = useState(false);
  const [activeMenuCategory, setActiveMenuCategory] = useState<MenuCategoryId>('all');

  useEffect(() => {
    const targetId = window.location.hash.slice(1);
    if (!targetId) return;

    window.requestAnimationFrame(() => {
      window.requestAnimationFrame(() => {
        document.getElementById(targetId)?.scrollIntoView({ block: 'start' });
      });
    });
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <LanguageProvider>
        <div className="relative min-h-screen bg-noir-900 text-white">
          <PageTransitionCurtain />
          <BotanicalCursor />

          <Navbar onOpenReserve={() => setReserveOpen(true)} />
          <ScrollingChefIcon />

          <main>
            <HeroSection onOpenReserve={() => setReserveOpen(true)} />
            <AboutSection />
            <CuisineFlagSlider />
            <MenuSection
              activeCategory={activeMenuCategory}
              onSelectCategory={setActiveMenuCategory}
            />
            <SpecialitiesSection />
            <ChefsSection />
            <GallerySection />
            <ReviewsSection />
            <LocationSection />
            <ContactSection />
          </main>

          <Footer onSelectCategory={setActiveMenuCategory} />

          <ReservationModal open={reserveOpen} onClose={() => setReserveOpen(false)} />
        </div>
      </LanguageProvider>
    </MotionConfig>
  );
}

export default App;
