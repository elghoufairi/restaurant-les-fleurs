import { motion } from 'framer-motion';
import { ArrowRight, CalendarDays, Sparkles } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import { MENU_ITEMS } from '../../data/menuItems';
import { getMenuItemText } from '../../data/menuLocalization';
import { useMediaPreferences } from '../../hooks/useMediaPreferences';
import { BotanicalDivider, RevealText } from '../ui/MotionPrimitives';

export function CouscousSection() {
  const { lang, t } = useLanguage();
  const { prefersReducedMotion } = useMediaPreferences();
  const couscousItems = MENU_ITEMS.filter((item) => item.id.startsWith('couscous-'));

  return (
    <section
      id="couscous"
      aria-labelledby="couscous-title"
      dir={lang === 'ar' ? 'rtl' : 'ltr'}
      className="section-anchor relative overflow-hidden border-y border-gold-400/20 bg-noir-900 text-white section-padding"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-40 top-1/4 h-[28rem] w-[28rem] rounded-full bg-flame-400/[0.06] blur-3xl"
      />

      <div className="section-container relative grid items-center gap-10 lg:grid-cols-[0.92fr_1.08fr] lg:gap-16">
        <div>
          <RevealText>
            <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.28em] text-gold-400">
              <span className="h-1.5 w-1.5 rounded-full bg-flame-400" />
              {t.couscous.eyebrow}
            </span>
          </RevealText>

          <RevealText delay={0.08}>
            <h2
              id="couscous-title"
              className="mt-4 max-w-xl font-serif text-4xl font-medium leading-[1.04] tracking-tight text-white sm:text-5xl lg:text-6xl"
            >
              {t.couscous.title}
            </h2>
          </RevealText>

          <BotanicalDivider tone="gold" className="my-6 max-w-xs" />

          <p className="max-w-xl text-base leading-relaxed text-warmgray sm:text-lg">
            {t.couscous.subtitle}
          </p>

          <div className="mt-7 flex flex-col gap-3 rounded-2xl border border-gold-400/25 bg-noir-950/85 p-4 sm:flex-row sm:items-center sm:gap-4 sm:p-5">
            <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-gold-400/40 bg-gold-400/10 text-gold-300">
              <CalendarDays className="h-5 w-5" strokeWidth={1.5} aria-hidden="true" />
            </span>
            <div>
              <p className="text-sm font-semibold text-white">{t.couscous.dailyLabel}</p>
              <p className="mt-1 text-xs leading-relaxed text-warmgray">{t.couscous.fridayLabel}</p>
            </div>
            <Sparkles className="hidden h-5 w-5 shrink-0 text-gold-400 sm:ms-auto sm:block" strokeWidth={1.4} aria-hidden="true" />
          </div>

          <div className="mt-8">
            <h3 className="font-serif text-xl text-gold-300">{t.couscous.selectionTitle}</h3>
            <ul className="mt-4 grid gap-x-7 sm:grid-cols-2">
              {couscousItems.map((item) => {
                const itemText = getMenuItemText(item, lang);

                return (
                  <li
                    key={item.id}
                    className="flex min-h-12 items-center justify-between gap-3 border-b border-white/10 py-3"
                  >
                    <span className="text-sm text-white/90">{itemText.name}</span>
                    {item.priceMad && (
                      <span className="shrink-0 text-xs font-semibold tracking-wide text-gold-400">
                        {item.priceMad}
                      </span>
                    )}
                  </li>
                );
              })}
            </ul>
          </div>

          <a
            href="#menu"
            className="group mt-7 inline-flex min-h-12 items-center gap-3 rounded-full border border-gold-400 bg-gold-400 px-6 py-3 text-xs font-semibold uppercase tracking-[0.16em] text-noir-900 transition hover:bg-gold-300 hover:shadow-goldGlow focus:outline-none focus-visible:ring-2 focus-visible:ring-gold-300"
          >
            <span>{t.couscous.cta}</span>
            <ArrowRight className="rtl-mirror h-4 w-4 transition-transform group-hover:translate-x-1" strokeWidth={1.5} aria-hidden="true" />
          </a>
        </div>

        <motion.figure
          initial={prefersReducedMotion ? false : { opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="relative mx-auto w-full max-w-2xl"
        >
          <div aria-hidden="true" className="absolute -inset-3 rounded-[2rem] border border-gold-400/30" />
          <div className="relative aspect-[4/3] overflow-hidden rounded-[1.75rem] border border-gold-400/45 bg-noir-900 shadow-luxury">
            <img
              src="/images/real-moroccan-table.jpg"
              alt={t.couscous.imageAlt}
              loading="lazy"
              className="cinematic-photo h-full w-full object-cover"
            />
            <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-noir-950/70 via-transparent to-noir-950/10" />
            <figcaption className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-5 sm:p-7">
              <span className="font-serif text-2xl text-white sm:text-3xl">{t.couscous.selectionTitle}</span>
              <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-gold-300/70 bg-noir-950/65 text-gold-300 backdrop-blur">
                <Sparkles className="h-5 w-5" strokeWidth={1.4} aria-hidden="true" />
              </span>
            </figcaption>
          </div>
          <div aria-hidden="true" className="absolute -bottom-5 -right-5 h-20 w-20 rounded-full border border-flame-400/35" />
        </motion.figure>
      </div>
    </section>
  );
}
