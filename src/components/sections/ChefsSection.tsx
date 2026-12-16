import { motion } from 'framer-motion';
import { ArrowRight, CakeSlice, Fish, Flame } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';

const chefPhotos = [
  '/images/dish-seafood.jpg',
  '/images/dish-grill.jpg',
  '/images/dish-dessert.jpg',
];

const chefIcons = [Fish, Flame, CakeSlice];

export function ChefsSection() {
  const { t } = useLanguage();

  return (
    <section
      id="chefs"
      aria-labelledby="chefs-title"
      className="section-anchor relative overflow-hidden border-y border-gold-400/20 bg-noir-950 text-white section-padding"
    >
      <div aria-hidden="true" className="pointer-events-none absolute -right-40 top-0 h-[28rem] w-[28rem] rounded-full bg-gold-400/[0.06] blur-3xl" />

      <div className="section-container relative">
        <header className="mx-auto max-w-3xl text-center">
          <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.28em] text-gold-400">
            <span className="h-1.5 w-1.5 rounded-full bg-flame-400" />
            {t.chefs.eyebrow}
          </span>

          <h2 id="chefs-title" className="mt-3 font-serif text-4xl font-medium leading-[1.04] tracking-tight text-white sm:text-5xl lg:text-6xl">
            {t.chefs.title}
          </h2>

          <div aria-hidden="true" className="my-6 flex items-center justify-center gap-3">
            <span className="h-px w-16 bg-gradient-to-r from-gold-400 to-flame-400" />
            <span className="h-1.5 w-1.5 rotate-45 border border-gold-400" />
            <span className="h-px w-16 bg-gradient-to-r from-flame-400 to-gold-400" />
          </div>

          <p className="text-base leading-relaxed text-warmgray sm:text-lg">
            {t.chefs.subtitle}
          </p>
        </header>

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:mt-14 lg:grid-cols-3 lg:gap-6">
          {t.chefs.cards.map((chef, index) => {
            const Icon = chefIcons[index];

            return (
              <motion.div
                key={chef.title}
                initial={{ opacity: 0, x: index % 2 === 0 ? -14 : 14, y: 18 }}
                whileInView={{ opacity: 1, x: 0, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.55, delay: index * 0.08, ease: [0.22, 1, 0.36, 1] }}
                className="h-full"
              >
              <article
                className="touch-hover-static group overflow-hidden rounded-[1.5rem] border border-gold-400/25 bg-noir-900/80 shadow-luxury transition duration-500 hover:-translate-y-1 hover:border-gold-400/65 hover:shadow-goldGlow"
              >
                <div className="relative aspect-[4/3] overflow-hidden bg-noir-800">
                  <img
                    src={chefPhotos[index]}
                    alt={chef.imageAlt}
                    loading="lazy"
                    className="cinematic-photo h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.05]"
                  />
                  <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-noir-950/80 via-noir-950/5 to-noir-950/15" />

                  <span className="absolute left-5 top-5 inline-flex items-center gap-2 rounded-full border border-white/20 bg-noir-950/75 px-3.5 py-2 text-[10px] font-semibold uppercase tracking-[0.16em] text-white backdrop-blur-md">
                    <Icon className="h-3.5 w-3.5 text-gold-300" strokeWidth={1.5} aria-hidden="true" />
                    {chef.specialty}
                  </span>

                  <span aria-hidden="true" className="absolute bottom-4 right-5 font-serif text-4xl leading-none text-white/80">
                    0{index + 1}
                  </span>
                </div>

                <div className="p-6 sm:p-7">
                  <span className="text-[10px] font-semibold uppercase tracking-[0.22em] text-flame-400">
                    {chef.specialty}
                  </span>
                  <h3 className="mt-2 font-serif text-2xl font-medium text-white sm:text-3xl">
                    {chef.title}
                  </h3>
                  <div aria-hidden="true" className="my-4 h-px w-12 bg-gradient-to-r from-gold-400 to-flame-400 transition-all duration-500 group-hover:w-20" />
                  <p className="min-h-[3.5rem] text-sm leading-relaxed text-warmgray">
                    {chef.description}
                  </p>
                </div>
              </article>
              </motion.div>
            );
          })}
        </div>

        <div className="mt-8 text-center sm:mt-10">
          <a
            href="#menu"
            className="group inline-flex min-h-12 items-center gap-3 rounded-full border border-gold-400/50 px-6 py-3 text-xs font-semibold uppercase tracking-[0.17em] text-gold-300 transition hover:border-gold-400 hover:bg-gold-400 hover:text-noir-900 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold-400"
          >
            <span>{t.chefs.cta}</span>
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" strokeWidth={1.5} aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}
