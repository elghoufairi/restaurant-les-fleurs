import { lazy, Suspense, useEffect, useRef, useState } from 'react';
import { useMediaPreferences } from '../../hooks/useMediaPreferences';

const FloralHeroScene = lazy(() =>
  import('./FloralHeroCanvas').then(({ FloralHeroCanvas }) => ({
    default: FloralHeroCanvas,
  }))
);

export function DeferredFloralHeroCanvas() {
  const { supportsWebGL } = useMediaPreferences();
  const containerRef = useRef<HTMLDivElement>(null);
  const isInViewRef = useRef(false);
  const sceneScheduledRef = useRef(false);
  const [hasBeenVisible, setHasBeenVisible] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  useEffect(() => {
    const container = containerRef.current;
    if (!container || !supportsWebGL) return;

    let disposed = false;
    let idleId: number | undefined;
    let timeoutId: number | undefined;
    let contentPainted = false;
    let viewportObserver: IntersectionObserver | undefined;
    let lcpObserver: PerformanceObserver | undefined;

    const idleWindow = window as Window & {
      requestIdleCallback?: (callback: () => void, options?: { timeout: number }) => number;
      cancelIdleCallback?: (id: number) => void;
    };

    const loadScene = () => {
      if (disposed || !isInViewRef.current || sceneScheduledRef.current) return;
      sceneScheduledRef.current = true;
      const start = () => {
        if (!disposed) setHasBeenVisible(true);
      };

      if (idleWindow.requestIdleCallback) {
        idleId = idleWindow.requestIdleCallback(start, { timeout: 1200 });
      } else {
        timeoutId = window.setTimeout(start, 400);
      }
    };

    const markMainContentPainted = () => {
      contentPainted = true;
      loadScene();
    };

    if ('IntersectionObserver' in window) {
      viewportObserver = new IntersectionObserver(([entry]) => {
        isInViewRef.current = entry.isIntersecting;
        setIsVisible(entry.isIntersecting);
        if (entry.isIntersecting && contentPainted) loadScene();
      });
      viewportObserver.observe(container);
    } else {
      isInViewRef.current = true;
      setIsVisible(true);
    }

    const supportsLcp =
      typeof PerformanceObserver !== 'undefined' &&
      PerformanceObserver.supportedEntryTypes?.includes('largest-contentful-paint');

    if (supportsLcp) {
      lcpObserver = new PerformanceObserver((list) => {
        if (list.getEntries().length > 0) markMainContentPainted();
      });
      lcpObserver.observe({ type: 'largest-contentful-paint', buffered: true });
    } else if (document.readyState === 'complete') {
      markMainContentPainted();
    } else {
      window.addEventListener('load', markMainContentPainted, { once: true });
    }

    return () => {
      disposed = true;
      sceneScheduledRef.current = false;
      viewportObserver?.disconnect();
      lcpObserver?.disconnect();
      window.removeEventListener('load', markMainContentPainted);
      if (idleId !== undefined) idleWindow.cancelIdleCallback?.(idleId);
      if (timeoutId !== undefined) window.clearTimeout(timeoutId);
    };
  }, [supportsWebGL]);

  if (!supportsWebGL) return null;

  return (
    <div ref={containerRef} className="absolute inset-0 z-10" aria-hidden="true">
      {!hasBeenVisible ? (
        null
      ) : (
        <Suspense fallback={null}>
          <FloralHeroScene isVisible={isVisible} />
        </Suspense>
      )}
    </div>
  );
}
