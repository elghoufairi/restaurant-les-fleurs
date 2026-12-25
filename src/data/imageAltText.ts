import type { Language } from '../types/restaurant';

/** Describes the dish shown in each menu image. */
export const MENU_IMAGE_ALT_TEXT: Record<string, Partial<Record<Language, string>>> = {
  '/images/Salade de thon.png': {
    fr: 'Salade de thon servie avec des légumes frais',
    en: 'Tuna salad served with fresh vegetables',
  },
  '/images/Omelette fromage.png': {
    fr: 'Omelette au fromage servie avec des accompagnements',
    en: 'Cheese omelette served with side dishes',
  },
  '/images/Omelette espagnole.png': {
    fr: 'Omelette espagnole aux légumes',
    en: 'Spanish omelette with vegetables',
  },
  '/images/Omelette champignons.png': {
    fr: 'Omelette aux champignons',
    en: 'Mushroom omelette',
  },
  '/images/Brochettes de dinde.png': {
    fr: 'Brochettes de dinde grillées servies avec des accompagnements',
    en: 'Grilled turkey skewers served with side dishes',
  },
  '/images/Spaghetti nature.png': {
    fr: 'Spaghetti nature servis dans une assiette',
    en: 'Plain spaghetti served on a plate',
  },
  '/images/Spaghetti napolitaine.png': {
    fr: 'Spaghetti à la napolitaine avec sauce tomate',
    en: 'Neapolitan spaghetti with tomato sauce',
  },
  '/images/Spaghetti bolognaise.png': {
    fr: 'Spaghetti bolognaise avec sauce à la viande',
    en: 'Spaghetti bolognese with meat sauce',
  },
  '/images/Spaghetti fruits de mer (sauce blanche  sauce rouge).png': {
    fr: 'Spaghetti aux fruits de mer avec sauce',
    en: 'Seafood spaghetti with sauce',
  },
  '/images/Entrecôte de bœuf grillée (sauce champignon  poivre vert  provençale).png': {
    fr: 'Entrecôte de bœuf grillée servie avec des frites et des légumes',
    en: 'Grilled beef entrecôte served with fries and vegetables',
  },
  '/images/14 Poulet Rôti - 14 Roast Chicken.png': {
    fr: 'Quart de poulet rôti servi avec des frites',
    en: 'Quarter roast chicken served with fries',
  },
  '/images/Salade avocat à la dinde.png': {
    fr: 'Salade d’avocat à la dinde avec des agrumes, des olives et des légumes',
    en: 'Turkey and avocado salad with citrus, olives, and vegetables',
  },
  '/images/loup grillé.png': {
    fr: 'Loup grillé servi avec du riz, du citron et des légumes',
    en: 'Grilled sea bass served with rice, lemon, and vegetables',
  },
  '/images/dorade grillée.png': {
    fr: 'Dorade grillée servie avec du citron et des légumes',
    en: 'Grilled sea bream served with lemon and vegetables',
  },
  '/images/Brochettes d’agneau.png': {
    fr: 'Brochettes d’agneau grillées avec du riz et des légumes',
    en: 'Grilled lamb skewers with rice and vegetables',
    ar: 'أسياخ لحم الضأن المشوية مع الأرز والخضروات',
    es: 'Brochetas de cordero a la parrilla con arroz y verduras',
    de: 'Gegrillte Lammspieße mit Reis und Gemüse',
    it: 'Spiedini d’agnello alla griglia con riso e verdure',
  },
  '/images/Crevettes pil pil.png': {
    fr: 'Crevettes pil pil dans une sauce épicée avec du citron',
    en: 'Pil pil shrimp in a spiced sauce with lemon',
    ar: 'روبيان بيل بيل بصلصة متبلة مع الليمون',
    es: 'Gambas pil pil en salsa especiada con limón',
    de: 'Garnelen Pil Pil in würziger Sauce mit Zitrone',
    it: 'Gamberi pil pil in salsa speziata con limone',
  },
  '/images/Hamburger au fromage.png': {
    fr: 'Hamburger au fromage servi avec des frites et une salade',
    en: 'Cheeseburger served with fries and salad',
    ar: 'برغر بالجبن يقدم مع البطاطس المقلية والسلطة',
    es: 'Hamburguesa con queso servida con patatas fritas y ensalada',
    de: 'Cheeseburger mit Pommes und Salat',
    it: 'Hamburger al formaggio servito con patatine e insalata',
  },
  '/images/Mixte grillé.png': {
    fr: 'Assiette de grillade mixte avec du riz et des légumes',
    en: 'Mixed grill platter with rice and vegetables',
    ar: 'طبق مشاوي مشكلة مع الأرز والخضروات',
    es: 'Parrillada mixta con arroz y verduras',
    de: 'Gemischte Grillplatte mit Reis und Gemüse',
    it: 'Grigliata mista con riso e verdure',
  },
  '/images/Nougat glacé.png': {
    fr: 'Nougat glacé nappé de chocolat',
    en: 'Iced nougat drizzled with chocolate',
    ar: 'نوجا مثلجة مغطاة بصلصة الشوكولاتة',
    es: 'Turrón helado cubierto de chocolate',
    de: 'Geeistes Nougat mit Schokoladensauce',
    it: 'Nougat gelato ricoperto di cioccolato',
  },
  '/images/Soupe de poisson.png': {
    fr: 'Soupe de poisson chaude servie avec des petits accompagnements',
    en: 'Hot fish soup served with small side garnishes',
    ar: 'حساء سمك ساخن يقدم مع مقبلات صغيرة',
    es: 'Sopa de pescado caliente servida con pequeñas guarniciones',
    de: 'Heiße Fischsuppe mit kleinen Beilagen',
    it: 'Zuppa di pesce calda servita con piccoli contorni',
  },
  '/images/Soupe de légumes.png': {
    fr: 'Soupe de légumes onctueuse garnie de persil frais',
    en: 'Creamy vegetable soup topped with fresh parsley',
    ar: 'حساء خضروات كريمي مزين بالبقدونس الطازج',
    es: 'Crema de verduras con perejil fresco',
    de: 'Cremige Gemüsesuppe mit frischer Petersilie',
    it: 'Vellutata di verdure guarnita con prezzemolo fresco',
  },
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
  '/images/gallery-hot-drink-cinnamon.jpg': {
    fr: 'Boisson chaude saupoudrée de cannelle',
    en: 'Hot drink topped with cinnamon',
  },
  '/images/gallery-moroccan-tea-service.jpg': {
    fr: 'Théière et verres de thé marocain sur un plateau',
    en: 'Moroccan teapot and tea glasses on a tray',
  },
  '/images/gallery-orange-juice.jpg': {
    fr: 'Verre de jus d’orange frais',
    en: 'Glass of fresh orange juice',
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
  '/images/Salade de thon.png': {
    es: 'Ensalada de atún servida con verduras frescas',
    de: 'Thunfischsalat mit frischem Gemüse',
    it: 'Insalata di tonno servita con verdure fresche',
    ar: 'سلطة تونة مع خضروات طازجة',
  },
  '/images/Omelette fromage.png': {
    es: 'Tortilla de queso servida con guarnición',
    de: 'Käseomelett mit Beilagen',
    it: 'Frittata al formaggio servita con contorni',
    ar: 'عجة بالجبن تقدم مع أطباق جانبية',
  },
  '/images/Omelette espagnole.png': {
    es: 'Tortilla española con verduras',
    de: 'Spanisches Omelett mit Gemüse',
    it: 'Frittata spagnola con verdure',
    ar: 'عجة إسبانية بالخضروات',
  },
  '/images/Omelette champignons.png': {
    es: 'Tortilla de champiñones',
    de: 'Pilzomelett',
    it: 'Frittata ai funghi',
    ar: 'عجة بالفطر',
  },
  '/images/Brochettes de dinde.png': {
    es: 'Brochetas de pavo a la parrilla con guarnición',
    de: 'Gegrillte Putenspieße mit Beilagen',
    it: 'Spiedini di tacchino alla griglia con contorni',
    ar: 'أسياخ ديك رومي مشوية مع أطباق جانبية',
  },
  '/images/Spaghetti nature.png': {
    es: 'Espaguetis sencillos servidos en un plato',
    de: 'Einfache Spaghetti auf einem Teller',
    it: 'Spaghetti semplici serviti in un piatto',
    ar: 'سباغيتي سادة تقدم في طبق',
  },
  '/images/Spaghetti napolitaine.png': {
    es: 'Espaguetis a la napolitana con salsa de tomate',
    de: 'Neapolitanische Spaghetti mit Tomatensauce',
    it: 'Spaghetti alla napoletana con salsa di pomodoro',
    ar: 'سباغيتي نابوليتانا بصلصة الطماطم',
  },
  '/images/Spaghetti bolognaise.png': {
    es: 'Espaguetis a la boloñesa con salsa de carne',
    de: 'Spaghetti Bolognese mit Fleischsauce',
    it: 'Spaghetti alla bolognese con ragù',
    ar: 'سباغيتي بولونيز بصلصة اللحم',
  },
  '/images/Spaghetti fruits de mer (sauce blanche  sauce rouge).png': {
    es: 'Espaguetis con marisco y salsa',
    de: 'Spaghetti mit Meeresfrüchten und Sauce',
    it: 'Spaghetti ai frutti di mare con salsa',
    ar: 'سباغيتي بالمأكولات البحرية والصلصة',
  },
  '/images/Entrecôte de bœuf grillée (sauce champignon  poivre vert  provençale).png': {
    es: 'Entrecot de ternera a la parrilla con patatas fritas y verduras',
    de: 'Gegrilltes Rinder-Entrecôte mit Pommes und Gemüse',
    it: 'Entrecôte di manzo alla griglia con patatine e verdure',
    ar: 'شريحة لحم بقري مشوية تقدم مع البطاطس والخضروات',
  },
  '/images/14 Poulet Rôti - 14 Roast Chicken.png': {
    es: 'Cuarto de pollo asado servido con patatas fritas',
    de: 'Viertel Brathähnchen mit Pommes',
    it: 'Quarto di pollo arrosto servito con patatine',
    ar: 'ربع دجاجة مشوية تقدم مع البطاطس المقلية',
  },
  '/images/Salade avocat à la dinde.png': {
    es: 'Ensalada de aguacate y pavo con cítricos, aceitunas y verduras',
    de: 'Avocado-Puten-Salat mit Zitrusfrüchten, Oliven und Gemüse',
    it: 'Insalata di avocado e tacchino con agrumi, olive e verdure',
    ar: 'سلطة أفوكادو بالديك الرومي مع الحمضيات والزيتون والخضروات',
  },
  '/images/loup grillé.png': {
    es: 'Lubina a la parrilla servida con arroz, limón y verduras',
    de: 'Gegrillter Wolfsbarsch mit Reis, Zitrone und Gemüse',
    it: 'Branzino alla griglia con riso, limone e verdure',
    ar: 'قاروص مشوي يقدم مع الأرز والليمون والخضروات',
  },
  '/images/dorade grillée.png': {
    es: 'Dorada a la parrilla servida con limón y verduras',
    de: 'Gegrillte Goldbrasse mit Zitrone und Gemüse',
    it: 'Orata alla griglia con limone e verdure',
    ar: 'سمك دنيس مشوي يقدم مع الليمون والخضروات',
  },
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
  '/images/gallery-hot-drink-cinnamon.jpg': {
    es: 'Bebida caliente espolvoreada con canela',
    de: 'Heißgetränk mit Zimt bestäubt',
    it: 'Bevanda calda spolverata di cannella',
    ar: 'مشروب ساخن مرشوش بالقرفة',
  },
  '/images/gallery-moroccan-tea-service.jpg': {
    es: 'Tetera y vasos de té marroquí en una bandeja',
    de: 'Marokkanische Teekanne und Teegläser auf einem Tablett',
    it: 'Teiera e bicchieri di tè marocchino su un vassoio',
    ar: 'إبريق وكؤوس شاي مغربي على صينية',
  },
  '/images/gallery-orange-juice.jpg': {
    es: 'Vaso de zumo de naranja fresco',
    de: 'Glas mit frischem Orangensaft',
    it: 'Bicchiere di succo d’arancia fresco',
    ar: 'كأس عصير برتقال طازج',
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
