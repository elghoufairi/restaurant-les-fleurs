import { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';
import { useMediaPreferences } from '../../hooks/useMediaPreferences';

export function BotanicalCursor() {
  const { isMobile, prefersReducedMotion } = useMediaPreferences();
  const [visible, setVisible] = useState(false);
  const [interactive, setInteractive] = useState(false);
  const [finePointer, setFinePointer] = useState(false);

  const cursorX = useMotionValue(-100);
  const cursorY = useMotionValue(-100);

  const smoothX = useSpring(cursorX, { stiffness: 320, damping: 28, mass: 0.4 });
  const smoothY = useSpring(cursorY, { stiffness: 320, damping: 28, mass: 0.4 });

  useEffect(() => {
    const query = window.matchMedia('(pointer: fine)');
    setFinePointer(query.matches);
    const onChange = () => setFinePointer(query.matches);
    query.addEventListener('change', onChange);
    return () => query.removeEventListener('change', onChange);
  }, []);

  useEffect(() => {
    if (!finePointer || isMobile || prefersReducedMotion) return;

    const handleMove = (e: MouseEvent) => {
      cursorX.set(e.clientX);
      cursorY.set(e.clientY);

      const target = e.target as HTMLElement | null;
      if (target?.closest('#menu')) {
        setVisible(false);
        setInteractive(false);
        return;
      }

      setVisible(true);
      const isInteractive = Boolean(
        target?.closest('a, button, input, select, textarea, [data-cursor="expand"]')
      );
      setInteractive(isInteractive);
    };

    const handleLeave = () => setVisible(false);

    window.addEventListener('mousemove', handleMove, { passive: true });
    document.addEventListener('mouseleave', handleLeave);
    return () => {
      window.removeEventListener('mousemove', handleMove);
      document.removeEventListener('mouseleave', handleLeave);
    };
  }, [finePointer, isMobile, prefersReducedMotion, cursorX, cursorY]);

  if (!finePointer || isMobile || prefersReducedMotion || !visible) {
    return null;
  }

  return (
    <motion.div
      aria-hidden="true"
      style={{
        translateX: smoothX,
        translateY: smoothY,
      }}
      animate={{
        width: interactive ? 46 : 28,
        height: interactive ? 46 : 28,
        borderColor: interactive
          ? 'rgba(212, 175, 55, 0.85)'
          : 'rgba(212, 175, 55, 0.45)',
        backgroundColor: interactive
          ? 'rgba(212, 175, 55, 0.1)'
          : 'rgba(212, 175, 55, 0)',
      }}
      transition={{ duration: 0.18 }}
      className="pointer-events-none fixed left-0 top-0 z-[70] -ml-3.5 -mt-3.5 rounded-full border backdrop-blur-[1px]"
    />
  );
}
