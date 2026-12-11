import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { LotusBlossomIcon } from './LuxuryIcons';

interface RevealTextProps {
  children: React.ReactNode;
  delay?: number;
  className?: string;
}

export function RevealText({ children, delay = 0, className = '' }: RevealTextProps) {
  return (
    <div className={`overflow-hidden ${className}`}>
      <motion.div
        initial={{ y: '100%', opacity: 0 }}
        whileInView={{ y: '0%', opacity: 1 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{
          duration: 0.75,
          delay,
          ease: [0.22, 1, 0.36, 1],
        }}
      >
        {children}
      </motion.div>
    </div>
  );
}

export function BotanicalDivider({
  tone = 'gold',
  className = '',
}: {
  tone?: 'gold' | 'dark';
  className?: string;
}) {
  const lineClass = tone === 'gold' ? 'bg-gold-400/40' : 'bg-noir-900/20';
  const strokeClass = tone === 'gold' ? 'text-gold-400' : 'text-gold-600';

  return (
    <motion.div
      initial={{ opacity: 0, scaleX: 0.8 }}
      whileInView={{ opacity: 1, scaleX: 1 }}
      viewport={{ once: true, amount: 0.5 }}
      transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
      className={`flex items-center justify-center gap-4 ${className}`}
      aria-hidden="true"
    >
      <span className={`h-px w-14 sm:w-24 ${lineClass}`} />
      <LotusBlossomIcon size={22} className={strokeClass} />
      <span className={`h-px w-14 sm:w-24 ${lineClass}`} />
    </motion.div>
  );
}

export function PageTransitionCurtain() {
  const [visible, setVisible] = useState(true);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    const timer = window.setTimeout(
      () => setVisible(false),
      prefersReducedMotion ? 0 : 550
    );
    return () => window.clearTimeout(timer);
  }, [prefersReducedMotion]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{
            opacity: 0,
            transition: {
              duration: prefersReducedMotion ? 0 : 0.35,
              ease: [0.22, 1, 0.36, 1],
            },
          }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-noir-950 text-white pointer-events-none"
          aria-hidden="true"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: prefersReducedMotion ? 0 : 0.35 }}
            className="flex flex-col items-center gap-3 px-6"
          >
            <picture>
              <source
                srcSet="/images/logo-les-fleurs-optimized.webp"
                type="image/webp"
              />
              <img
                src="/images/logo-les-fleurs-optimized.png"
                alt="Restaurant Les Fleurs"
                width={432}
                height={288}
                loading="eager"
                decoding="async"
                className="h-24 w-auto object-contain drop-shadow-[0_4px_20px_rgba(212,175,55,0.35)] sm:h-28"
              />
            </picture>
            <span className="text-[11px] uppercase tracking-[0.35em] text-gold-400">
              Casablanca
            </span>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
