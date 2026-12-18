import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import { getMenuImageAltText } from '../../data/imageAltText';
import { SPECIALITIES } from '../../data/restaurantData';
import { getSpecialityText } from '../../data/visualLocalization';
import {
  FlameGrillIcon,
  SeafoodWaveIcon,
  TagineIcon,
} from '../ui/LuxuryIcons';
import { BotanicalDivider, RevealText } from '../ui/MotionPrimitives';

export function SpecialitiesSection() {
  const { lang, t } = useLanguage();

  const renderSpecialityIcon = (id: string) => {
    if (id === 'spec-sea') return <SeafoodWaveIcon size={15} className="text-gold-400" />;
    if (id === 'spec-grill') return <FlameGrillIcon size={15} className="text-gold-400" />;
    return <TagineIcon size={15} className="text-gold-400" />;
  };

  return (
    <section
      id="specialites"
      aria-labelledby="specialities-title"
      className="section-anchor relative overflow-hidden border-y border-gold-400/20 bg-noir-950 text-white section-padding"
    >
      <div className="section-container relative z-10">
        <div className="mx-auto max-w-3xl text-center">
          <RevealText>
            <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.3em] text-gold-400">
              <span className="h-1.5 w-1.5 rounded-full bg-flame-400" />
              {t.specialities.eyebrow}
            </span>
          </RevealText>

          <RevealText delay={0.1}>
            <h2 id="specialities-title" className="mt-3 font-serif text-4xl font-light tracking-tight text-white sm:text-5xl lg:text-6xl">
              {t.specialities.title}
            </h2>
          </RevealText>

          <BotanicalDivider tone="gold" className="my-6" />

          <p className="text-base leading-relaxed text-warmgray sm:text-lg">
            {t.specialities.subtitle}
          </p>
        </div>

        <div className="mt-14 space-y-16 lg:space-y-20">
          {SPECIALITIES.map((item, idx) => {
            const reverse = idx % 2 === 1;
            const text = getSpecialityText(item, lang);
            return (
              <motion.article
                key={item.id}
                initial={{ opacity: 0, x: reverse ? 18 : -18, y: 26 }}
                whileInView={{ opacity: 1, x: 0, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.65,
                  delay: idx * 0.1,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="grid items-center gap-10 lg:grid-cols-12 lg:gap-14"
              >
                {/* Image Block */}
                <div
                  className={`lg:col-span-7 ${reverse ? 'lg:order-2' : 'lg:order-1'}`}
                >
                  <div className="group relative overflow-hidden rounded-3xl border border-gold-400/35 bg-noir-900 shadow-luxury transition-all duration-500 hover:border-gold-400/70 hover:shadow-goldGlow">
                    <div className="aspect-[16/10] overflow-hidden">
                      <img
                        src={item.image}
                        alt={getMenuImageAltText(item.image, lang)}
                        loading="lazy"
                        className="cinematic-photo h-full w-full object-cover transition-transform duration-1000 ease-out group-hover:scale-105"
                      />
                    </div>
                    <div className="absolute inset-0 bg-gradient-to-t from-noir-950/85 via-transparent to-transparent" />
                    <div className="absolute bottom-5 left-6 right-6 flex items-center justify-between">
                      <span className="inline-flex items-center gap-2 rounded-full border border-gold-400/50 bg-noir-900/85 px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.22em] text-gold-300 backdrop-blur-md">
                        {renderSpecialityIcon(item.id)}
                        <span>{text.tag}</span>
                      </span>
                      <span className="font-serif text-xl font-medium text-gold-400">
                        {item.priceMad}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Editorial Copy Block */}
                <div
                  className={`lg:col-span-5 ${reverse ? 'lg:order-1' : 'lg:order-2'}`}
                >
                  <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.25em] text-flame-400">
                    {renderSpecialityIcon(item.id)}
                    <span>{text.subtitle}</span>
                  </span>

                  <h3 className="mt-3 font-serif text-3xl font-normal leading-tight text-white sm:text-4xl">
                    {text.title}
                  </h3>

                  <div className="my-5 h-px w-16 bg-gradient-to-r from-gold-400 to-flame-400" />

                  <p className="text-base leading-relaxed text-warmgray">
                    {text.description}
                  </p>

                  <a
                    href="#menu"
                    className="group mt-7 inline-flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.22em] text-gold-400 transition hover:text-gold-300"
                  >
                    <span>{t.specialities.ctaExplore}</span>
                    <ArrowRight
                      className="h-4 w-4 text-flame-400 transition-transform duration-300 group-hover:translate-x-1.5"
                      strokeWidth={1.4}
                    />
                  </a>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
