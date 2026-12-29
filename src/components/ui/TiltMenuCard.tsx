import React, { forwardRef, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { Box } from 'lucide-react';
import type { Language, MenuItem } from '../../types/restaurant';
import { getMenuImageAltText } from '../../data/imageAltText';
import { getMenuItemText } from '../../data/menuLocalization';
import { hasMenuDishPhoto } from '../../data/menuItems';
import { TRANSLATIONS } from '../../data/translations';
import { MenuCategoryIcon } from './LuxuryIcons';

interface TiltMenuCardProps {
  item: MenuItem;
  lang: Language;
  index: number;
  onView3D: (item: MenuItem) => void;
}

export const TiltMenuCard = forwardRef<HTMLElement, TiltMenuCardProps>(function TiltMenuCard(
  { item, lang, index, onView3D },
  forwardedRef
) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [tilt, setTilt] = useState({ rotateX: 0, rotateY: 0, glowX: 50, glowY: 50 });
  const [hovered, setHovered] = useState(false);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (
      !cardRef.current ||
      !window.matchMedia('(hover: hover) and (pointer: fine)').matches
    ) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width;
    const y = (e.clientY - rect.top) / rect.height;
    const rotateY = (x - 0.5) * 10;
    const rotateX = (0.5 - y) * 10;
    setTilt({
      rotateX,
      rotateY,
      glowX: x * 100,
      glowY: y * 100,
    });
  };

  const handleMouseLeave = () => {
    setHovered(false);
    setTilt({ rotateX: 0, rotateY: 0, glowX: 50, glowY: 50 });
  };

  const { name, description, badge } = getMenuItemText(item, lang);
  const price = item.priceMad ?? TRANSLATIONS[lang].menu.priceNotListed;
  const showDishPhoto = item.category !== 'boissons' && hasMenuDishPhoto(item.id);

  return (
    <motion.article
      ref={forwardedRef}
      layout
      initial={{ opacity: 0, x: index % 2 === 0 ? -12 : 12, y: 20 }}
      animate={{ opacity: 1, x: 0, y: 0 }}
      exit={{ opacity: 0, scale: 0.96, transition: { duration: 0.18 } }}
      transition={{ duration: 0.4, delay: Math.min(index * 0.04, 0.2) }}
      style={{ perspective: 1000 }}
      className="h-full"
    >
      <div
        ref={cardRef}
        data-cursor="expand"
        onMouseEnter={() => {
          if (window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
            setHovered(true);
          }
        }}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={{
          transform: `rotateX(${tilt.rotateX}deg) rotateY(${tilt.rotateY}deg) translateY(${
            hovered ? -4 : 0
          }px)`,
          transition: hovered ? 'transform 0.12s ease-out' : 'transform 0.45s ease-out',
        }}
        className="touch-hover-static group relative flex h-full flex-col overflow-hidden rounded-2xl border border-gold-400/25 bg-noir-800 shadow-luxury transition-all duration-500 hover:border-gold-400/75 hover:shadow-goldGlow"
      >
        {/* Sophisticated gold & subtle warm orange specular sheen following pointer */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-20 transition-opacity duration-300"
          style={{
            opacity: hovered ? 1 : 0,
            background: `radial-gradient(circle 240px at ${tilt.glowX}% ${tilt.glowY}%, rgba(212, 175, 55, 0.16), rgba(232, 117, 50, 0.06) 45%, transparent 72%)`,
          }}
        />

        {showDishPhoto && (
          <div className="relative aspect-[4/3] overflow-hidden bg-noir-950">
            <img
              src={item.image}
              alt={getMenuImageAltText(item.image, lang)}
              loading="lazy"
              className="cinematic-photo h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-noir-900 via-noir-900/20 to-transparent" />

            {badge && (
              <span className="absolute left-4 top-4 inline-flex items-center gap-1.5 rounded-full border border-gold-400/45 bg-noir-900/85 px-3 py-1 text-[10px] font-medium uppercase tracking-[0.18em] text-gold-300 backdrop-blur-md">
                <span className="h-1.5 w-1.5 rounded-full bg-flame-400" />
                {badge}
              </span>
            )}

            <div className="absolute bottom-3.5 right-4 rounded-full border border-gold-400/55 bg-noir-900/90 px-3.5 py-1.5 backdrop-blur-md">
              <span className="font-serif text-base font-semibold tracking-wide text-gold-400">
                {price}
              </span>
            </div>
          </div>
        )}

        {/* Dish name, MAD price, and an optional description */}
        <div className="relative z-10 flex flex-1 flex-col justify-between p-6">
          <div>
            <h3 className="font-serif text-xl font-semibold leading-snug text-white transition-colors group-hover:text-gold-300">
              {name}
            </h3>

            <div className="my-3.5 h-px w-12 bg-gradient-to-r from-gold-400 to-flame-400/70 transition-all duration-500 group-hover:w-20" />

            {description && <p className="text-sm leading-relaxed text-warmgray">{description}</p>}
          </div>

          <div className="mt-5 flex items-center justify-between border-t border-gold-400/15 pt-3 text-[11px] uppercase tracking-[0.2em] text-warmgray/80">
            <span className="inline-flex items-center gap-2">
              <MenuCategoryIcon
                category={item.category}
                size={14}
                className="text-gold-400/80 transition-transform duration-300 group-hover:scale-110 group-hover:text-gold-400"
              />
              <span>Les Fleurs</span>
            </span>
            <span className="font-semibold text-gold-400">{price}</span>
          </div>
          <button
            type="button"
            onClick={() => onView3D(item)}
            aria-label={`${TRANSLATIONS[lang].dishViewer.view3D} — ${name}`}
            className="mt-4 inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-xl border border-gold-400/45 bg-noir-900/65 px-4 py-2.5 text-xs font-semibold tracking-[0.08em] text-gold-300 transition hover:border-gold-400 hover:bg-gold-400 hover:text-noir-900 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold-400"
          >
            <Box className="h-4 w-4" strokeWidth={1.6} aria-hidden="true" />
            {TRANSLATIONS[lang].dishViewer.view3D}
          </button>
        </div>
      </div>
    </motion.article>
  );
});
