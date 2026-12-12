import { lazy, Suspense, useEffect, useRef, useState } from 'react';
import { useMediaPreferences } from '../../hooks/useMediaPreferences';

const FloralHeroScene = lazy(() =>
  import('./FloralHeroCanvas').then(({ FloralHeroCanvas }) => ({
    default: FloralHeroCanvas,
  }))
);

function FloralMarkFallback({ animate }: { animate: boolean }) {
  return (
    <div
      className="pointer-events-none absolute inset-0 z-10 opacity-40 md:opacity-100"
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 400 400"
        className="absolute right-[2%] top-1/2 h-[min(82vw,620px)] w-[min(82vw,620px)] -translate-y-1/2 md:right-[3%] md:h-[min(50vw,720px)] md:w-[min(50vw,720px)]"
      >
        <defs>
          <radialGradient id="les-fleurs-fallback-petal" cx="42%" cy="28%" r="75%">
            <stop offset="0" stopColor="#fff4cc" />
            <stop offset="0.55" stopColor="#e5c76b" />
            <stop offset="1" stopColor="#9a7020" />
          </radialGradient>
          <radialGradient id="les-fleurs-fallback-center">
            <stop offset="0" stopColor="#e87532" />
            <stop offset="1" stopColor="#d4af37" />
          </radialGradient>
        </defs>
        <g transform="translate(200 200)" fill="url(#les-fleurs-fallback-petal)" stroke="#d4af37" strokeOpacity=".42">
          {Array.from({ length: 12 }, (_, index) => (
            <g key={index} transform={`rotate(${index * 30})`}>
              <path
                className={animate ? 'hero-floral-fallback-petal' : undefined}
                style={animate ? { animationDelay: `${-((index % 3) * 1.4)}s` } : undefined}
                d="M0 8 C-42 -28 -42 -93 0 -155 C42 -93 42 -28 0 8Z"
                opacity={index % 2 === 0 ? 0.88 : 0.7}
              />
            </g>
          ))}
          <circle r="25" fill="url(#les-fleurs-fallback-center)" stroke="#f2de9b" strokeWidth="3" />
        </g>
      </svg>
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
