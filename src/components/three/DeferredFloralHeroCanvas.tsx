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
  const [shouldLoadScene, setShouldLoadScene] = useState(false);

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

  useEffect(() => {
    if (!supportsWebGL) return;

    let disposed = false;
    let idleId: number | undefined;
    let timeoutId: number | undefined;
    const idleWindow = window as Window & {
      requestIdleCallback?: (callback: () => void, options?: { timeout: number }) => number;
      cancelIdleCallback?: (id: number) => void;
    };
    const loadScene = () => {
      if (!disposed) setShouldLoadScene(true);
    };

    if (idleWindow.requestIdleCallback) {
      idleId = idleWindow.requestIdleCallback(loadScene, { timeout: 1500 });
    } else {
      timeoutId = window.setTimeout(loadScene, 700);
    }

    return () => {
      disposed = true;
      if (idleId !== undefined) idleWindow.cancelIdleCallback?.(idleId);
      if (timeoutId !== undefined) window.clearTimeout(timeoutId);
    };
  }, [supportsWebGL]);

  if (!supportsWebGL) return <HeroFlowerFallback />;

  return (
    <div ref={containerRef} className="absolute inset-0 z-10" aria-hidden="true">
      {shouldLoadScene ? (
        <Suspense fallback={<HeroFlowerFallback />}>
          <FloralHeroScene isVisible={isVisible} pointerRef={pointerRef} />
        </Suspense>
      ) : (
        <HeroFlowerFallback />
      )}
    </div>
  );
}
