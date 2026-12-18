import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, Expand, Pause, Play, X } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import { GALLERY_ITEMS } from '../../data/restaurantData';
import { getGalleryText } from '../../data/visualLocalization';
import { useMediaPreferences } from '../../hooks/useMediaPreferences';
import type { GalleryCategoryId } from '../../types/restaurant';
import { GalleryCategoryIcon } from '../ui/LuxuryIcons';
import { BotanicalDivider, RevealText } from '../ui/MotionPrimitives';

const SLIDESHOW_INTERVAL_MS = 6200;
const CARDS_PER_PAGE = 3;

export function GallerySection() {
  const { lang, t } = useLanguage();
  const { prefersReducedMotion } = useMediaPreferences();
  const [filter, setFilter] = useState<GalleryCategoryId>('all');
  const [activeIndex, setActiveIndex] = useState(0);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [isManuallyPaused, setIsManuallyPaused] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [hasFocus, setHasFocus] = useState(false);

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
  const isLightboxOpen = lightboxIndex !== null;
  const isAutoplayPaused =
    isManuallyPaused || isHovered || hasFocus || isLightboxOpen || prefersReducedMotion;
  const activeItem = lightboxIndex !== null ? visibleItems[lightboxIndex] : null;
  const activeItemText = activeItem ? getGalleryText(activeItem, lang) : null;

  useEffect(() => {
    setActiveIndex(0);
  }, [filter]);

  useEffect(() => {
    if (isAutoplayPaused || visibleItems.length < 2) return;

    const interval = window.setInterval(() => {
      if (document.visibilityState === 'visible') {
        setActiveIndex((index) => (index + 1) % visibleItems.length);
      }
    }, SLIDESHOW_INTERVAL_MS);

    return () => window.clearInterval(interval);
  }, [isAutoplayPaused, visibleItems.length]);

  useEffect(() => {
    if (!isLightboxOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setLightboxIndex(null);
      if (event.key === 'ArrowRight') {
        setLightboxIndex((index) =>
          index === null ? null : (index + 1) % visibleItems.length
        );
      }
      if (event.key === 'ArrowLeft') {
        setLightboxIndex((index) =>
          index === null ? null : (index - 1 + visibleItems.length) % visibleItems.length
        );
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [isLightboxOpen, visibleItems.length]);

  const moveSlide = (direction: -1 | 1) => {
    setActiveIndex((index) => (index + direction + visibleItems.length) % visibleItems.length);
  };

  const shownItems = Array.from(
    { length: Math.min(CARDS_PER_PAGE, visibleItems.length) },
    (_, offset) => ({
      item: visibleItems[(activeIndex + offset) % visibleItems.length],
      itemIndex: (activeIndex + offset) % visibleItems.length,
      offset,
    })
  );

  return (
    <section
      id="galerie"
      aria-labelledby="gallery-title"
      className="section-anchor relative bg-cream-100 text-noir-900 section-padding"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onFocusCapture={() => setHasFocus(true)}
      onBlurCapture={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget as Node | null)) {
          setHasFocus(false);
        }
      }}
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
            <h2 id="gallery-title" className="mt-3 font-serif text-4xl font-medium tracking-tight text-noir-900 sm:text-5xl lg:text-6xl">
              {t.gallery.title}
            </h2>
          </RevealText>

          <BotanicalDivider tone="dark" className="my-6" />

          <p className="text-base leading-relaxed text-noir-700 sm:text-lg">
            {t.gallery.subtitle}
          </p>
        </div>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-2.5 sm:mt-10">
          {filters.map((item) => {
            const isActive = filter === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  setFilter(item.id);
                  setLightboxIndex(null);
                }}
                aria-pressed={isActive}
                className={`group relative rounded-full px-4 py-2 text-xs font-semibold uppercase tracking-[0.16em] transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold-600 ${
                  isActive
                    ? 'bg-noir-900 text-gold-300 shadow-md'
                    : 'border border-noir-900/15 bg-cream-50 text-noir-900 hover:border-gold-400'
                }`}
              >
                <span className="inline-flex items-center gap-2">
                  <GalleryCategoryIcon
                    category={item.id}
                    size={14}
                    className={`transition-transform duration-300 group-hover:scale-110 ${
                      isActive ? 'text-gold-400' : 'text-gold-600'
                    }`}
                  />
                  <span>{item.label}</span>
                </span>
              </button>
            );
          })}
        </div>

        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={`${filter}-${activeIndex}`}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: prefersReducedMotion ? 0 : 0.32, ease: 'easeOut' }}
            className="mt-9 grid grid-cols-1 gap-4 sm:mt-11 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3"
          >
            {shownItems.map(({ item, itemIndex, offset }) => {
              const text = getGalleryText(item, lang);
              const responsiveVisibility =
                offset === 1 ? 'hidden sm:block' : offset === 2 ? 'hidden lg:block' : '';

              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setLightboxIndex(itemIndex)}
                  aria-label={`${text.title}. ${t.gallery.openLightbox}`}
                  data-cursor="expand"
                  className={`touch-hover-static group relative aspect-[4/3] overflow-hidden rounded-2xl border border-gold-400/45 bg-noir-900 text-left shadow-luxury transition hover:border-gold-400 hover:shadow-goldGlow focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold-600 ${responsiveVisibility}`}
                >
                  <img
                    src={item.image}
                    alt={text.title}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.035]"
                  />

                  <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-noir-950/85 via-noir-950/10 to-transparent" />

                  <span className="absolute right-4 top-4 inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/30 bg-noir-950/55 text-white backdrop-blur-sm transition group-hover:border-gold-400 group-hover:text-gold-300">
                    {item.video ? (
                      <Play className="h-4 w-4 fill-current" strokeWidth={1.5} aria-hidden="true" />
                    ) : (
                      <Expand className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
                    )}
                  </span>

                  <span className="absolute inset-x-0 bottom-0 p-5 sm:p-6">
                    <span className="block font-serif text-xl font-medium text-white transition-colors group-hover:text-gold-300 sm:text-2xl">
                      {text.title}
                    </span>
                    <span className="mt-1 block line-clamp-2 text-xs leading-relaxed text-cream-100/80 sm:text-sm">
                      {text.caption}
                    </span>
                  </span>
                </button>
              );
            })}
          </motion.div>
        </AnimatePresence>

        {visibleItems.length > 1 && (
          <div className="mt-6 flex flex-wrap items-center justify-center gap-3 sm:mt-7">
            <button
              type="button"
              onClick={() => moveSlide(-1)}
              aria-label={t.gallery.prevImage}
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-noir-900/15 bg-cream-50 text-noir-900 transition hover:border-gold-600 hover:text-gold-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold-600"
            >
              <ChevronLeft className="rtl-mirror h-5 w-5" strokeWidth={1.5} aria-hidden="true" />
            </button>

            <span className="min-w-16 text-center text-xs font-semibold tracking-[0.18em] text-gold-700" aria-live="polite">
              {String(activeIndex + 1).padStart(2, '0')} / {String(visibleItems.length).padStart(2, '0')}
            </span>

            <button
              type="button"
              onClick={() => moveSlide(1)}
              aria-label={t.gallery.nextImage}
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-noir-900/15 bg-cream-50 text-noir-900 transition hover:border-gold-600 hover:text-gold-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold-600"
            >
              <ChevronRight className="rtl-mirror h-5 w-5" strokeWidth={1.5} aria-hidden="true" />
            </button>

            <button
              type="button"
              onClick={() => setIsManuallyPaused((paused) => !paused)}
              aria-label={isManuallyPaused ? t.gallery.resumeAutoplay : t.gallery.pauseAutoplay}
              aria-pressed={isManuallyPaused}
              className="ml-1 inline-flex min-h-11 items-center gap-2 rounded-full border border-gold-400/45 px-4 text-[10px] font-semibold uppercase tracking-[0.14em] text-noir-900 transition hover:bg-white/70 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold-600"
            >
              {isManuallyPaused ? (
                <Play className="h-3.5 w-3.5 text-gold-700" strokeWidth={1.5} aria-hidden="true" />
              ) : (
                <Pause className="h-3.5 w-3.5 text-gold-700" strokeWidth={1.5} aria-hidden="true" />
              )}
              <span>{isManuallyPaused ? t.gallery.resumeAutoplay : t.gallery.pauseAutoplay}</span>
            </button>
          </div>
        )}
      </div>

      <AnimatePresence>
        {activeItem && activeItemText && lightboxIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightboxIndex(null)}
            className="safe-area-modal-backdrop fixed inset-0 z-[85] flex items-center justify-center overflow-y-auto bg-noir-950/95 p-3 backdrop-blur-xl sm:p-6"
            role="dialog"
            aria-modal="true"
            aria-label={activeItemText.title}
          >
            <motion.div
              initial={{ scale: 0.97, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.97, opacity: 0 }}
              onClick={(event) => event.stopPropagation()}
              className="gallery-lightbox-panel relative w-full max-w-5xl overflow-hidden rounded-2xl border border-gold-400/35 bg-noir-900 shadow-luxury sm:rounded-3xl"
            >
              <button
                type="button"
                onClick={() => setLightboxIndex(null)}
                aria-label={t.gallery.closeLightbox}
                className="absolute right-3 top-3 z-20 inline-flex h-11 w-11 items-center justify-center rounded-full border border-gold-400/50 bg-noir-950/80 text-white backdrop-blur-md transition hover:text-gold-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold-400 sm:right-4 sm:top-4"
              >
                <X className="h-5 w-5" strokeWidth={1.5} aria-hidden="true" />
              </button>

              {visibleItems.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={() => setLightboxIndex((index) => index === null ? null : (index - 1 + visibleItems.length) % visibleItems.length)}
                    aria-label={t.gallery.prevImage}
                    className="absolute left-3 top-[42%] z-20 inline-flex h-11 w-11 items-center justify-center rounded-full border border-gold-400/50 bg-noir-950/80 text-white backdrop-blur-md transition hover:text-gold-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold-400 sm:left-4"
                  >
                    <ChevronLeft className="rtl-mirror h-5 w-5" strokeWidth={1.5} aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setLightboxIndex((index) => index === null ? null : (index + 1) % visibleItems.length)}
                    aria-label={t.gallery.nextImage}
                    className="absolute right-3 top-[42%] z-20 inline-flex h-11 w-11 items-center justify-center rounded-full border border-gold-400/50 bg-noir-950/80 text-white backdrop-blur-md transition hover:text-gold-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold-400 sm:right-4"
                  >
                    <ChevronRight className="rtl-mirror h-5 w-5" strokeWidth={1.5} aria-hidden="true" />
                  </button>
                </>
              )}

              <div className="gallery-lightbox-image flex max-h-[74vh] min-h-[250px] w-full items-center justify-center bg-noir-950 sm:min-h-[360px]">
                {activeItem.video ? (
                  <video
                    key={activeItem.id}
                    src={activeItem.video}
                    poster={activeItem.image}
                    controls
                    autoPlay
                    playsInline
                    preload="metadata"
                    className="max-h-[74vh] w-full object-contain"
                  />
                ) : (
                  <img
                    src={activeItem.image}
                    alt={activeItemText.title}
                    decoding="async"
                    className="max-h-[74vh] w-full object-contain"
                  />
                )}
              </div>

              <div className="flex flex-col justify-between gap-3 border-t border-gold-400/20 px-5 py-4 text-white sm:flex-row sm:items-center sm:px-7 sm:py-5">
                <div>
                  <h3 className="font-serif text-2xl sm:text-3xl">{activeItemText.title}</h3>
                  <p className="mt-1 max-w-2xl text-sm leading-relaxed text-warmgray">
                    {activeItemText.caption}
                  </p>
                </div>
                <span className="shrink-0 text-xs tracking-[0.2em] text-gold-400">
                  {String(lightboxIndex + 1).padStart(2, '0')} / {String(visibleItems.length).padStart(2, '0')}
                </span>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
