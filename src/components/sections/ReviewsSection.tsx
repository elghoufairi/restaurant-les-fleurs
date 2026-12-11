import { ExternalLink, MapPin, Navigation, Star } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import { RESTAURANT_CONFIG } from '../../data/restaurantData';
import { BotanicalDivider } from '../ui/MotionPrimitives';

export function ReviewsSection() {
  const { lang, t } = useLanguage();
  const address = lang === 'fr' ? RESTAURANT_CONFIG.addressFr : RESTAURANT_CONFIG.addressEn;
  const googleRating = RESTAURANT_CONFIG.googleRating;
  const reviewCount =
    RESTAURANT_CONFIG.googleReviewCount === null
      ? null
      : new Intl.NumberFormat(lang === 'fr' ? 'fr-FR' : 'en-US').format(
          RESTAURANT_CONFIG.googleReviewCount
        );
  const fullStars =
    googleRating === null ? 0 : Math.floor(googleRating);

  return (
    <section
      id="avis"
      aria-labelledby="reviews-title"
      className="section-anchor relative overflow-hidden border-t border-gold-400/15 bg-cream-100 text-noir-900 section-padding"
    >
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -right-24 top-12 h-80 w-80 rounded-full bg-gold-400/10 blur-3xl" />
        <div className="absolute -bottom-36 left-[8%] h-72 w-72 rounded-full bg-flame-400/5 blur-3xl" />
      </div>

      <div className="section-container relative grid items-center gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-14">
        <div className="mx-auto max-w-xl lg:mx-0">
            <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.3em] text-gold-700">
              <span className="h-1.5 w-1.5 rounded-full bg-flame-400" />
              {t.reviews.eyebrow}
            </span>

            <h2 id="reviews-title" className="mt-3 font-serif text-4xl font-medium leading-[1.05] tracking-tight text-noir-900 sm:text-5xl lg:text-6xl">
              {t.reviews.title}
            </h2>

            <BotanicalDivider tone="dark" className="my-6 !justify-start" />

            <p className="max-w-lg text-base leading-relaxed text-noir-700 sm:text-lg">
              {t.reviews.subtitle}
            </p>

            <div className="mt-8 border-l-2 border-gold-400 pl-5">
              <h3 className="font-serif text-2xl font-medium text-noir-900 sm:text-3xl">
                {t.reviews.cardTitle}
              </h3>
              <p className="mt-2 max-w-lg text-sm leading-relaxed text-noir-700 sm:text-base">
                {t.reviews.cardText}
              </p>
            </div>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <a
                href={RESTAURANT_CONFIG.googleReviewsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex min-h-12 items-center justify-center gap-2.5 rounded-full bg-noir-900 px-6 py-3 text-xs font-semibold uppercase tracking-[0.16em] text-gold-300 transition hover:bg-noir-800 hover:shadow-luxury focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold-600"
              >
                <span>{t.reviews.cta}</span>
                <ExternalLink className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" strokeWidth={1.5} aria-hidden="true" />
              </a>
              <a
                href={RESTAURANT_CONFIG.directionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-12 items-center justify-center gap-2.5 rounded-full border border-noir-900/20 px-6 py-3 text-xs font-semibold uppercase tracking-[0.16em] text-noir-900 transition hover:border-gold-600 hover:bg-white/60 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold-600"
              >
                <Navigation className="h-4 w-4 text-gold-700" strokeWidth={1.5} aria-hidden="true" />
                <span>{t.reviews.directionsCta}</span>
              </a>
            </div>

            <div className="mt-9 border-t border-noir-900/10 pt-6">
              <div className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-gold-700" strokeWidth={1.5} aria-hidden="true" />
                <div>
                  <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-gold-700">
                    {t.reviews.addressLabel}
                  </p>
                  <p className="mt-1 text-sm leading-relaxed text-noir-700">{address}</p>
                </div>
              </div>
              <p className="mt-4 pl-7 text-[11px] leading-relaxed text-noir-700/65">
                {t.reviews.snapshotNote}
              </p>
            </div>
        </div>

        <div className="group relative mx-auto min-h-[360px] w-full max-w-2xl overflow-hidden rounded-[2rem] border border-gold-400/45 bg-noir-900 shadow-luxury sm:aspect-[5/4] sm:min-h-0">
            <img
              src="/images/real-interior.jpg"
              alt={t.reviews.imageAlt}
              loading="lazy"
              className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
            />
            <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-b from-noir-950/15 via-transparent to-noir-950/80" />

            <span className="absolute left-5 top-5 inline-flex items-center gap-2 rounded-full border border-white/20 bg-noir-950/70 px-4 py-2 text-[10px] font-semibold uppercase tracking-[0.2em] text-white backdrop-blur-md sm:left-7 sm:top-7">
              <span className="h-1.5 w-1.5 rounded-full bg-gold-400" />
              Google Maps
            </span>

            <div className="absolute inset-x-4 bottom-4 rounded-2xl border border-white/15 bg-noir-950/75 p-5 text-white backdrop-blur-md sm:inset-x-7 sm:bottom-7 sm:p-6">
              <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-gold-300">
                {t.reviews.ratingLabel}
              </p>
              {googleRating !== null ? (
                <div className="mt-3 flex flex-wrap items-center gap-x-5 gap-y-3">
                  <span
                    role="img"
                    aria-label={`${googleRating.toFixed(1)} ${t.reviews.ratingOutOf}`}
                    className="font-serif text-5xl leading-none text-white sm:text-6xl"
                  >
                    {googleRating.toFixed(1)}
                  </span>
                  <div>
                    <div role="img" className="flex items-center gap-1 text-gold-400" aria-label={t.reviews.starsLabel}>
                      {[1, 2, 3, 4, 5].map((star) => (
                        <Star
                          key={star}
                          className={`h-4 w-4 ${star <= fullStars ? 'fill-current' : 'text-white/60'}`}
                          strokeWidth={1.5}
                          aria-hidden="true"
                        />
                      ))}
                    </div>
                    {reviewCount !== null ? (
                      <p className="mt-1.5 text-xs text-warmgray">
                        {reviewCount}+ {t.reviews.reviewCountLabel}
                      </p>
                    ) : null}
                  </div>
                </div>
              ) : null}
              <span className="mt-3 block font-serif text-xl text-white sm:text-right">
                {RESTAURANT_CONFIG.name}
              </span>
            </div>
        </div>
      </div>
    </section>
  );
}
