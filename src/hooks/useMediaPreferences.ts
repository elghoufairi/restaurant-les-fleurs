import { useEffect, useState } from 'react';

export interface MediaPreferences {
  isMobile: boolean;
  isLowPower: boolean;
  prefersReducedMotion: boolean;
  supportsWebGL: boolean;
}

let webGLSupport: boolean | undefined;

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
  if (webGLSupport !== undefined) return webGLSupport;

  try {
    const canvas = document.createElement('canvas');
    const context = canvas.getContext('webgl2') || canvas.getContext('webgl');
    const supported = Boolean(context);
    webGLSupport = supported;
    context?.getExtension('WEBGL_lose_context')?.loseContext();
    return supported;
  } catch {
    webGLSupport = false;
    return false;
  }
}

export function useMediaPreferences(): MediaPreferences {
  const [prefs, setPrefs] = useState<MediaPreferences>(() => ({
    // Keep the first client render identical to prerendered HTML. Browser-only
    // preferences are applied in the effect after React hydrates the page.
    isMobile: false,
    isLowPower: false,
    prefersReducedMotion: false,
    supportsWebGL: false,
  }));

  useEffect(() => {
    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    const update = () => {
      setPrefs({
        isMobile: window.innerWidth < 768,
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
