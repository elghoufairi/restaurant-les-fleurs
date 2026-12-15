import { lazy, Suspense, useEffect, useRef, useState } from 'react';
import { useMediaPreferences } from '../../hooks/useMediaPreferences';
import { HeroFlowerFallback } from './HeroFlowerFallback';
import type { HeroPointerRef } from './FloralHeroCanvas';

const FloralHeroScene = lazy(() =>
  import('./FloralHeroCanvas').then(({ FloralHeroCanvas }) => ({
    default: FloralHeroCanvas,
  }))
);

export function DeferredFloralHeroCanvas({ pointerRef }: { pointerRef: HeroPointerRef }) {
  const { supportsWebGL } = useMediaPreferences();
  const containerRef = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    const container = containerRef.current;
    if (
      !supportsWebGL ||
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
  }, [supportsWebGL]);

  if (!supportsWebGL) return <HeroFlowerFallback />;

  return (
    <div ref={containerRef} className="absolute inset-0 z-10" aria-hidden="true">
      <Suspense fallback={null}>
        <FloralHeroScene isVisible={isVisible} pointerRef={pointerRef} />
      </Suspense>
    </div>
  );
}
