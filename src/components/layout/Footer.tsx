import { ArrowUp, MapPin, Phone } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import { MENU_CATEGORIES, RESTAURANT_CONFIG } from '../../data/restaurantData';
import type { MenuCategoryId } from '../../types/restaurant';
import { BotanicalLogo } from '../ui/BotanicalLogo';
import { InstagramCrestIcon, MenuCategoryIcon } from '../ui/LuxuryIcons';

interface FooterProps {
  onSelectCategory: (category: MenuCategoryId) => void;
}

export function Footer({ onSelectCategory }: FooterProps) {
  const { lang, t } = useLanguage();

  const handleCategoryJump = (categoryId: MenuCategoryId) => {
    onSelectCategory(categoryId);
    const el = document.getElementById('menu');
    el?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <footer className="relative border-t border-gold-400/25 bg-noir-950 text-white">
      <div className="section-container py-16 lg:py-20">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-12">
          {/* Brand Column */}
          <div className="lg:col-span-4">
            <BotanicalLogo size="footer" />
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-warmgray">
              {t.footer.tagline}
            </p>
            <div className="mt-6 inline-flex items-center gap-2 rounded-full border border-gold-400/30 bg-noir-900 px-3.5 py-1.5 text-xs text-gold-300">
              <MapPin className="h-3.5 w-3.5 text-flame-400" strokeWidth={1.4} aria-hidden="true" />
              <span>{RESTAURANT_CONFIG.name} — Casablanca</span>
            </div>
          </div>

          {/* Navigation Links */}
          <div className="lg:col-span-2">
            <h3 className="text-xs font-semibold uppercase tracking-[0.22em] text-gold-400">
              {t.footer.navigationTitle}
            </h3>
            <ul className="mt-5 space-y-3 text-sm text-warmgray">
              <li>
                <a href="#accueil" className="transition hover:text-gold-400">
                  {t.nav.home}
                </a>
              </li>
              <li>
                <a href="#histoire" className="transition hover:text-gold-400">
                  {t.nav.story}
                </a>
              </li>
              <li>
                <a href="#menu" className="transition hover:text-gold-400">
                  {t.nav.menu}
                </a>
              </li>
              <li>
                <a href="#galerie" className="transition hover:text-gold-400">
                  {t.nav.gallery}
                </a>
              </li>
              <li>
                <a href="#chefs" className="transition hover:text-gold-400">
                  {t.nav.chefs}
                </a>
              </li>
              <li>
                <a href="#avis" className="transition hover:text-gold-400">
                  {t.nav.reviews}
                </a>
              </li>
              <li>
                <a href="#contact" className="transition hover:text-gold-400">
                  {t.nav.contact}
                </a>
              </li>
            </ul>
          </div>

          {/* Menu Categories with Custom Category Icons */}
          <div className="lg:col-span-3">
            <h3 className="text-xs font-semibold uppercase tracking-[0.22em] text-gold-400">
              {t.footer.categoriesTitle}
            </h3>
            <ul className="mt-5 space-y-2.5 text-sm text-warmgray">
              {MENU_CATEGORIES.map((cat) => (
                <li key={cat.id}>
                  <button
                    type="button"
                    onClick={() => handleCategoryJump(cat.id)}
                    className="group inline-flex items-center gap-2.5 text-left transition hover:text-gold-400"
                  >
                    <MenuCategoryIcon
                      category={cat.id}
                      size={14}
                      className="shrink-0 text-gold-400/75 transition-transform duration-300 group-hover:scale-110 group-hover:text-gold-400"
                    />
                    <span>{lang === 'fr' ? cat.labelFr : cat.labelEn}</span>
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Location, Contact & Social */}
          <div className="lg:col-span-3">
            <h3 className="text-xs font-semibold uppercase tracking-[0.22em] text-gold-400">
              {t.footer.contactTitle}
            </h3>
            <div className="mt-5 space-y-3 text-sm text-warmgray">
              <p className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-gold-400" strokeWidth={1.4} aria-hidden="true" />
                <span>{lang === 'fr' ? RESTAURANT_CONFIG.addressFr : RESTAURANT_CONFIG.addressEn}</span>
              </p>
              <p className="flex items-start gap-2.5">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-gold-400" strokeWidth={1.4} aria-hidden="true" />
                <span>{RESTAURANT_CONFIG.phoneDisplay ?? t.contact.phonePlaceholder}</span>
              </p>
            </div>

            <div className="mt-6">
              <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-gold-400/85">
                {t.footer.followTitle}
              </p>
              <div className="mt-3 flex items-center gap-3">
                <a
                  href={RESTAURANT_CONFIG.instagramUrl ?? undefined}
                  aria-label="Instagram Restaurant Les Fleurs"
                  className="group inline-flex h-10 w-10 items-center justify-center rounded-full border border-gold-400/35 bg-noir-900 text-warmgray transition hover:border-gold-400 hover:text-gold-400 hover:shadow-goldGlow"
                >
                  <InstagramCrestIcon
                    size={17}
                    className="transition-transform duration-300 group-hover:scale-110"
                  />
                </a>
                <a
                  href={RESTAURANT_CONFIG.directionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Google Maps Restaurant Les Fleurs"
                  className="group inline-flex h-10 w-10 items-center justify-center rounded-full border border-gold-400/35 bg-noir-900 text-warmgray transition hover:border-gold-400 hover:text-gold-400 hover:shadow-goldGlow"
                >
                  <MapPin
                    className="h-4 w-4 transition-transform duration-300 group-hover:scale-110"
                    strokeWidth={1.4}
                    aria-hidden="true"
                  />
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="gold-divider my-10" />

        <div className="flex flex-col items-center justify-between gap-4 text-xs text-warmgray/80 sm:flex-row">
          <p>
            © {new Date().getFullYear()} {RESTAURANT_CONFIG.name} —{' '}
            {lang === 'fr' ? RESTAURANT_CONFIG.cityFr : RESTAURANT_CONFIG.cityEn}. {t.footer.rights}
          </p>

          <a
            href="#accueil"
            className="group inline-flex items-center gap-2 rounded-full border border-gold-400/35 px-4 py-1.5 text-[11px] uppercase tracking-[0.18em] text-gold-400 transition hover:border-gold-400 hover:bg-noir-900 hover:shadow-goldGlow"
          >
            <span>{t.footer.backToTop}</span>
            <ArrowUp
              className="h-3.5 w-3.5 transition-transform duration-300 group-hover:-translate-y-0.5"
              strokeWidth={1.4}
              aria-hidden="true"
            />
          </a>
        </div>
      </div>
    </footer>
  );
}
