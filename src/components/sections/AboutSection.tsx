import { motion } from 'framer-motion';
import { useLanguage } from '../../context/LanguageContext';
import {
  ChefCraftIcon,
  HospitalityIcon,
  LotusBlossomIcon,
} from '../ui/LuxuryIcons';
import { BotanicalDivider } from '../ui/MotionPrimitives';

export function AboutSection() {
  const { t } = useLanguage();

  const pillars = [
    { Icon: ChefCraftIcon, title: t.about.pillarOneTitle, text: t.about.pillarOneText },
    { Icon: LotusBlossomIcon, title: t.about.pillarTwoTitle, text: t.about.pillarTwoText },
    { Icon: HospitalityIcon, title: t.about.pillarThreeTitle, text: t.about.pillarThreeText },
  ];

  return (
    <section
      id="histoire"
      aria-labelledby="story-title"
      className="section-anchor relative overflow-hidden bg-cream-100 text-noir-900 section-padding"
    >
      {/* Subtle gold & warm orange ambient glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-40 top-10 h-96 w-96 rounded-full bg-gold-400/15 blur-3xl"
      />

      <div className="section-container">
        <div className="grid items-start gap-12 lg:grid-cols-12 lg:gap-12 xl:gap-16">
          {/* Editorial Copy Column */}
          <div className="mx-auto w-full max-w-2xl lg:col-span-5 lg:mx-0 lg:max-w-none lg:pt-5">
            <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.3em] text-gold-600">
              <span className="h-1.5 w-1.5 rounded-full bg-flame-400" />
              {t.about.eyebrow}
            </span>

            <h2 id="story-title" className="mt-3 font-serif text-4xl font-medium tracking-tight text-noir-900 sm:text-5xl lg:text-6xl">
              {t.about.title}
            </h2>

            <BotanicalDivider tone="dark" className="my-6 !justify-start" />

            <motion.p
              initial={{ opacity: 0, x: -14, y: 10 }}
              whileInView={{ opacity: 1, x: 0, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
              className="max-w-2xl border-l-2 border-gold-400 pl-5 font-serif text-lg italic leading-relaxed text-noir-900 sm:pl-6 sm:text-2xl"
            >
              “{t.about.leadQuote}”
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.75, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
              className="mt-6 max-w-2xl space-y-4 text-sm leading-7 text-noir-700 sm:mt-7 sm:text-base"
            >
              <p>{t.about.bodyPrimary}</p>
              <p>{t.about.bodySecondary}</p>
            </motion.div>

          </div>

          {/* New restaurant photos, shown in a simple aligned pair. */}
          <div className="mx-auto w-full max-w-2xl lg:col-span-7 lg:mx-0 lg:max-w-none lg:pt-8">
            <div className="grid grid-cols-2 gap-3 sm:gap-4">
              <motion.figure
                initial={{ opacity: 0, x: 24, y: 10 }}
                whileInView={{ opacity: 1, x: 0, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
                className="group relative aspect-[2/3] overflow-hidden rounded-2xl border border-gold-400/45 bg-noir-900 shadow-luxury sm:aspect-[3/5] sm:rounded-3xl"
              >
                <img
                  src="/images/real-moroccan-dining-room-main.jpg"
                  alt={t.about.captionLeft}
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.025]"
                />
                <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-noir-950/90 via-noir-950/35 to-transparent px-3 pb-4 pt-10 text-[9px] font-medium leading-relaxed tracking-[0.1em] text-cream-100 sm:px-5 sm:pb-5 sm:text-[11px] sm:tracking-[0.14em]">
                  {t.about.captionLeft}
                </figcaption>
              </motion.figure>

              <motion.figure
                initial={{ opacity: 0, x: -18, y: 14 }}
                whileInView={{ opacity: 1, x: 0, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.75, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
                className="group relative aspect-[2/3] overflow-hidden rounded-2xl border border-gold-400/45 bg-noir-900 shadow-luxury sm:aspect-[3/5] sm:rounded-3xl"
              >
                <img
                  src="/images/real-moroccan-booth-table.jpg"
                  alt={t.about.captionRight}
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.025]"
                />
                <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-noir-950/90 via-noir-950/35 to-transparent px-3 pb-4 pt-10 text-[9px] font-medium leading-relaxed tracking-[0.1em] text-cream-100 sm:px-5 sm:pb-5 sm:text-[11px] sm:tracking-[0.14em]">
                  {t.about.captionRight}
                </figcaption>
              </motion.figure>
            </div>
          </div>
        </div>

        <div className="mt-10 grid gap-3 border-t border-gold-400/30 pt-7 sm:mt-12 sm:gap-4 sm:pt-8 md:grid-cols-3">
          {pillars.map(({ Icon, title, text }, i) => (
            <motion.article
              key={title}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.65, delay: i * 0.1, ease: [0.22, 1, 0.36, 1] }}
              className="group flex items-start gap-3.5 rounded-2xl border border-gold-400/20 bg-white/70 p-4 shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-gold-400/55 hover:shadow-md sm:p-5"
            >
              <div className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-gold-400/45 bg-noir-900 text-gold-400 shadow-sm transition-all duration-300 group-hover:scale-105 group-hover:border-gold-400 group-hover:shadow-goldGlow">
                <Icon size={20} />
              </div>
              <div className="pt-0.5">
                <h3 className="font-serif text-lg font-semibold leading-tight text-noir-900">
                  {title}
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-noir-700/80 sm:text-sm">
                  {text}
                </p>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
