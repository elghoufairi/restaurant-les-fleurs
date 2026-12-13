import { useEffect, useState } from 'react';

export function useDocumentVisibility(): boolean {
  const [isVisible, setIsVisible] = useState(
    () => typeof document === 'undefined' || document.visibilityState === 'visible'
  );

  useEffect(() => {
    const updateVisibility = () => {
      setIsVisible(document.visibilityState === 'visible');
    };

    document.addEventListener('visibilitychange', updateVisibility);
    window.addEventListener('pageshow', updateVisibility);
    window.addEventListener('focus', updateVisibility);
    return () => {
      document.removeEventListener('visibilitychange', updateVisibility);
      window.removeEventListener('pageshow', updateVisibility);
      window.removeEventListener('focus', updateVisibility);
    };
  }, []);

  return isVisible;
}
