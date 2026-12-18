import { motion } from 'framer-motion';
import { ArrowRight, Languages, MapPin, Utensils } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import { useMediaPreferences } from '../../hooks/useMediaPreferences';
import { BotanicalDivider, RevealText } from '../ui/MotionPrimitives';

const featureIcons = [Utensils, Languages, MapPin];

export function TourismSection() {
  const { lang, t } = useLanguage();
  const { prefersReducedMotion } = useMediaPreferences();

  return (
    <section
      id="tourism"
      aria-labelledby="tourism-title"
      dir={lang === 'ar' ? 'rtl' : 'ltr'}
      className="section-anchor relative overflow-hidden bg-cream-50 text-noir-900 section-padding"
    >
      <div className="section-container grid items-center gap-10 lg:grid-cols-[0.92fr_1.08fr] lg:gap-16">
        <motion.figure
          initial={prefersReducedMotion ? false : { opacity: 0, x: lang === 'ar' ? 24 : -24 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="relative mx-auto w-full max-w-xl"
        >
          <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem] border border-gold-500/35 bg-noir-900 shadow-luxury sm:aspect-[5/4] lg:aspect-[4/5]">
            <img
              src="/images/real-moroccan-dining-room-wide.jpg"
              alt={t.tourism.imageAlt}
              loading="lazy"
              className="cinematic-photo h-full w-full object-cover"
            />
            <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-noir-950/75 via-noir-950/10 to-transparent" />
            <figcaption className="absolute inset-x-0 bottom-0 p-6 sm:p-8">
              <span className="inline-flex items-center gap-2 rounded-full border border-gold-300/50 bg-noir-950/70 px-4 py-2 text-[10px] font-semibold uppercase tracking-[0.22em] text-gold-300 backdrop-blur">
                <MapPin className="h-3.5 w-3.5" strokeWidth={1.5} aria-hidden="true" />
                {t.hero.eyebrow}
              </span>
            </figcaption>
          </div>
          <div aria-hidden="true" className="absolute -bottom-4 -left-4 h-24 w-24 rounded-full border border-gold-500/35" />
        </motion.figure>

        <div>
          <RevealText>
            <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.28em] text-gold-600">
              <span className="h-1.5 w-1.5 rounded-full bg-flame-400" />
              {t.tourism.eyebrow}
            </span>
          </RevealText>

          <RevealText delay={0.08}>
            <h2
              id="tourism-title"
              className="mt-4 max-w-2xl font-serif text-4xl font-medium leading-[1.04] tracking-tight text-noir-900 sm:text-5xl lg:text-6xl"
            >
              {t.tourism.title}
            </h2>
          </RevealText>

          <BotanicalDivider tone="dark" className="my-6 max-w-xs" />

          <p className="max-w-2xl text-base leading-relaxed text-noir-700 sm:text-lg">
            {t.tourism.subtitle}
          </p>

          <div className="mt-7 grid gap-3 sm:grid-cols-3 lg:grid-cols-1">
            {t.tourism.features.map((feature, index) => {
              const Icon = featureIcons[index] ?? Utensils;

              return (
                <motion.article
                  key={feature.title}
                  initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.45, delay: index * 0.07 }}
                  className="rounded-2xl border border-noir-900/10 bg-white/75 p-4 shadow-sm sm:p-5"
                >
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-gold-500/30 bg-gold-400/10 text-gold-700">
                    <Icon className="h-5 w-5" strokeWidth={1.5} aria-hidden="true" />
                  </span>
                  <h3 className="mt-3 font-serif text-lg font-medium text-noir-900">{feature.title}</h3>
                  <p className="mt-1 text-xs leading-relaxed text-noir-700 sm:text-sm">{feature.description}</p>
                </motion.article>
              );
            })}
          </div>

          <div className="mt-7 flex flex-col gap-3 min-[420px]:flex-row min-[420px]:flex-wrap">
            <a
              href="#menu"
              className="group inline-flex min-h-12 items-center justify-center gap-3 rounded-full border border-noir-900 bg-noir-900 px-6 py-3 text-xs font-semibold uppercase tracking-[0.16em] text-white transition hover:border-gold-500 hover:bg-gold-500 hover:text-noir-900 focus:outline-none focus-visible:ring-2 focus-visible:ring-gold-500"
            >
              <span>{t.tourism.menuCta}</span>
              <ArrowRight className="rtl-mirror h-4 w-4 transition-transform group-hover:translate-x-1" strokeWidth={1.5} aria-hidden="true" />
            </a>
            <a
              href="#contact"
              className="inline-flex min-h-12 items-center justify-center rounded-full border border-gold-600/45 px-6 py-3 text-xs font-semibold uppercase tracking-[0.16em] text-noir-900 transition hover:border-gold-600 hover:bg-gold-400/15 focus:outline-none focus-visible:ring-2 focus-visible:ring-gold-500"
            >
              {t.tourism.visitCta}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
