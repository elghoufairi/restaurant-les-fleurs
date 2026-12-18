import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { Clock, ExternalLink, MapPin, Navigation } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import { RESTAURANT_CONFIG } from '../../data/restaurantData';
import { getRestaurantText } from '../../data/visualLocalization';
import { BotanicalDivider, RevealText } from '../ui/MotionPrimitives';

export function LocationSection() {
  const { lang, t } = useLanguage();
  const restaurantText = getRestaurantText(RESTAURANT_CONFIG, lang);
  const mapUrl = RESTAURANT_CONFIG.googleMapsEmbedUrl
    ? new URL(RESTAURANT_CONFIG.googleMapsEmbedUrl)
    : null;
  mapUrl?.searchParams.set('hl', lang);
  const [mapStatus, setMapStatus] = useState<'loading' | 'loaded' | 'failed'>('loading');
  const mapPanelRef = useRef<HTMLDivElement>(null);
  const mapLoadTimeoutRef = useRef<number | null>(null);
  const mapFrameResolvedRef = useRef(false);

  useEffect(() => {
    const panel = mapPanelRef.current;
    if (!panel || !RESTAURANT_CONFIG.googleMapsEmbedUrl) {
      setMapStatus('failed');
      return;
    }

    const startLoadTimeout = () => {
      if (mapFrameResolvedRef.current || mapLoadTimeoutRef.current !== null) return;
      mapLoadTimeoutRef.current = window.setTimeout(() => {
        mapLoadTimeoutRef.current = null;
        setMapStatus('failed');
      }, 12000);
    };

    if (!('IntersectionObserver' in window)) {
      startLoadTimeout();
      return () => {
        if (mapLoadTimeoutRef.current !== null) {
          window.clearTimeout(mapLoadTimeoutRef.current);
        }
      };
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          startLoadTimeout();
          observer.disconnect();
        }
      },
      { rootMargin: '300px' }
    );
    observer.observe(panel);

    return () => {
      observer.disconnect();
      if (mapLoadTimeoutRef.current !== null) {
        window.clearTimeout(mapLoadTimeoutRef.current);
      }
    };
  }, []);

  const handleMapLoad = () => {
    mapFrameResolvedRef.current = true;
    if (mapLoadTimeoutRef.current !== null) {
      window.clearTimeout(mapLoadTimeoutRef.current);
      mapLoadTimeoutRef.current = null;
    }
    setMapStatus('loaded');
  };

  const handleMapError = () => {
    if (mapLoadTimeoutRef.current !== null) {
      window.clearTimeout(mapLoadTimeoutRef.current);
      mapLoadTimeoutRef.current = null;
    }
    setMapStatus('failed');
  };

  return (
    <section
      id="localisation"
      aria-labelledby="location-title"
      className="section-anchor relative bg-noir-900 text-white section-padding"
    >
      <div className="section-container">
        <div className="mx-auto max-w-3xl text-center">
          <RevealText>
            <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.3em] text-gold-400">
              <span className="h-1.5 w-1.5 rounded-full bg-flame-400" />
              {t.location.eyebrow}
            </span>
          </RevealText>

          <RevealText delay={0.08}>
            <h2 id="location-title" className="mt-3 font-serif text-4xl font-light tracking-tight text-white sm:text-5xl lg:text-6xl">
              {t.location.title}
            </h2>
          </RevealText>

          <BotanicalDivider tone="gold" className="my-6" />

          <p className="font-serif text-2xl italic text-gold-300">
            {t.location.placeLabel}
          </p>
        </div>

        <div className="mt-12 grid items-stretch gap-6 sm:gap-8 lg:grid-cols-12">
          {/* Address & Directions Card */}
          <motion.div
            initial={{ opacity: 0, x: -20, y: 18 }}
            whileInView={{ opacity: 1, x: 0, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.7 }}
            className="flex flex-col justify-between rounded-3xl border border-gold-400/35 bg-noir-800 p-6 text-white shadow-luxury sm:p-8 lg:col-span-5 lg:p-10"
          >
            <div>
              <span className="inline-flex items-center gap-2 rounded-full border border-gold-400/40 bg-noir-900 px-3.5 py-1 text-[11px] font-medium uppercase tracking-[0.22em] text-gold-400">
                <MapPin className="h-3.5 w-3.5 text-flame-400" strokeWidth={1.4} aria-hidden="true" />
                {restaurantText.city}
              </span>

              <h3 className="mt-6 font-serif text-3xl font-normal text-white">
                {RESTAURANT_CONFIG.name}
              </h3>

              <div className="mt-8 space-y-6">
                <div className="group flex items-start gap-4">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-gold-400/40 bg-noir-900 text-gold-400 transition-all duration-300 group-hover:scale-105 group-hover:border-gold-400">
                    <MapPin className="h-4 w-4" strokeWidth={1.4} aria-hidden="true" />
                  </div>
                  <div>
                    <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-gold-400">
                      {t.location.addressLabel}
                    </p>
                    <p className="mt-1 text-sm leading-relaxed text-warmgray">
                      {restaurantText.address}
                    </p>
                  </div>
                </div>

                <div className="group flex items-start gap-4">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-gold-400/40 bg-noir-900 text-gold-400 transition-all duration-300 group-hover:scale-105 group-hover:border-gold-400">
                    <Clock className="h-4 w-4" strokeWidth={1.4} aria-hidden="true" />
                  </div>
                  <div>
                    <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-gold-400">
                      {t.location.hoursLabel}
                    </p>
                    <p className="mt-1 text-sm leading-relaxed text-warmgray">
                      {restaurantText.hours}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-10 border-t border-gold-400/20 pt-7">
              <a
                href={RESTAURANT_CONFIG.directionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex w-full items-center justify-center gap-3 rounded-full bg-gold-400 px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.2em] text-noir-900 transition hover:bg-gold-300 hover:shadow-goldGlow"
              >
                <Navigation
                  className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  strokeWidth={1.5}
                  aria-hidden="true"
                />
                <span>{t.location.directionsBtn}</span>
                <ExternalLink
                  className="h-3.5 w-3.5 opacity-75 transition-transform duration-300 group-hover:translate-x-0.5"
                  strokeWidth={1.5}
                  aria-hidden="true"
                />
              </a>
            </div>
          </motion.div>

          {/* Verified Google Maps Embed or Honest Architectural Placeholder */}
          <motion.div
            initial={{ opacity: 0, x: 20, y: 18 }}
            whileInView={{ opacity: 1, x: 0, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.65, delay: 0.1 }}
            ref={mapPanelRef}
            className="relative min-h-[320px] overflow-hidden rounded-3xl border border-gold-400/35 bg-noir-950 shadow-luxury sm:min-h-[380px] lg:col-span-7"
          >
            {mapUrl && mapStatus !== 'failed' ? (
              <>
                <iframe
                  title={t.location.mapFrameTitle}
                  src={mapUrl.toString()}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="h-full min-h-[320px] w-full border-0 sm:min-h-[380px]"
                  allowFullScreen
                  onLoad={handleMapLoad}
                  onError={handleMapError}
                />
                <div className="absolute inset-x-3 bottom-3 z-10 flex items-center justify-between gap-3 rounded-xl border border-gold-400/30 bg-noir-950/90 px-3 py-2.5 text-left shadow-luxury backdrop-blur-md sm:inset-x-4 sm:bottom-4 sm:px-4">
                  <div className="min-w-0">
                    <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-gold-400">
                      {t.location.addressLabel}
                    </p>
                    <p className="truncate text-xs text-white">
                      {restaurantText.address}
                    </p>
                  </div>
                  <a
                    href={RESTAURANT_CONFIG.directionsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-10 shrink-0 items-center gap-2 rounded-full bg-gold-400 px-3.5 text-[10px] font-semibold uppercase tracking-[0.12em] text-noir-900 transition hover:bg-gold-300 sm:px-4 sm:text-xs"
                  >
                    <Navigation className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{t.location.directionsBtn}</span>
                  </a>
                </div>
              </>
            ) : (
              <div
                role="status"
                aria-live="polite"
                className="relative flex h-full min-h-[320px] flex-col items-center justify-center overflow-hidden bg-gradient-to-br from-noir-900 via-noir-950 to-noir-900 p-6 text-center text-white sm:min-h-[380px] sm:p-8"
              >
                {/* Architectural grid overlay */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 opacity-20"
                  style={{
                    backgroundImage:
                      'linear-gradient(to right, rgba(212,175,55,0.35) 1px, transparent 1px), linear-gradient(to bottom, rgba(212,175,55,0.35) 1px, transparent 1px)',
                    backgroundSize: '44px 44px',
                  }}
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute h-72 w-72 rounded-full border border-gold-400/20"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute h-44 w-44 rounded-full border border-flame-400/25"
                />

                <div className="relative z-10 max-w-md space-y-3">
                  <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full border border-gold-400/55 bg-noir-900 text-gold-400 shadow-goldGlow">
                    <MapPin className="h-6 w-6" aria-hidden="true" />
                  </div>

                  <span className="inline-block rounded-full border border-gold-400/40 bg-noir-900/90 px-3.5 py-1 text-[10px] font-semibold uppercase tracking-[0.22em] text-gold-300">
                    {t.location.mapBadge}
                  </span>

                  <h3 className="font-serif text-2xl text-white sm:text-3xl">
                    {t.location.mapUnavailableTitle}
                  </h3>

                  <p className="text-xs leading-relaxed text-warmgray sm:text-sm">
                    {t.location.mapUnavailableDesc}
                  </p>

                  <p className="text-sm font-medium text-white">
                    {restaurantText.address}
                  </p>

                  <a
                    href={RESTAURANT_CONFIG.directionsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mx-auto inline-flex min-h-11 items-center justify-center gap-2 rounded-full bg-gold-400 px-5 text-xs font-semibold uppercase tracking-[0.16em] text-noir-900 transition hover:bg-gold-300 hover:shadow-goldGlow"
                  >
                    <Navigation className="h-4 w-4" aria-hidden="true" />
                    <span>{t.location.directionsBtn}</span>
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </div>
              </div>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
