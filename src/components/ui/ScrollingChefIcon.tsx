import { useState } from 'react';
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from 'framer-motion';

function ChefIllustration() {
  return (
    <svg viewBox="0 0 100 128" fill="none" aria-hidden="true" className="h-full w-full drop-shadow-[0_8px_20px_rgba(0,0,0,0.35)]">
      <path
        d="M28 40c-8 0-14-6-14-14s6-14 14-14c2-6 8-9 15-8 4-4 11-5 16-2 6 2 10 7 10 14 9 0 16 6 16 14 0 7-6 12-13 12v10H28V40Z"
        fill="#F5F1E8"
        stroke="#D4AF37"
        strokeWidth="3"
        strokeLinejoin="round"
      />
      <path d="M31 43h34v22c0 12-8 21-17 21s-17-9-17-21V43Z" fill="#C98A5B" stroke="#8A583A" strokeWidth="2.5" />
      <path d="M40 61h1m18 0h1" stroke="#241911" strokeWidth="4" strokeLinecap="round" />
      <path d="M43 72c4 4 10 4 14 0" stroke="#6D3F2D" strokeWidth="2.5" strokeLinecap="round" />
      <path d="M19 121c2-19 12-30 31-30s29 11 31 30" fill="#F5F1E8" stroke="#D4AF37" strokeWidth="3" strokeLinejoin="round" />
      <path d="m38 91 12 11 12-11 8 8-12 22H42L30 99l8-8Z" fill="#D4AF37" />
      <path d="M50 103v18m-7-11h3m8 0h3" stroke="#947418" strokeWidth="2" strokeLinecap="round" />
      <path d="M65 94c7-4 12-10 16-17l7 4c-1 9-6 16-14 21l-7-2-2-6Z" fill="#F5F1E8" stroke="#D4AF37" strokeWidth="2.5" strokeLinejoin="round" />
      <path d="M83 78c2-2 5-2 7 0s1 5-1 7-5 2-7 0-1-5 1-7Z" fill="#C98A5B" stroke="#8A583A" strokeWidth="1.5" />
      <path d="m86 79 5-27" stroke="#D4AF37" strokeWidth="3" strokeLinecap="round" />
      <ellipse cx="92" cy="47" rx="3.5" ry="5.5" transform="rotate(11 92 47)" fill="#E5C76B" stroke="#947418" strokeWidth="1.5" />
    </svg>
  );
}

export function ScrollingChefIcon() {
  const [visible, setVisible] = useState(() => typeof window !== 'undefined' && window.scrollY > 100);
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, 'change', (latest) => {
    setVisible(latest > 100);
  });

  return (
    <AnimatePresence initial={false}>
      {visible && (
        <motion.div
          key="fixed-chef"
          aria-hidden="true"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="pointer-events-none fixed right-3 top-1/2 z-30 hidden h-20 w-16 -translate-y-1/2 sm:block sm:right-5 sm:h-32 sm:w-24"
        >
          <ChefIllustration />
        </motion.div>
      )}
    </AnimatePresence>
  );
}
