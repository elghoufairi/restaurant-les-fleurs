import type { Language } from '../types/restaurant';

/** Describes the actual reusable category photos, not the dish title beside them. */
export const MENU_IMAGE_ALT_TEXT: Record<string, Partial<Record<Language, string>>> = {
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
  '/images/Elegant Avocado Tuna Salad.jpg': {
    fr: 'Salade d’avocat et de thon dressée avec tomates et légumes frais',
    en: 'Avocado and tuna salad with tomatoes and fresh vegetables',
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
  '/images/moroccan-couscous.jpg': {
    fr: 'Couscous marocain garni de légumes et de pois chiches, servi dans un plat traditionnel',
    en: 'Moroccan couscous topped with vegetables and chickpeas, served in a traditional dish',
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

const ADDITIONAL_MENU_IMAGE_ALT_TEXT: Record<
  string,
  Record<'ar' | 'es' | 'de' | 'it', string>
> = {
  '/images/dish-dessert.jpg': {
    es: 'Postre frío servido con una teja crujiente',
    de: 'Gekühltes Dessert mit knuspriger Gebäckgarnitur',
    it: 'Dessert freddo servito con una cialda croccante',
    ar: 'حلوى باردة تقدم مع قطعة مقرمشة',
  },
  '/images/dish-entree.jpg': {
    es: 'Verduras presentadas con huevo y gambas',
    de: 'Angerichtetes Gemüse mit Ei und Garnelen',
    it: 'Verdure impiattate con uovo e gamberi',
    ar: 'خضروات مرتبة مع البيض والروبيان',
  },
  '/images/dish-grill.jpg': {
    es: 'Ternera a la parrilla con verduras asadas',
    de: 'Gegrilltes Rindfleisch mit geröstetem Gemüse',
    it: 'Manzo alla griglia con verdure arrostite',
    ar: 'لحم بقري مشوي يقدم مع خضروات محمرة',
  },
  '/images/dish-seafood.jpg': {
    es: 'Pescado y gambas servidos con limón',
    de: 'Fisch und Garnelen mit Zitrone serviert',
    it: 'Pesce e gamberi serviti con limone',
    ar: 'سمك وروبيان يقدمان مع الليمون',
  },
  '/images/salad-avocado-tuna.jpg': {
    es: 'Ensalada de aguacate y atún con verduras frescas',
    de: 'Avocado-Thunfisch-Salat mit frischem Gemüse',
    it: 'Insalata di avocado e tonno con verdure fresche',
    ar: 'سلطة أفوكادو وتونة مع خضروات طازجة',
  },
  '/images/Elegant Avocado Tuna Salad.jpg': {
    es: 'Ensalada de aguacate y atún con tomates y verduras frescas',
    de: 'Avocado-Thunfisch-Salat mit Tomaten und frischem Gemüse',
    it: 'Insalata di avocado e tonno con pomodori e verdure fresche',
    ar: 'سلطة أفوكادو وتونة مع الطماطم والخضروات الطازجة',
  },
  '/images/salad-chef.jpg': {
    es: 'Ensalada del chef con verduras, huevo y atún',
    de: 'Salat des Küchenchefs mit Gemüse, Ei und Thunfisch',
    it: 'Insalata dello chef con verdure, uovo e tonno',
    ar: 'سلطة الشيف بالخضروات والبيض والتونة',
  },
  '/images/salad-moroccan.jpg': {
    es: 'Ensalada marroquí de verduras frescas y aceitunas',
    de: 'Marokkanischer Salat mit frischem Gemüse und Oliven',
    it: 'Insalata marocchina con verdure fresche e olive',
    ar: 'سلطة مغربية بالخضروات الطازجة والزيتون',
  },
  '/images/salad-nicoise.jpg': {
    es: 'Ensalada nizarda con atún, patatas, huevo y verduras',
    de: 'Nizza-Salat mit Thunfisch, Kartoffeln, Ei und Gemüse',
    it: 'Insalata nizzarda con tonno, patate, uovo e verdure',
    ar: 'سلطة نيسواز بالتونة والبطاطس والبيض والخضروات',
  },
  '/images/salad-tomato.jpg': {
    es: 'Ensalada de tomate fresco con pimientos y aceitunas',
    de: 'Frischer Tomatensalat mit Paprika und Oliven',
    it: 'Insalata di pomodori freschi con peperoni e olive',
    ar: 'سلطة طماطم طازجة بالفلفل والزيتون',
  },
  '/images/shrimp-plate.jpg': {
    es: 'Gambas con verduras, arroz y limón',
    de: 'Garnelen mit Gemüse, Reis und Zitrone',
    it: 'Gamberi con verdure, riso e limone',
    ar: 'روبيان يقدم مع الخضروات والأرز والليمون',
  },
  '/images/vegetable-tagine.jpg': {
    es: 'Tajín marroquí de verduras servido en un plato tradicional',
    de: 'Marokkanische Gemüse-Tajine in einer traditionellen Schale',
    it: 'Tajine marocchina di verdure servita in un piatto tradizionale',
    ar: 'طاجين خضار مغربي يقدم في طبق تقليدي',
  },
  '/images/seafood-paella.jpg': {
    es: 'Paella de marisco con gambas, mejillones y limón',
    de: 'Meeresfrüchte-Paella mit Garnelen, Muscheln und Zitrone',
    it: 'Paella ai frutti di mare con gamberi, cozze e limone',
    ar: 'باييّا بحرية بالروبيان وبلح البحر والليمون',
  },
  '/images/chicken-pastilla.jpg': {
    es: 'Pastela marroquí espolvoreada con azúcar glas y almendras',
    de: 'Marokkanische Pastilla mit Puderzucker und Mandeln',
    it: 'Pastilla marocchina con zucchero a velo e mandorle',
    ar: 'بسطيلة مغربية مرشوشة بالسكر الناعم ومزينة باللوز',
  },
  '/images/mixed-fried-seafood.jpg': {
    es: 'Fritura variada de marisco con calamar, gambas y pescado',
    de: 'Gemischte Meeresfrüchtefritüre mit Tintenfisch, Garnelen und Fisch',
    it: 'Frittura mista di mare con calamari, gamberi e pesce',
    ar: 'تشكيلة مقلية من الحبار والروبيان والسمك',
  },
  '/images/drink-botanical.jpg': {
    es: 'Mesa preparada con un ramo de flores blancas',
    de: 'Gedeckter Tisch mit einem Strauß weißer Blumen',
    it: 'Tavolo apparecchiato con un mazzo di fiori bianchi',
    ar: 'مائدة مجهزة مع باقة من الزهور البيضاء',
  },
  '/images/real-grill-plate.jpg': {
    es: 'Carne a la parrilla con arroz, patatas fritas y brócoli',
    de: 'Gegrilltes Fleisch mit Reis, Pommes frites und Brokkoli',
    it: 'Carne alla griglia con riso, patatine e broccoli',
    ar: 'لحم مشوي يقدم مع الأرز والبطاطس المقلية والبروكلي',
  },
  '/images/real-moroccan-table.jpg': {
    es: 'Comida servida en la mesa con pan y platos marroquíes',
    de: 'Mahlzeit mit Brot und marokkanischen Gerichten am Tisch serviert',
    it: 'Pasto servito a tavola con pane e piatti marocchini',
    ar: 'وجبة تقدم على المائدة مع الخبز وأطباق مغربية',
  },
  '/images/moroccan-couscous.jpg': {
    es: 'Cuscús marroquí con verduras y garbanzos, servido en una fuente tradicional',
    de: 'Marokkanischer Couscous mit Gemüse und Kichererbsen in einer traditionellen Schale',
    it: 'Couscous marocchino con verdure e ceci, servito in un piatto tradizionale',
    ar: 'كسكس مغربي بالخضار والحمص، يقدم في طبق تقليدي',
  },
  '/images/real-pastilla.jpg': {
    es: 'Pastela marroquí con azúcar glas, canela y almendras',
    de: 'Marokkanisches Gebäck mit Puderzucker, Zimt und Mandeln',
    it: 'Pasticceria marocchina con zucchero a velo, cannella e mandorle',
    ar: 'حلوى مغربية مرشوشة بالسكر الناعم والقرفة واللوز',
  },
  '/images/story-table.jpg': {
    es: 'Mesa preparada con un ramo de flores blancas',
    de: 'Gedeckter Tisch mit einem Strauß weißer Blumen',
    it: 'Tavolo apparecchiato con un mazzo di fiori bianchi',
    ar: 'مائدة مجهزة مع باقة من الزهور البيضاء',
  },
};

export function getMenuImageAltText(image: string, lang: Language): string {
  const text =
    MENU_IMAGE_ALT_TEXT[image]?.[lang] ??
    (lang === 'fr' || lang === 'en'
      ? undefined
      : ADDITIONAL_MENU_IMAGE_ALT_TEXT[image]?.[lang]);
  if (!text) throw new Error(`Missing menu image alternative text: ${image}/${lang}`);
  return text;
}
