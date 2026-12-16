import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, Expand, X } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import { GALLERY_ITEMS } from '../../data/restaurantData';
import { getGalleryText } from '../../data/visualLocalization';
import type { GalleryCategoryId } from '../../types/restaurant';
import { GalleryCategoryIcon } from '../ui/LuxuryIcons';
import { BotanicalDivider, RevealText } from '../ui/MotionPrimitives';

export function GallerySection() {
  const { lang, t } = useLanguage();
  const [filter, setFilter] = useState<GalleryCategoryId>('all');
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const filters: Array<{ id: GalleryCategoryId; label: string }> = [
    { id: 'all', label: t.gallery.filters.all },
    { id: 'interior', label: t.gallery.filters.interior },
    { id: 'food', label: t.gallery.filters.food },
    { id: 'seafood', label: t.gallery.filters.seafood },
    { id: 'grill', label: t.gallery.filters.grill },
    { id: 'atmosphere', label: t.gallery.filters.atmosphere },
  ];

  const visibleItems =
    filter === 'all'
      ? GALLERY_ITEMS
      : GALLERY_ITEMS.filter((item) => item.category === filter);

  useEffect(() => {
    if (activeIndex === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActiveIndex(null);
      if (e.key === 'ArrowRight') {
        setActiveIndex((prev) =>
          prev === null ? null : (prev + 1) % visibleItems.length
        );
      }
      if (e.key === 'ArrowLeft') {
        setActiveIndex((prev) =>
          prev === null ? null : (prev - 1 + visibleItems.length) % visibleItems.length
        );
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [activeIndex, visibleItems.length]);

  const activeItem = activeIndex !== null ? visibleItems[activeIndex] : null;
  const activeItemText = activeItem ? getGalleryText(activeItem, lang) : null;

  return (
    <section
      id="galerie"
      className="section-anchor relative bg-cream-100 text-noir-900 section-padding"
    >
      <div className="section-container">
        <div className="mx-auto max-w-3xl text-center">
          <RevealText>
            <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.3em] text-gold-600">
              <span className="h-1.5 w-1.5 rounded-full bg-flame-400" />
              {t.gallery.eyebrow}
            </span>
          </RevealText>

          <RevealText delay={0.08}>
            <h2 className="mt-3 font-serif text-4xl font-medium tracking-tight text-noir-900 sm:text-5xl lg:text-6xl">
              {t.gallery.title}
            </h2>
          </RevealText>

          <BotanicalDivider tone="dark" className="my-6" />

          <p className="text-base leading-relaxed text-noir-700 sm:text-lg">
            {t.gallery.subtitle}
          </p>
        </div>

        {/* Category Filter Pills with Custom Icons */}
        <div className="mt-8 flex flex-wrap items-center justify-center gap-2.5 sm:mt-10">
          {filters.map((f) => {
            const active = filter === f.id;
            return (
              <button
                key={f.id}
                type="button"
                onClick={() => {
                  setFilter(f.id);
                  setActiveIndex(null);
                }}
                className={`group relative rounded-full px-4 py-2 text-xs font-semibold uppercase tracking-[0.16em] transition ${
                  active
                    ? 'text-gold-300'
                    : 'border border-noir-900/15 bg-cream-50 text-noir-900 hover:border-gold-400'
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="gallery-pill"
                    transition={{ type: 'spring', stiffness: 360, damping: 28 }}
                    className="absolute inset-0 rounded-full border border-gold-400 bg-noir-900 shadow-md"
                  />
                )}
                <span className="relative z-10 inline-flex items-center gap-2">
                  <GalleryCategoryIcon
                    category={f.id}
                    size={14}
                    className={`transition-transform duration-300 group-hover:scale-110 ${
                      active ? 'text-gold-400' : 'text-gold-600'
                    }`}
                  />
                  <span>{f.label}</span>
                </span>
              </button>
            );
          })}
        </div>

        {/* Interactive Image Grid */}
        <motion.div
          layout
          className="mt-10 grid auto-rows-[250px] gap-4 sm:mt-12 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3"
        >
          <AnimatePresence mode="popLayout">
            {visibleItems.map((item, idx) => {
              const text = getGalleryText(item, lang);
              const spanClasses =
                filter === 'all' && item.span === 'wide'
                  ? 'sm:col-span-2'
                  : filter === 'all' && item.span === 'tall'
                  ? 'sm:row-span-2'
                  : '';

              return (
                <motion.button
                  key={item.id}
                  layout
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  initial={{ opacity: 0, x: idx % 2 === 0 ? -12 : 12, y: 16, scale: 0.98 }}
                  animate={{ opacity: 1, x: 0, y: 0, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.94 }}
                  transition={{ duration: 0.45, delay: Math.min(idx * 0.04, 0.16) }}
                  data-cursor="expand"
                  className={`touch-hover-static group relative overflow-hidden rounded-2xl border border-gold-400/45 bg-noir-900 text-left shadow-luxury transition-all duration-300 hover:border-gold-400 hover:shadow-goldGlow focus:outline-none focus-visible:ring-2 focus-visible:ring-gold-400 ${spanClasses}`}
                >
                  <img
                    src={item.image}
                    alt={text.title}
                    loading="lazy"
                    className="cinematic-photo h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  />

                  <div className="absolute inset-0 bg-gradient-to-t from-noir-950/90 via-noir-950/25 to-transparent opacity-85 transition-opacity duration-300 group-hover:opacity-95" />

                  <span className="absolute right-4 top-4 inline-flex h-9 w-9 items-center justify-center rounded-full border border-gold-400/50 bg-noir-900/80 text-gold-400 opacity-100 backdrop-blur-md transition-all duration-300 group-hover:scale-105 group-hover:opacity-100 sm:opacity-0">
                    <Expand className="h-4 w-4" strokeWidth={1.4} aria-hidden="true" />
                  </span>

                  <div className="absolute inset-x-0 bottom-0 p-5">
                    <h3 className="font-serif text-xl font-medium text-white group-hover:text-gold-300 transition-colors">
                      {text.title}
                    </h3>
                    <p className="mt-1 text-xs text-warmgray line-clamp-2">
                      {text.caption}
                    </p>
                  </div>
                </motion.button>
              );
            })}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {activeItem && activeIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActiveIndex(null)}
            className="safe-area-modal-backdrop fixed inset-0 z-[85] flex items-center justify-center overflow-y-auto bg-noir-950/95 backdrop-blur-xl"
            role="dialog"
            aria-modal="true"
            aria-label={activeItemText?.title}
          >
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="gallery-lightbox-panel relative w-full max-w-4xl overflow-hidden rounded-3xl border border-gold-400/40 bg-noir-900 shadow-luxury"
            >
              <button
                type="button"
                onClick={() => setActiveIndex(null)}
                aria-label={t.gallery.closeLightbox}
                className="absolute right-3 top-3 z-10 inline-flex h-11 w-11 items-center justify-center rounded-full border border-gold-400/50 bg-noir-900/85 text-white backdrop-blur-md transition hover:border-gold-400 hover:text-gold-400 sm:right-4 sm:top-4"
              >
                <X className="h-5 w-5" strokeWidth={1.4} />
              </button>

              {visibleItems.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={() =>
                      setActiveIndex(
                        (activeIndex - 1 + visibleItems.length) % visibleItems.length
                      )
                    }
                    aria-label={t.gallery.prevImage}
                    className="absolute left-3 top-1/2 z-10 inline-flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-gold-400/50 bg-noir-900/85 text-white backdrop-blur-md transition hover:border-gold-400 hover:text-gold-400 sm:left-4"
                  >
                    <ChevronLeft className="rtl-mirror h-5 w-5" strokeWidth={1.4} />
                  </button>
                  <button
                    type="button"
                    onClick={() => setActiveIndex((activeIndex + 1) % visibleItems.length)}
                    aria-label={t.gallery.nextImage}
                    className="absolute right-3 top-1/2 z-10 inline-flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-gold-400/50 bg-noir-900/85 text-white backdrop-blur-md transition hover:border-gold-400 hover:text-gold-400 sm:right-4"
                  >
                    <ChevronRight className="rtl-mirror h-5 w-5" strokeWidth={1.4} />
                  </button>
                </>
              )}

              <div className="gallery-lightbox-image aspect-[16/10] w-full shrink-0 bg-noir-950">
                <img
                  src={activeItem.image}
                  alt={activeItemText?.title ?? ''}
                  className="h-full w-full object-contain"
                />
              </div>

              <div className="flex flex-col justify-between gap-2 border-t border-gold-400/25 px-6 py-4 sm:flex-row sm:items-center">
                <div>
                  <h3 className="font-serif text-2xl text-white">{activeItemText?.title}</h3>
                  <p className="text-sm text-warmgray">
                    {activeItemText?.caption}
                  </p>
                </div>
                <span className="text-xs tracking-[0.2em] text-gold-400">
                  {activeIndex + 1} / {visibleItems.length}
                </span>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
