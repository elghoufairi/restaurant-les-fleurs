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
  '/images/salad-avocado-tuna.jpg': {
    fr: 'Salade d’avocat et de thon avec des légumes frais',
    en: 'Avocado and tuna salad with fresh vegetables',
  },
  '/images/salad-chef.jpg': {
    fr: 'Salade du chef composée de légumes, d’œuf et de thon',
    en: 'Chef’s salad with vegetables, egg, and tuna',
  },
  '/images/salad-moroccan.jpg': {
    fr: 'Salade marocaine de crudités avec olives et légumes frais',
    en: 'Moroccan salad with fresh vegetables and olives',
  },
  '/images/salad-nicoise.jpg': {
    fr: 'Salade niçoise garnie de thon, pommes de terre, œuf et légumes',
    en: 'Niçoise salad with tuna, potatoes, egg, and vegetables',
  },
  '/images/salad-tomato.jpg': {
    fr: 'Salade de tomates fraîches avec poivrons et olives',
    en: 'Fresh tomato salad with peppers and olives',
  },
  '/images/shrimp-plate.jpg': {
    fr: 'Assiette de crevettes accompagnées de légumes, riz et citron',
    en: 'Shrimp served with vegetables, rice, and lemon',
  },
  '/images/vegetable-tagine.jpg': {
    fr: 'Tagine marocain de légumes servi dans un plat traditionnel',
    en: 'Moroccan vegetable tagine served in a traditional dish',
  },
  '/images/seafood-paella.jpg': {
    fr: 'Paella aux fruits de mer avec crevettes, moules et citron',
    en: 'Seafood paella with shrimp, mussels, and lemon',
  },
  '/images/chicken-pastilla.jpg': {
    fr: 'Pastilla marocaine saupoudrée de sucre glace et garnie d’amandes',
    en: 'Moroccan pastilla dusted with powdered sugar and topped with almonds',
  },
  '/images/mixed-fried-seafood.jpg': {
    fr: 'Friture de fruits de mer avec calamars, crevettes et poisson',
    en: 'Mixed fried seafood with calamari, shrimp, and fish',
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
