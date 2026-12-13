import { useEffect, useState } from 'react';

export interface MediaPreferences {
  isMobile: boolean;
  isTabletOrMobile: boolean;
  isLowPower: boolean;
  prefersReducedMotion: boolean;
  supportsWebGL: boolean;
}

function checkLowPowerDevice(): boolean {
  if (typeof navigator === 'undefined') return false;

  const device = navigator as Navigator & { deviceMemory?: number };
  return (
    (typeof device.deviceMemory === 'number' && device.deviceMemory <= 4) ||
    (typeof navigator.hardwareConcurrency === 'number' && navigator.hardwareConcurrency <= 4)
  );
}

function checkWebGLSupport(): boolean {
  if (typeof window === 'undefined') return false;

  // Let R3F create the rendering context once; mobile browsers can have tight
  // WebGL context limits, so probing and immediately losing one is avoidable.
  return (
    typeof WebGLRenderingContext !== 'undefined' ||
    typeof WebGL2RenderingContext !== 'undefined'
  );
}

export function useMediaPreferences(): MediaPreferences {
  const [prefs, setPrefs] = useState<MediaPreferences>(() => ({
    // Keep the first client render identical to prerendered HTML. Browser-only
    // preferences are applied in the effect after React hydrates the page.
    isMobile: false,
    isTabletOrMobile: false,
    isLowPower: false,
    prefersReducedMotion: false,
    supportsWebGL: false,
  }));

  useEffect(() => {
    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    const update = () => {
      setPrefs({
        isMobile: window.innerWidth < 768,
        isTabletOrMobile: window.innerWidth < 1024,
        isLowPower: checkLowPowerDevice(),
        prefersReducedMotion: motionQuery.matches,
        supportsWebGL: checkWebGLSupport(),
      });
    };

    update();
    window.addEventListener('resize', update, { passive: true });
    motionQuery.addEventListener('change', update);
    return () => {
      window.removeEventListener('resize', update);
      motionQuery.removeEventListener('change', update);
    };
  }, []);

  return prefs;
}
