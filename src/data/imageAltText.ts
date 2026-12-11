import type { Language } from '../types/restaurant';

/** Describes the actual reusable category photos, not the dish title beside them. */
export const MENU_IMAGE_ALT_TEXT: Record<string, Record<Language, string>> = {
  '/images/dish-dessert.jpg': {
    fr: 'Dessert glacé présenté avec une tuile croustillante',
    en: 'Chilled dessert served with a crisp pastry garnish',
  },
  '/images/dish-entree.jpg': {
    fr: 'Assiette de légumes dressés avec œuf et crevettes',
    en: 'Plated vegetables with egg and shrimp',
  },
  '/images/dish-grill.jpg': {
    fr: 'Bœuf grillé accompagné de légumes rôtis',
    en: 'Grilled beef served with roasted vegetables',
  },
  '/images/dish-seafood.jpg': {
    fr: 'Poisson et crevettes servis avec du citron',
    en: 'Fish and shrimp served with lemon',
  },
  '/images/drink-botanical.jpg': {
    fr: 'Table dressée avec un bouquet de fleurs blanches',
    en: 'Set dining table with a white flower arrangement',
  },
  '/images/real-grill-plate.jpg': {
    fr: 'Assiette de viande grillée avec riz, frites et brocoli',
    en: 'Grilled meat with rice, fries, and broccoli',
  },
  '/images/real-moroccan-table.jpg': {
    fr: 'Repas servi à table avec pain et plats marocains',
    en: 'Meal served at the table with bread and Moroccan dishes',
  },
  '/images/real-pastilla.jpg': {
    fr: 'Pâtisserie marocaine saupoudrée de sucre glace et de cannelle, garnie d’amandes',
    en: 'Moroccan pastry dusted with powdered sugar and cinnamon, topped with almonds',
  },
  '/images/story-table.jpg': {
    fr: 'Table dressée avec un bouquet de fleurs blanches',
    en: 'Set dining table with a white flower arrangement',
  },
};

export function getMenuImageAltText(image: string, lang: Language): string {
  return MENU_IMAGE_ALT_TEXT[image]?.[lang] ?? '';
}
