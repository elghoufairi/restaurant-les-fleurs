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
import { CuisineFlagSlider } from './components/ui/CuisineFlagSlider';
import { SectionReveal } from './components/ui/SectionReveal';
import { DeferredSectionPetalsCanvas } from './components/three/DeferredSectionPetalsCanvas';
import { getLanguageFromPath } from './data/languages';
import type { Language, MenuCategoryId } from './types/restaurant';

function getInitialLanguage(): Language {
  return typeof window === 'undefined'
    ? 'fr'
    : getLanguageFromPath(window.location.pathname) ?? 'fr';
}

export function App({ initialLanguage = getInitialLanguage() }: { initialLanguage?: Language } = {}) {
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
      <LanguageProvider initialLanguage={initialLanguage}>
        <div className="relative min-h-screen bg-noir-900 text-white">
          <BotanicalCursor />
          <DeferredSectionPetalsCanvas />

          <Navbar />
          <ScrollingChefIcon />

          <main className="relative z-10">
            <HeroSection />
            <SectionReveal><AboutSection /></SectionReveal>
            <SectionReveal><CuisineFlagSlider /></SectionReveal>
            <SectionReveal>
              <MenuSection
                activeCategory={activeMenuCategory}
                onSelectCategory={setActiveMenuCategory}
              />
            </SectionReveal>
            <SectionReveal><SpecialitiesSection /></SectionReveal>
            <SectionReveal><ChefsSection /></SectionReveal>
            <SectionReveal><GallerySection /></SectionReveal>
            <SectionReveal><ReviewsSection /></SectionReveal>
            <SectionReveal><LocationSection /></SectionReveal>
            <SectionReveal><ContactSection /></SectionReveal>
          </main>

          <div className="relative z-10">
            <Footer onSelectCategory={setActiveMenuCategory} />
          </div>
        </div>
      </LanguageProvider>
    </MotionConfig>
  );
}

export default App;
