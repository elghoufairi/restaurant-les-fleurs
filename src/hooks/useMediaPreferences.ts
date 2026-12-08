import { useEffect, useState } from 'react';

export interface MediaPreferences {
  isMobile: boolean;
  prefersReducedMotion: boolean;
  supportsWebGL: boolean;
}

function checkWebGLSupport(): boolean {
  if (typeof window === 'undefined') return false;
  try {
    const canvas = document.createElement('canvas');
    return Boolean(
      window.WebGLRenderingContext &&
        (canvas.getContext('webgl2') || canvas.getContext('webgl'))
    );
  } catch {
    return false;
  }
}

export function useMediaPreferences(): MediaPreferences {
  const [prefs, setPrefs] = useState<MediaPreferences>(() => ({
    isMobile: typeof window !== 'undefined' ? window.innerWidth < 768 : false,
    prefersReducedMotion:
      typeof window !== 'undefined'
        ? window.matchMedia('(prefers-reduced-motion: reduce)').matches
        : false,
    supportsWebGL: checkWebGLSupport(),
  }));

  useEffect(() => {
    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    const update = () => {
      setPrefs((prev) => ({
        ...prev,
        isMobile: window.innerWidth < 768,
        prefersReducedMotion: motionQuery.matches,
      }));
    };

    window.addEventListener('resize', update, { passive: true });
    motionQuery.addEventListener('change', update);
    return () => {
      window.removeEventListener('resize', update);
      motionQuery.removeEventListener('change', update);
    };
  }, []);

  return prefs;
}
