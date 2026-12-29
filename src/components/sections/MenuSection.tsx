import { lazy, Suspense, useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ChevronDown, ChevronUp, Search, X } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import { MENU_CATEGORIES, MENU_ITEMS } from '../../data/restaurantData';
import { hasMenuDishPhoto } from '../../data/menuItems';
import {
  assertMenuTranslations,
  getLocalizedMenuSearchText,
  getMenuCategoryText,
  getMenuItemText,
} from '../../data/menuLocalization';
import type { MenuCategoryId, MenuItem } from '../../types/restaurant';
import { MenuCategoryIcon } from '../ui/LuxuryIcons';
import { BotanicalDivider, RevealText } from '../ui/MotionPrimitives';
import { TiltMenuCard } from '../ui/TiltMenuCard';

const Dish3DViewer = lazy(() =>
  import('../ui/Dish3DViewer').then((module) => ({ default: module.Dish3DViewer }))
);

interface MenuSectionProps {
  activeCategory: MenuCategoryId;
  onSelectCategory: (category: MenuCategoryId) => void;
}

const INITIAL_ALL_COUNT = 12;

assertMenuTranslations(MENU_ITEMS);

export function MenuSection({ activeCategory, onSelectCategory }: MenuSectionProps) {
  const { lang, t } = useLanguage();
  const [searchQuery, setSearchQuery] = useState('');
  const [showAllInAllTab, setShowAllInAllTab] = useState(false);
  const [selectedDish, setSelectedDish] = useState<MenuItem | null>(null);
  const categoryFiltersRef = useRef<HTMLDivElement>(null);
  const previousCategoryRef = useRef(activeCategory);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    if (previousCategoryRef.current === activeCategory) return;
    previousCategoryRef.current = activeCategory;

    if (window.matchMedia('(max-width: 639px)').matches) {
      const filterRow = categoryFiltersRef.current;
      const selectedFilter = filterRow?.querySelector<HTMLElement>('[aria-selected="true"]');
      if (!filterRow || !selectedFilter) return;

      const rowBounds = filterRow.getBoundingClientRect();
      const filterBounds = selectedFilter.getBoundingClientRect();
      const scrollBehavior = prefersReducedMotion ? 'auto' : 'smooth';

      if (filterBounds.left < rowBounds.left) {
        filterRow.scrollBy({
          left: filterBounds.left - rowBounds.left - 12,
          behavior: scrollBehavior,
        });
      } else if (filterBounds.right > rowBounds.right) {
        filterRow.scrollBy({
          left: filterBounds.right - rowBounds.right + 12,
          behavior: scrollBehavior,
        });
      }
    }
  }, [activeCategory, prefersReducedMotion]);

  const categoryCounts = useMemo(() => {
    const counts: Record<string, number> = { all: MENU_ITEMS.length };
    for (const item of MENU_ITEMS) {
      counts[item.category] = (counts[item.category] || 0) + 1;
    }
    return counts;
  }, []);

  const filteredItems = useMemo(() => {
    const q = searchQuery.trim().toLocaleLowerCase(lang);
    return MENU_ITEMS.filter((item) => {
      const matchesCat = activeCategory === 'all' || item.category === activeCategory;
      if (!matchesCat) return false;
      if (!q) return true;
      return getLocalizedMenuSearchText(item, lang).some((text) =>
        text.toLocaleLowerCase(lang).includes(q)
      );
    });
  }, [activeCategory, lang, searchQuery]);

  const isTrimmed =
    activeCategory === 'all' &&
    !searchQuery.trim() &&
    !showAllInAllTab &&
    filteredItems.length > INITIAL_ALL_COUNT;

  const displayedItems = isTrimmed
    ? filteredItems.slice(0, INITIAL_ALL_COUNT)
    : filteredItems;

  const displayedGroups = useMemo(() => {
    const groups: Array<{ key: string; label: string; items: MenuItem[] }> = [];
    displayedItems.forEach((item) => {
      let group = groups[groups.length - 1];
      if (!group || group.key !== item.groupFr) {
        group = {
          key: item.groupFr,
          label: getMenuItemText(item, lang).group,
          items: [],
        };
        groups.push(group);
      }
      group.items.push(item);
    });
    return groups;
  }, [displayedItems, lang]);

  const activeCategoryMeta = MENU_CATEGORIES.find((c) => c.id === activeCategory);

  const handleCategoryClick = (category: MenuCategoryId) => {
    onSelectCategory(category);
    if (category !== 'all') {
      setShowAllInAllTab(false);
    }
  };

  return (
    <section
      id="menu"
      aria-labelledby="menu-title"
      className="section-anchor relative bg-noir-900 text-white section-padding"
    >
      <div className="section-container">
        {/* Heading */}
        <div className="mx-auto max-w-3xl text-center">
          <RevealText>
            <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.3em] text-gold-400">
              <span className="h-1.5 w-1.5 rounded-full bg-flame-400" />
              {t.menu.eyebrow}
            </span>
          </RevealText>

          <RevealText delay={0.08}>
            <h2 id="menu-title" className="mt-3 font-serif text-4xl font-light tracking-tight text-white sm:text-5xl lg:text-6xl">
              {t.menu.title}
            </h2>
          </RevealText>

          <BotanicalDivider tone="gold" className="my-6" />

          <p className="text-base leading-relaxed text-warmgray sm:text-lg">
            {t.menu.subtitle}
          </p>
        </div>

        {/* Search Input */}
        <div className="mx-auto mt-8 max-w-md">
          <div className="relative">
            <Search
              className="menu-search-icon pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-gold-400"
              strokeWidth={1.4}
              aria-hidden="true"
            />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={t.menu.searchPlaceholder}
              aria-label={t.menu.searchPlaceholder}
              className="menu-search-input w-full rounded-full border border-gold-400/35 bg-noir-800 py-3 pl-11 pr-10 text-sm text-white placeholder:text-warmgray/60 transition focus:border-gold-400 focus:outline-none focus:ring-1 focus:ring-gold-400/50"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                aria-label={t.menu.clearSearch}
                className="menu-search-clear absolute right-3 top-1/2 -translate-y-1/2 rounded-full p-1 text-warmgray transition hover:text-gold-400"
              >
                <X className="h-4 w-4" strokeWidth={1.4} />
              </button>
            )}
          </div>
        </div>

        {/* Animated Category Filters with Bespoke Culinary Icons */}
        <div
          ref={categoryFiltersRef}
          role="tablist"
          aria-orientation="horizontal"
          aria-label={t.menu.title}
          className="menu-category-scroll -mx-4 mt-8 flex flex-nowrap items-center justify-start gap-2.5 overflow-x-auto overflow-y-hidden overscroll-x-contain px-4 pb-2 scroll-smooth sm:mx-0 sm:flex-wrap sm:justify-center sm:gap-3 sm:overflow-visible sm:px-0 sm:pb-0"
        >
          <button
            type="button"
            role="tab"
            aria-selected={activeCategory === 'all'}
            onClick={() => handleCategoryClick('all')}
            className={`group relative shrink-0 rounded-full px-4 py-2.5 text-xs font-semibold uppercase tracking-[0.16em] transition-colors ${
              activeCategory === 'all'
                ? 'text-noir-900'
                : 'border border-gold-400/30 bg-noir-800 text-warmgray hover:border-gold-400 hover:text-white'
            }`}
          >
            {activeCategory === 'all' && (
              <motion.span
                layoutId="menu-category-pill"
                transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                className="absolute inset-0 rounded-full bg-gold-400 shadow-goldGlow"
              />
            )}
            <span className="relative z-10 inline-flex items-center gap-2">
              <MenuCategoryIcon
                category="all"
                size={15}
                className={`transition-transform duration-300 group-hover:scale-110 ${
                  activeCategory === 'all' ? 'text-noir-900' : 'text-gold-400'
                }`}
              />
              <span>
                {t.menu.allCategories} ({categoryCounts.all})
              </span>
            </span>
          </button>

          {MENU_CATEGORIES.map((category) => {
            const isActive = activeCategory === category.id;
            const categoryText = getMenuCategoryText(category, lang);
            return (
              <button
                key={category.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => handleCategoryClick(category.id)}
                className={`group relative shrink-0 rounded-full px-4 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] transition-colors ${
                  isActive
                    ? 'text-noir-900'
                    : 'border border-gold-400/30 bg-noir-800 text-warmgray hover:border-gold-400 hover:text-white'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="menu-category-pill"
                    transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                    className="absolute inset-0 rounded-full bg-gold-400 shadow-goldGlow"
                  />
                )}
                <span className="relative z-10 inline-flex items-center gap-2">
                  <MenuCategoryIcon
                    category={category.id}
                    size={15}
                    className={`transition-transform duration-300 group-hover:scale-110 ${
                      isActive ? 'text-noir-900' : 'text-gold-400'
                    }`}
                  />
                  <span>
                    {categoryText.label} (
                    {categoryCounts[category.id] || 0})
                  </span>
                </span>
              </button>
            );
          })}
        </div>

        {/* Selected Category Subtitle */}
        {activeCategoryMeta && (
          <motion.p
            key={activeCategoryMeta.id}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            className="mt-6 text-center font-serif text-lg italic text-gold-300"
          >
            {getMenuCategoryText(activeCategoryMeta, lang).subtitle}
          </motion.p>
        )}

        {/* Menu Cards Grid */}
        {displayedItems.length === 0 ? (
          <div className="mt-14 rounded-2xl border border-gold-400/25 bg-noir-800 py-14 text-center">
            <p className="font-serif text-2xl text-gold-300">{t.menu.noResults}</p>
            <button
              type="button"
              onClick={() => {
                setSearchQuery('');
                onSelectCategory('all');
              }}
              className="mt-5 rounded-full border border-gold-400 px-6 py-2 text-xs font-semibold uppercase tracking-[0.18em] text-gold-400 transition hover:bg-gold-400 hover:text-noir-900"
            >
              {t.menu.clearSearch}
            </button>
          </div>
        ) : (
          <motion.div
            layout
            className="mt-12 space-y-12"
          >
            {displayedGroups.map((group) => (
              <div key={group.key}>
                <h3 className="mb-5 flex items-center gap-4 font-serif text-2xl font-medium text-gold-300 sm:text-3xl">
                  <span>{group.label}</span>
                  <span className="h-px flex-1 bg-gold-400/25" aria-hidden="true" />
                </h3>
                {group.items.some((item) => hasMenuDishPhoto(item.id)) && (
                  <motion.div
                    layout
                    className="grid gap-5 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3 lg:gap-7"
                  >
                    <AnimatePresence mode="popLayout">
                      {group.items
                        .filter((item) => hasMenuDishPhoto(item.id))
                        .map((item, idx) => (
                          <TiltMenuCard
                            key={item.id}
                            item={item}
                            lang={lang}
                            index={idx}
                            onView3D={setSelectedDish}
                          />
                        ))}
                    </AnimatePresence>
                  </motion.div>
                )}
                {group.items.some((item) => !hasMenuDishPhoto(item.id)) && (
                  <ul className="mt-5 divide-y divide-gold-400/15 border-y border-gold-400/15">
                    {group.items
                      .filter((item) => !hasMenuDishPhoto(item.id))
                      .map((item) => {
                        const { name } = getMenuItemText(item, lang);
                        const price = item.priceMad ?? t.menu.priceNotListed;
                        return (
                          <li
                            key={item.id}
                            className="flex items-baseline justify-between gap-5 py-3.5"
                          >
                            <span className="min-w-0 text-sm font-medium leading-relaxed text-white sm:text-base">
                              {name}
                            </span>
                            <span className="shrink-0 font-serif text-base font-semibold tracking-wide text-gold-400 sm:text-lg">
                              {price}
                            </span>
                          </li>
                        );
                      })}
                  </ul>
                )}
              </div>
            ))}
          </motion.div>
        )}

        {/* Expand / Collapse All Dishes Toggle when on "All Categories" */}
        {activeCategory === 'all' &&
          !searchQuery.trim() &&
          filteredItems.length > INITIAL_ALL_COUNT && (
            <div className="mt-12 flex justify-center">
              <button
                type="button"
                onClick={() => setShowAllInAllTab((prev) => !prev)}
                className="group inline-flex items-center gap-3 rounded-full border border-gold-400/60 bg-noir-800 px-8 py-3.5 text-xs font-semibold uppercase tracking-[0.2em] text-gold-400 transition hover:border-gold-400 hover:bg-gold-400 hover:text-noir-900 hover:shadow-goldGlow"
              >
                {showAllInAllTab ? (
                  <>
                    <span>{t.menu.showLess}</span>
                    <ChevronUp
                      className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5"
                      strokeWidth={1.4}
                      aria-hidden="true"
                    />
                  </>
                ) : (
                  <>
                    <span>
                      {t.menu.showAllPrefix} ({filteredItems.length})
                    </span>
                    <ChevronDown
                      className="h-4 w-4 transition-transform duration-300 group-hover:translate-y-0.5"
                      strokeWidth={1.4}
                      aria-hidden="true"
                    />
                  </>
                )}
              </button>
            </div>
          )}
      </div>
      {selectedDish && (
        <Suspense fallback={null}>
          <Dish3DViewer
            modelSrc={
              selectedDish.model3D.enabled ? selectedDish.model3D.glb : null
            }
            iosSrc={
              selectedDish.model3D.enabled ? selectedDish.model3D.usdz : null
            }
            poster={selectedDish.image}
            dishName={getMenuItemText(selectedDish, lang).name}
            price={selectedDish.priceMad ?? t.menu.priceNotListed}
            description={
              getMenuItemText(selectedDish, lang).description ||
              t.dishViewer.descriptionUnavailable
            }
            language={lang}
            onClose={() => setSelectedDish(null)}
          />
        </Suspense>
      )}
    </section>
  );
}
