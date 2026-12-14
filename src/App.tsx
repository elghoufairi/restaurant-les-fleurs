import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, MotionConfig } from 'framer-motion';
import { LanguageProvider, useLanguage } from './context/LanguageContext';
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
import { CuisineFlagSlider } from './components/ui/CuisineFlagSlider';
import { SectionReveal } from './components/ui/SectionReveal';
import { DeferredSectionPetalsCanvas } from './components/three/DeferredSectionPetalsCanvas';
import { BotanicalLogo } from './components/ui/BotanicalLogo';
import { getLanguageFromPath } from './data/languages';
import type { Language, MenuCategoryId } from './types/restaurant';

function getInitialLanguage(): Language {
  return typeof window === 'undefined'
    ? 'fr'
    : getLanguageFromPath(window.location.pathname) ?? 'fr';
}

function LoadingSplash() {
  const { t } = useLanguage();

  return (
    <motion.div
      className="fixed inset-0 z-[200] flex items-center justify-center bg-noir-900"
      role="status"
      aria-label={t.common.loading}
      initial={false}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.2, ease: 'easeOut' }}
    >
      <div className="flex flex-col items-center">
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
        >
          <BotanicalLogo size="splash" />
        </motion.div>
        <div className="mt-6 h-px w-32 overflow-hidden bg-gold-400/20">
          <motion.div
            className="h-full origin-left bg-gold-400"
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 4, ease: 'linear' }}
          />
        </div>
      </div>
    </motion.div>
  );
}

export function App({ initialLanguage = getInitialLanguage() }: { initialLanguage?: Language } = {}) {
  const [activeMenuCategory, setActiveMenuCategory] = useState<MenuCategoryId>('all');
  const [isSplashVisible, setIsSplashVisible] = useState(true);
  const appContentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const appContent = appContentRef.current;
    appContent?.setAttribute('inert', '');

    const splashTimeout = window.setTimeout(() => {
      appContent?.removeAttribute('inert');
      setIsSplashVisible(false);
    }, 3800);

    return () => {
      window.clearTimeout(splashTimeout);
      appContent?.removeAttribute('inert');
    };
  }, []);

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
        <div
          className="relative min-h-screen bg-noir-900 text-white"
          aria-busy={isSplashVisible}
        >
          <div
            ref={appContentRef}
            aria-hidden={isSplashVisible}
          >
            <PageTransitionCurtain />
            <BotanicalCursor />
            <DeferredSectionPetalsCanvas />

            <Navbar />
            <ScrollingChefIcon />

            <main className="relative z-10">
              <HeroSection />
              <AboutSection />
              <SectionReveal><CuisineFlagSlider /></SectionReveal>
              <MenuSection
                activeCategory={activeMenuCategory}
                onSelectCategory={setActiveMenuCategory}
              />
              <SpecialitiesSection />
              <SectionReveal><ChefsSection /></SectionReveal>
              <GallerySection />
              <SectionReveal><ReviewsSection /></SectionReveal>
              <LocationSection />
              <ContactSection />
            </main>

            <div className="relative z-10">
              <Footer onSelectCategory={setActiveMenuCategory} />
            </div>
          </div>

          <AnimatePresence>
            {isSplashVisible && (
              <LoadingSplash />
            )}
          </AnimatePresence>
        </div>
      </LanguageProvider>
    </MotionConfig>
  );
}

export default App;
