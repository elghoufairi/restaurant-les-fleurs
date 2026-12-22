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
  '/images/gratin-fruits-de-mer.png': {
    fr: 'Gratin de fruits de mer doré et gratiné',
    en: 'Golden baked seafood gratin',
  },
  '/images/soupe-harira.png': {
    fr: 'Soupe marocaine harira servie chaude',
    en: 'Moroccan harira soup served hot',
  },
  '/images/tagine-kefta.png': {
    fr: 'Tagine de kefta garni de tomates et d’œufs',
    en: 'Kefta tagine topped with tomatoes and eggs',
  },
  '/images/tagine-poisson.png': {
    fr: 'Tagine de poisson garni de légumes',
    en: 'Fish tagine topped with vegetables',
  },
  '/images/tagine-legumes.png': {
    fr: 'Tagine marocain de légumes frais',
    en: 'Moroccan tagine with fresh vegetables',
  },
  '/images/tagine-veau.png': {
    fr: 'Tagine de veau aux légumes, pruneaux et olives',
    en: 'Veal tagine with vegetables, prunes, and olives',
  },
  '/images/tagine-poulet.png': {
    fr: 'Tagine de poulet aux légumes',
    en: 'Chicken tagine with vegetables',
  },
  '/images/pastilla-fruits-de-mer.png': {
    fr: 'Pastilla croustillante aux fruits de mer',
    en: 'Crisp seafood pastilla',
  },
  '/images/brochettes-agneau.png': {
    fr: 'Brochettes d’agneau grillées avec des légumes et du riz',
    en: 'Grilled lamb skewers with vegetables and rice',
  },
  '/images/nougat-glace.png': {
    fr: 'Nougat glacé nappé de chocolat',
    en: 'Iced nougat drizzled with chocolate',
  },
  '/images/crepes-chocolat-bananes.png': {
    fr: 'Crêpe au chocolat et à la banane',
    en: 'Chocolate and banana crêpe',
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
  '/images/salade-russe.jpg': {
    fr: 'Assiette de salade russe garnie de légumes et d’œuf',
    en: 'Russian salad topped with vegetables and egg',
  },
  '/images/salade-mexicaine.jpg': {
    fr: 'Salade mexicaine garnie de légumes, de maïs et d’œuf',
    en: 'Mexican salad topped with vegetables, corn, and egg',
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
  '/images/gratin-fruits-de-mer.png': {
    es: 'Gratín dorado de mariscos',
    de: 'Goldbraun überbackenes Meeresfrüchtegratin',
    it: 'Gratin di frutti di mare dorato al forno',
    ar: 'غراتان المأكولات البحرية المحمر',
  },
  '/images/soupe-harira.png': {
    es: 'Sopa marroquí harira servida caliente',
    de: 'Heiße marokkanische Harira-Suppe',
    it: 'Zuppa marocchina harira servita calda',
    ar: 'حريرة مغربية ساخنة',
  },
  '/images/tagine-kefta.png': {
    es: 'Tajín de kefta con tomate y huevo',
    de: 'Kefta-Tajine mit Tomaten und Ei',
    it: 'Tajine di kefta con pomodori e uova',
    ar: 'طاجين كفتة بالطماطم والبيض',
  },
  '/images/tagine-poisson.png': {
    es: 'Tajín de pescado con verduras',
    de: 'Fisch-Tajine mit Gemüse',
    it: 'Tajine di pesce con verdure',
    ar: 'طاجين السمك بالخضار',
  },
  '/images/tagine-legumes.png': {
    es: 'Tajín marroquí de verduras frescas',
    de: 'Marokkanische Tajine mit frischem Gemüse',
    it: 'Tajine marocchina con verdure fresche',
    ar: 'طاجين مغربي بالخضروات الطازجة',
  },
  '/images/tagine-veau.png': {
    es: 'Tajín de ternera con verduras, ciruelas y aceitunas',
    de: 'Kalbs-Tajine mit Gemüse, Pflaumen und Oliven',
    it: 'Tajine di vitello con verdure, prugne e olive',
    ar: 'طاجين لحم العجل بالخضار والبرقوق والزيتون',
  },
  '/images/tagine-poulet.png': {
    es: 'Tajín de pollo con verduras',
    de: 'Hähnchen-Tajine mit Gemüse',
    it: 'Tajine di pollo con verdure',
    ar: 'طاجين الدجاج بالخضار',
  },
  '/images/pastilla-fruits-de-mer.png': {
    es: 'Pastela crujiente de mariscos',
    de: 'Knusprige Pastilla mit Meeresfrüchten',
    it: 'Pastilla croccante ai frutti di mare',
    ar: 'بسطيلة مقرمشة بالمأكولات البحرية',
  },
  '/images/brochettes-agneau.png': {
    es: 'Brochetas de cordero a la parrilla con verduras y arroz',
    de: 'Gegrillte Lammspieße mit Gemüse und Reis',
    it: 'Spiedini d’agnello alla griglia con verdure e riso',
    ar: 'أسياخ لحم الضأن المشوية مع الخضار والأرز',
  },
  '/images/nougat-glace.png': {
    es: 'Nougat helado cubierto de chocolate',
    de: 'Geeister Nougat mit Schokolade',
    it: 'Nougat gelato ricoperto di cioccolato',
    ar: 'نوجا مثلجة مغطاة بالشوكولاتة',
  },
  '/images/crepes-chocolat-bananes.png': {
    es: 'Crepe de chocolate y plátano',
    de: 'Crêpe mit Schokolade und Banane',
    it: 'Crêpe al cioccolato e banana',
    ar: 'كريب بالشوكولاتة والموز',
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
  '/images/salade-russe.jpg': {
    es: 'Ensalada rusa con verduras y huevo',
    de: 'Russischer Salat mit Gemüse und Ei',
    it: 'Insalata russa con verdure e uovo',
    ar: 'سلطة روسية بالخضار والبيض',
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
  '/images/salade-mexicaine.jpg': {
    es: 'Ensalada mexicana con verduras, maíz y huevo',
    de: 'Mexikanischer Salat mit Gemüse, Mais und Ei',
    it: 'Insalata messicana con verdure, mais e uovo',
    ar: 'سلطة مكسيكية بالخضار والذرة والبيض',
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
