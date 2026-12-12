import { lazy, Suspense, useEffect, useRef, useState } from 'react';
import { useMediaPreferences } from '../../hooks/useMediaPreferences';

const FloralHeroScene = lazy(() =>
  import('./FloralHeroCanvas').then(({ FloralHeroCanvas }) => ({
    default: FloralHeroCanvas,
  }))
);

const fallbackPetalRings = [
  { count: 12, name: 'outer', angleOffset: 0 },
  { count: 9, name: 'middle', angleOffset: 20 },
  { count: 6, name: 'inner', angleOffset: 0 },
] as const;

function FloralMarkFallback({ animate }: { animate: boolean }) {
  return (
    <div
      className={`hero-floral-fallback${animate ? ' hero-floral-fallback--animated' : ''}`}
      aria-hidden="true"
    >
      <div className="hero-floral-fallback-stage">
        <div className="hero-floral-fallback-bloom">
          {fallbackPetalRings.map((ring, ringIndex) =>
            Array.from({ length: ring.count }, (_, index) => (
              <span
                key={`${ring.name}-${index}`}
                className="hero-floral-fallback-anchor"
                style={{
                  transform: `rotateZ(${(index * 360) / ring.count + ring.angleOffset}deg)`,
                }}
              >
                <span className={`hero-floral-fallback-frame hero-floral-fallback-frame--${ring.name}`}>
                  <span
                    className={`hero-floral-fallback-petal${animate ? ' hero-floral-fallback-petal--animated' : ''}`}
                    style={
                      animate
                        ? { animationDelay: `${-((index + ringIndex * 3) * 0.32)}s` }
                        : undefined
                    }
                  />
                </span>
              </span>
            ))
          )}
          <span className="hero-floral-fallback-center" />
        </div>
      </div>
    </div>
  );
}

export function DeferredFloralHeroCanvas() {
  const { prefersReducedMotion, supportsWebGL } = useMediaPreferences();
  const containerRef = useRef<HTMLDivElement>(null);
  const isInViewRef = useRef(false);
  const sceneScheduledRef = useRef(false);
  const [hasBeenVisible, setHasBeenVisible] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  const canAnimate = supportsWebGL && !prefersReducedMotion;

  useEffect(() => {
    const container = containerRef.current;
    if (!container || !canAnimate) return;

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
  }, [canAnimate]);

  if (!canAnimate) {
    return <FloralMarkFallback animate={!prefersReducedMotion} />;
  }

  return (
    <div ref={containerRef} className="absolute inset-0 z-10" aria-hidden="true">
      {!hasBeenVisible ? (
        <FloralMarkFallback animate={!prefersReducedMotion} />
      ) : (
        <Suspense fallback={<FloralMarkFallback animate={!prefersReducedMotion} />}>
          <FloralHeroScene isVisible={isVisible} />
        </Suspense>
      )}
    </div>
  );
}
