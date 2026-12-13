import { lazy, Suspense, useEffect, useRef, useState } from 'react';
import { useMediaPreferences } from '../../hooks/useMediaPreferences';
import type { HeroPointerRef } from './FloralHeroCanvas';

const FloralHeroScene = lazy(() =>
  import('./FloralHeroCanvas').then(({ FloralHeroCanvas }) => ({
    default: FloralHeroCanvas,
  }))
);

const HeroPetalsScene = lazy(() =>
  import('./HeroPetalsCanvas').then(({ HeroPetalsCanvas }) => ({
    default: HeroPetalsCanvas,
  }))
);

export function DeferredFloralHeroCanvas({ pointerRef }: { pointerRef: HeroPointerRef }) {
  const { isTabletOrMobile, prefersReducedMotion, supportsWebGL } = useMediaPreferences();
  const containerRef = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    const container = containerRef.current;
    if (
      !supportsWebGL ||
      prefersReducedMotion ||
      !container ||
      !('IntersectionObserver' in window)
    ) {
      return;
    }

    const observer = new IntersectionObserver(([entry]) => {
      setIsVisible(entry.isIntersecting);
    });
    observer.observe(container);

    return () => observer.disconnect();
  }, [prefersReducedMotion, supportsWebGL, isTabletOrMobile]);

  if (isTabletOrMobile) {
    if (!supportsWebGL || prefersReducedMotion) return null;

    return (
      <div ref={containerRef} className="pointer-events-none absolute inset-0 z-10" aria-hidden="true">
        <Suspense fallback={null}>
          <HeroPetalsScene isVisible={isVisible} />
        </Suspense>
      </div>
    );
  }

  if (!supportsWebGL) return null;

  return (
    <div ref={containerRef} className="absolute inset-0 z-10" aria-hidden="true">
      <Suspense fallback={null}>
        <FloralHeroScene isVisible={isVisible} pointerRef={pointerRef} />
      </Suspense>
    </div>
  );
}
