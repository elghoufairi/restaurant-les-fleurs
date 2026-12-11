import { lazy, Suspense, useEffect, useState } from 'react';
import { useMediaPreferences } from '../../hooks/useMediaPreferences';

const SectionPetalsScene = lazy(() =>
  import('./SectionPetalsCanvas').then(({ SectionPetalsCanvas }) => ({
    default: SectionPetalsCanvas,
  }))
);

export function DeferredSectionPetalsCanvas() {
  const { prefersReducedMotion, supportsWebGL } = useMediaPreferences();
  const [shouldLoad, setShouldLoad] = useState(false);

  useEffect(() => {
    if (!supportsWebGL || prefersReducedMotion) return;

    const sections = Array.from(
      document.querySelectorAll<HTMLElement>('main section:not(#accueil)')
    );

    if (!sections.length) return;

    let sectionNearViewport = false;
    let mainContentPainted = false;
    let sceneScheduled = false;
    let disposed = false;
    let idleId: number | undefined;
    let timeoutId: number | undefined;
    let sectionObserver: IntersectionObserver | undefined;
    let lcpObserver: PerformanceObserver | undefined;
    const idleWindow = window as Window & {
      requestIdleCallback?: (callback: () => void, options?: { timeout: number }) => number;
      cancelIdleCallback?: (id: number) => void;
    };

    const scheduleScene = () => {
      if (!sectionNearViewport || !mainContentPainted || sceneScheduled) return;
      sceneScheduled = true;
      const start = () => {
        if (!disposed) setShouldLoad(true);
      };

      if (idleWindow.requestIdleCallback) {
        idleId = idleWindow.requestIdleCallback(start, { timeout: 1500 });
      } else {
        timeoutId = window.setTimeout(start, 500);
      }
    };

    const markMainContentPainted = () => {
      mainContentPainted = true;
      scheduleScene();
    };

    if ('IntersectionObserver' in window) {
      sectionObserver = new IntersectionObserver(
        (entries) => {
          if (entries.some((entry) => entry.isIntersecting)) {
            sectionNearViewport = true;
            sectionObserver?.disconnect();
            scheduleScene();
          }
        },
        { rootMargin: '180px' }
      );

      sections.forEach((section) => sectionObserver?.observe(section));
    } else {
      sectionNearViewport = true;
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
      sectionObserver?.disconnect();
      lcpObserver?.disconnect();
      window.removeEventListener('load', markMainContentPainted);
      if (idleId !== undefined) idleWindow.cancelIdleCallback?.(idleId);
      if (timeoutId !== undefined) window.clearTimeout(timeoutId);
    };
  }, [prefersReducedMotion, supportsWebGL]);

  if (!shouldLoad || !supportsWebGL || prefersReducedMotion) return null;

  return (
    <Suspense fallback={null}>
      <SectionPetalsScene />
    </Suspense>
  );
}
