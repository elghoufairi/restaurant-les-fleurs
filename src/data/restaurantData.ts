import type {
  GalleryItem,
  MenuCategory,
  MenuItem,
  RestaurantConfig,
  SpecialityItem,
} from '../types/restaurant';

/**
 * Central configuration for Restaurant Les Fleurs.
 * Replace placeholder values below with verified restaurant details when ready.
 */
export const RESTAURANT_CONFIG: RestaurantConfig = {
  name: 'Restaurant Les Fleurs',
  cityFr: 'Casablanca, Maroc',
  cityEn: 'Casablanca, Morocco',
  addressFr: 'Avenue des FAR, Casablanca 20000, Maroc',
  addressEn: 'Avenue des FAR, Casablanca 20000, Morocco',
  phoneDisplay: null,
  whatsappNumber: null,
  emailPlaceholder: '[contact@restaurantlesfleurs.ma — À confirmer]',
  hoursFr: 'Tous les jours · 07:00 – 00:30',
  hoursEn: 'Daily · 07:00 – 00:30',
  googleMapsEmbedUrl:
    'https://maps.google.com/maps?q=33.5964999,-7.6144843&hl=fr&z=18&output=embed',
  googleReviewsUrl:
    'https://www.google.com/maps/search/?api=1&query=Restaurant%20Les%20Fleurs%20Casablanca',
  // Public Google review snapshot; the rating and count can change over time.
  googleRating: 4.0,
  googleReviewCount: 2400,
  directionsUrl:
    'https://www.google.com/maps/dir/?api=1&destination=33.5964999,-7.6144843',
  instagramUrl: '#contact',
  facebookUrl: '#contact',
};

export const MENU_CATEGORIES: MenuCategory[] = [
  {
    id: 'entrees',
    labelFr: 'ENTRÉES',
    labelEn: 'STARTERS',
    subtitleFr: 'Crevettes, soupes traditionnelles, omelettes & bouchées chaudes',
    subtitleEn: 'Shrimp starters, traditional soups, omelettes & warm bites',
  },
  {
    id: 'poissons',
    labelFr: 'POISSONS & FRUITS DE MER',
    labelEn: 'FISH & SEAFOOD',
    subtitleFr: 'Fritures de la mer & paella aux fruits de mer',
    subtitleEn: 'Crispy seafood plates & seafood paella',
  },
  {
    id: 'grillades',
    labelFr: 'GRILLADES',
    labelEn: 'GRILLS',
    subtitleFr: 'Boeuf, veau, côtes d’agneau, volaille & brochettes',
    subtitleEn: 'Beef steak, veal, lamb ribs, roast chicken & skewers',
  },
  {
    id: 'marocain',
    labelFr: 'TAJINES, COUSCOUS & PASTILLAS',
    labelEn: 'TAGINES, COUSCOUS & PASTILLAS',
    subtitleFr: 'Grands classiques de la cuisine marocaine',
    subtitleEn: 'Timeless Moroccan culinary heritage',
  },
  {
    id: 'bistro',
    labelFr: 'SANDWICHS, BURGERS & PÂTES',
    labelEn: 'SANDWICHES, BURGERS & PASTA',
    subtitleFr: 'Sandwichs maison, burgers & spaghettis',
    subtitleEn: 'House sandwiches, burgers & spaghetti selections',
  },
  {
    id: 'desserts',
    labelFr: 'DESSERTS',
    labelEn: 'DESSERTS',
    subtitleFr: 'Douceurs classiques, fruits frais & crêpes',
    subtitleEn: 'Classic sweets, fresh fruits & pancakes',
  },
  {
    id: 'petit_dejeuner',
    labelFr: 'PETITS DÉJEUNERS',
    labelEn: 'BREAKFASTS',
    subtitleFr: 'Formules complètes, Beldi, Maison & Fassi',
    subtitleEn: 'Complete, Moroccan Beldi, Home & Fassi breakfasts',
  },
  {
    id: 'boissons',
    labelFr: 'BOISSONS',
    labelEn: 'DRINKS',
    subtitleFr: 'Cafés, thés, boissons chaudes & jus de fruits frais',
    subtitleEn: 'Coffees, Moroccan tea, hot drinks & fresh fruit juices',
  },
];

function createDish(
  id: string,
  category: MenuCategory['id'],
  nameFr: string,
  nameEn: string,
  image: string,
  descriptionFr: string,
  descriptionEn: string,
  badgeFr?: string,
  badgeEn?: string
): MenuItem {
  return {
    id,
    category,
    nameFr,
    nameEn,
    priceMad: '— MAD',
    descriptionFr,
    descriptionEn,
    image,
    badgeFr,
    badgeEn,
    isPlaceholder: false,
  };
}

/**
 * Complete official menu of Restaurant Les Fleurs.
 * Prices remain '— MAD' placeholders until official MAD pricing is provided.
 */
export const MENU_ITEMS: MenuItem[] = [
  // ========================
  // 1. ENTRÉES
  // ========================
  createDish(
    'entree-crevettes-pil-pil',
    'entrees',
    'Crevettes Pil Pil',
    'Shrimp Pil Pil',
    '/images/dish-seafood.jpg',
    'Crevettes sautées à l’ail et huile d’olive parfumée.',
    'Sautéed shrimp in garlic and spiced olive oil.',
    'Entrée Chaude',
    'Warm Starter'
  ),
  createDish(
    'entree-crevettes-provencal',
    'entrees',
    'Crevettes Provençal',
    'Shrimp Provencal',
    '/images/dish-seafood.jpg',
    'Crevettes cuisinées aux herbes et sauce provençale.',
    'Shrimp prepared with aromatic herbs and Provencal sauce.',
    'Entrée Chaude',
    'Warm Starter'
  ),
  createDish(
    'entree-gratin-fruits-mer',
    'entrees',
    'Gratin Aux Fruits De Mer',
    'Seafood Gratin',
    '/images/dish-seafood.jpg',
    'Gratin doré aux fruits de mer et sauce crémeuse.',
    'Golden baked seafood gratin in creamy sauce.',
    'Signature',
    'Signature'
  ),
  createDish(
    'entree-harira',
    'entrees',
    'Harira Marocaine',
    'Moroccan Soup',
    '/images/dish-entree.jpg',
    'Soupe traditionnelle marocaine mijotée aux herbes et épices.',
    'Traditional Moroccan soup simmered with herbs and spices.',
    'Tradition',
    'Traditional'
  ),
  createDish(
    'entree-soupe-poisson',
    'entrees',
    'Soupe De Poisson',
    'Fish Soup',
    '/images/dish-seafood.jpg',
    'Soupe de poisson savoureuse aux arômes marins.',
    'Rich coastal fish soup with delicate aromatics.'
  ),
  createDish(
    'entree-soupe-legumes',
    'entrees',
    'Soupe De Légumes',
    'Vegetable Soup',
    '/images/dish-entree.jpg',
    'Velouté léger de légumes frais de saison.',
    'Smooth seasonal vegetable soup.'
  ),
  createDish(
    'entree-croquettes-poulet',
    'entrees',
    'Croquettes De Poulet',
    'Chicken Croquette',
    '/images/dish-entree.jpg',
    'Croquettes croustillantes au poulet tendre.',
    'Crispy golden chicken croquettes.'
  ),
  createDish(
    'entree-nuggets-dinde',
    'entrees',
    'Nuggets De Dinde',
    'Turkey Nuggets',
    '/images/dish-entree.jpg',
    'Bouchées dorées de filet de dinde croustillantes.',
    'Crispy golden turkey breast nuggets.'
  ),
  createDish(
    'entree-omelette-nature',
    'entrees',
    'Omelette Nature',
    'Nature Omelette',
    '/images/dish-entree.jpg',
    'Omelette moelleuse préparée à la minute.',
    'Fluffy plain omelette cooked to order.',
    'Omelette',
    'Omelette'
  ),
  createDish(
    'entree-omelette-fines-herbes',
    'entrees',
    'Omelette Fines Herbes',
    'Herb Omelette',
    '/images/dish-entree.jpg',
    'Omelette parfumée aux fines herbes fraîches.',
    'Omelette delicately seasoned with fresh herbs.',
    'Omelette',
    'Omelette'
  ),
  createDish(
    'entree-omelette-fromage',
    'entrees',
    'Omelette Fromage',
    'Cheese Omelette',
    '/images/dish-entree.jpg',
    'Omelette généreuse garnie de fromage fondant.',
    'Omelette filled with melted cheese.',
    'Omelette',
    'Omelette'
  ),
  createDish(
    'entree-omelette-espagnole',
    'entrees',
    'Omelette Espagnole',
    'Spanish Omelette',
    '/images/dish-entree.jpg',
    'Omelette façon espagnole dorée et savoureuse.',
    'Classic golden Spanish-style omelette.',
    'Omelette',
    'Omelette'
  ),
  createDish(
    'entree-omelette-champignons',
    'entrees',
    'Omelette Champignons',
    'Mushroom Omelette',
    '/images/dish-entree.jpg',
    'Omelette garnie de champignons sautés.',
    'Omelette filled with sautéed mushrooms.',
    'Omelette',
    'Omelette'
  ),
  createDish(
    'entree-omelette-crevette',
    'entrees',
    'Omelette Crevette',
    'Shrimp Omelette',
    '/images/dish-seafood.jpg',
    'Omelette délicate garnie de crevettes.',
    'Delicate omelette filled with shrimp.',
    'Omelette',
    'Omelette'
  ),

  // ========================
  // 2. POISSONS & FRUITS DE MER
  // ========================
  createDish(
    'poisson-calamar-frit',
    'poissons',
    'Calamar Frit',
    'Fried Squid',
    '/images/dish-seafood.jpg',
    'Anneaux de calamar frits dorés et croustillants.',
    'Golden crispy fried squid rings.',
    'Mer',
    'Seafood'
  ),
  createDish(
    'poisson-friture-mixte',
    'poissons',
    'Friture Mixte De Poissons',
    'Mixed Fried Of Fish',
    '/images/dish-seafood.jpg',
    'Assortiment croustillant de poissons et fruits de mer frits.',
    'Crispy assortment of mixed fried fish and seafood.',
    'À Partager',
    'Platter'
  ),
  createDish(
    'poisson-paella',
    'poissons',
    'Paella Aux Fruits De Mer',
    'Seafood Paella',
    '/images/dish-seafood.jpg',
    'Riz safrané généreusement garni de fruits de mer.',
    'Saffron rice generously prepared with fresh seafood.',
    'Signature',
    'Signature'
  ),

  // ========================
  // 3. GRILLADES
  // ========================
  createDish(
    'grill-entrecote-boeuf',
    'grillades',
    'Entrecôte De Boeuf',
    'Beaf Steak',
    '/images/dish-grill.jpg',
    'Grillé · Sauce champignons · Sauce Poivre vert · Sauce provençale.',
    "Grilled · Mushroom's sauce · Pepper sauce · Provencal sauce.",
    'Choix de Sauce',
    'Sauce Choice'
  ),
  createDish(
    'grill-escalope-veau-pannee',
    'grillades',
    'Escalope De Veau Pannée',
    'Breaded Veal Cutlet',
    '/images/dish-grill.jpg',
    'Escalope de veau dorée à la panure croustillante.',
    'Golden crispy breaded veal cutlet.'
  ),
  createDish(
    'grill-escalope-veau-champignons',
    'grillades',
    'Escalope De Veau Aux Champignons',
    'Veal Cutlet With Mushrooms',
    '/images/dish-grill.jpg',
    'Escalope de veau servie avec sauce onctueuse aux champignons.',
    'Tender veal cutlet topped with mushroom sauce.'
  ),
  createDish(
    'grill-emince-veau-champignons',
    'grillades',
    'Emincé De Veau Aux Champignons',
    'Minced Veal With Mushrooms',
    '/images/dish-grill.jpg',
    'Émincé de veau sauté et nappé aux champignons.',
    'Sautéed sliced veal cooked with mushrooms.'
  ),
  createDish(
    'grill-cote-agneau',
    'grillades',
    "Côte D'agneau",
    'Ribs Of Lamp',
    '/images/dish-grill.jpg',
    'Grillé · Sauce champignons · Sauce Poivre vert · Sauce provençale.',
    "Grilled · Mushroom's sauce · Pepper sauce · Provencal sauce.",
    'Choix de Sauce',
    'Sauce Choice'
  ),
  createDish(
    'grill-poulet-roti',
    'grillades',
    '1/4 Poulet Rôti',
    '1/4 Roast Chicken',
    '/images/dish-grill.jpg',
    'Quart de poulet rôti doré aux épices douces.',
    'Quarter golden roast chicken seasoned to perfection.'
  ),
  createDish(
    'grill-poulet-moutarde',
    'grillades',
    '1/4 Poulet À La Moutarde',
    '1/4 Mustard Chicken',
    '/images/dish-grill.jpg',
    'Quart de poulet rôti relevé à la moutarde.',
    'Quarter roast chicken glazed with mustard.'
  ),
  createDish(
    'grill-poulet-creme-champignons',
    'grillades',
    'Poulet À La Crème Champignons',
    'Mushroom Cream Chicken',
    '/images/dish-grill.jpg',
    'Poulet tendre cuisiné à la crème fraîche et champignons.',
    'Tender chicken simmered in mushroom cream sauce.'
  ),
  createDish(
    'grill-brochette-dinde',
    'grillades',
    'Brochette De Dinde',
    'Turkey Skewer',
    '/images/dish-grill.jpg',
    'Brochette de dinde marinée et grillée à la flamme.',
    'Marinated flame-grilled turkey skewer.'
  ),
  createDish(
    'grill-escalope-dinde-pannee',
    'grillades',
    'Escalope De Dinde Pannée',
    'Breaded Turkey Cutlet',
    '/images/dish-grill.jpg',
    'Escalope de dinde panée et dorée à souhait.',
    'Crispy golden breaded turkey cutlet.'
  ),
  createDish(
    'grill-escalope-dinde-champignons',
    'grillades',
    'Escalope De Dinde Aux Champignons',
    'Turkey Cutlet With Mushrooms',
    '/images/dish-grill.jpg',
    'Escalope de dinde accompagnée de sauce aux champignons.',
    'Turkey cutlet served with mushroom sauce.'
  ),
  createDish(
    'grill-emince-dinde-champignons',
    'grillades',
    'Emincé De Dinde Aux Champignons',
    'Minced Turkey With Mushrooms',
    '/images/dish-grill.jpg',
    'Émincé de dinde sauté aux champignons.',
    'Sautéed sliced turkey with mushrooms.'
  ),
  createDish(
    'grill-julienne-dinde-provencales',
    'grillades',
    'Julienne De Dinde Aux Provençales',
    'Provencal Turkey Julienne',
    '/images/dish-grill.jpg',
    'Julienne de dinde mijotée aux saveurs provençales.',
    'Turkey julienne prepared with Provencal herbs and tomatoes.'
  ),

  // ========================
  // 4. TAJINES, COUSCOUS & PASTILLAS
  // ========================
  createDish(
    'marocain-tagine-agneau',
    'marocain',
    "Tagine D'agneau",
    'Lamp Tagin',
    '/images/dish-grill.jpg',
    'Aux légumes · Aux prunes · Aux olives.',
    'With Vegetables · With Plums · With Olives.',
    'Tagine',
    'Tagine'
  ),
  createDish(
    'marocain-tagine-veau',
    'marocain',
    'Tagine De Veau',
    'Veal Tagin',
    '/images/dish-grill.jpg',
    'Aux légumes · Aux prunes · Aux olives.',
    'With Vegetables · With Plums · With Olives.',
    'Tagine',
    'Tagine'
  ),
  createDish(
    'marocain-tagine-poulet',
    'marocain',
    'Tagine De Poulet',
    'Chicken Tagin',
    '/images/dish-grill.jpg',
    'Aux légumes · Aux prunes · Au citron.',
    'With Vegetables · With Plums · With Lemon.',
    'Tagine',
    'Tagine'
  ),
  createDish(
    'marocain-tagine-poisson',
    'marocain',
    'Tagine De Poisson',
    'Fish Tagin',
    '/images/dish-seafood.jpg',
    'Tagine traditionnel de poisson mijoté à la chermoula.',
    'Traditional fish tagine simmered with Moroccan herbs.',
    'Tagine',
    'Tagine'
  ),
  createDish(
    'marocain-tagine-kefta',
    'marocain',
    'Tagine Kefta',
    'Kefta Tagin',
    '/images/dish-grill.jpg',
    'Boulettes de viande hachée épicées en sauce tomate.',
    'Spiced minced beef meatballs in rich tomato sauce.',
    'Tagine',
    'Tagine'
  ),
  createDish(
    'marocain-tagine-legumes',
    'marocain',
    'Tagine De Légumes',
    'Vegetable Tagine',
    '/images/dish-entree.jpg',
    'Assortiment de légumes de saison mijotés aux épices douces.',
    'Seasonal vegetables slow-cooked with fragrant Moroccan spices.',
    'Tagine',
    'Tagine'
  ),
  createDish(
    'marocain-couscous-legumes',
    'marocain',
    'Couscous Aux Légumes',
    'Vegetables Couscous',
    '/images/dish-entree.jpg',
    'Semoule fine roulée et sept légumes fondants.',
    'Steamed fine semolina served with seasonal vegetables.',
    'Couscous',
    'Couscous'
  ),
  createDish(
    'marocain-couscous-agneau',
    'marocain',
    "Couscous D'agneau",
    'Lamp Couscous',
    '/images/dish-grill.jpg',
    'Couscous traditionnel garni d’agneau tendre et légumes.',
    'Traditional couscous served with tender lamb and vegetables.',
    'Couscous',
    'Couscous'
  ),
  createDish(
    'marocain-couscous-veau',
    'marocain',
    'Couscous De Veau',
    'Veal Couscous',
    '/images/dish-grill.jpg',
    'Couscous parfumé servi avec viande de veau fondante.',
    'Fragrant couscous served with tender veal.',
    'Couscous',
    'Couscous'
  ),
  createDish(
    'marocain-couscous-poulet',
    'marocain',
    'Couscous Poulet',
    'Chicken Couscous',
    '/images/dish-grill.jpg',
    'Couscous traditionnel au poulet et légumes confits.',
    'Traditional couscous with chicken and caramelized garnish.',
    'Couscous',
    'Couscous'
  ),
  createDish(
    'marocain-couscous-poisson',
    'marocain',
    'Couscous De Poisson',
    'Fish Couscou',
    '/images/dish-seafood.jpg',
    'Couscous délicat accompagné de poisson parfumé.',
    'Coastal couscous served with seasoned fish.',
    'Couscous',
    'Couscous'
  ),
  createDish(
    'marocain-couscous-royal',
    'marocain',
    'Couscou Royal',
    'Royal Couscous',
    '/images/dish-grill.jpg',
    'Couscous généreux aux viandes variées et légumes du marché.',
    'Grand royal couscous with assorted meats and market vegetables.',
    'Royal',
    'Royal'
  ),
  createDish(
    'marocain-pastilla-poulet',
    'marocain',
    'Pastilla Au Poulet',
    'Chicken Pastilla',
    '/images/dish-entree.jpg',
    'Feuilleté croustillant au poulet, amandes et cannelle.',
    'Crispy phyllo pastry filled with spiced chicken and almonds.',
    'Pastilla',
    'Pastilla'
  ),
  createDish(
    'marocain-pastilla-fruits-mer',
    'marocain',
    'Pastilla Aux Fruits De Mer',
    'Seafood Pastilla',
    '/images/dish-seafood.jpg',
    'Feuilleté doré garni de poissons, crevettes et calamars.',
    'Golden pastry filled with seasoned seafood and vermicelli.',
    'Pastilla',
    'Pastilla'
  ),

  // ========================
  // 5. SANDWICHS, BURGERS & PÂTES
  // ========================
  createDish(
    'bistro-sandwich-poulet',
    'bistro',
    'Sandwich Poulet',
    'Chicken Sandwich',
    '/images/dish-grill.jpg',
    'Sandwich garni au poulet grillé et crudités fraîches.',
    'Freshly prepared grilled chicken sandwich.'
  ),
  createDish(
    'bistro-sandwich-dinde',
    'bistro',
    'Sandwich Dinde',
    'Turkey Sandwich',
    '/images/dish-grill.jpg',
    'Sandwich savoureux aux filets de dinde tendres.',
    'Savory sandwich with tender turkey fillet.'
  ),
  createDish(
    'bistro-sandwich-merguez',
    'bistro',
    'Sandwich Merguez',
    'Merguez Sandwich',
    '/images/dish-grill.jpg',
    'Sandwich chaud aux merguez grillées.',
    'Warm sandwich with grilled merguez sausages.'
  ),
  createDish(
    'bistro-sandwich-fromage',
    'bistro',
    'Sandwich Fromage',
    'Cheese Sandwich',
    '/images/dish-entree.jpg',
    'Sandwich fondant au fromage sélectionné.',
    'Classic sandwich with melted cheese.'
  ),
  createDish(
    'bistro-sandwich-viande-hachee',
    'bistro',
    'Sandwich Viande Hachée',
    'Minced Meat Sandwich',
    '/images/dish-grill.jpg',
    'Sandwich généreux à la viande hachée grillée.',
    'Hearty grilled minced beef sandwich.'
  ),
  createDish(
    'bistro-hamburger-fromage',
    'bistro',
    'Hamburger Au Fromage',
    'Cheese Burger',
    '/images/dish-grill.jpg',
    'Burger maison garni de steak juteux et fromage fondant.',
    'House burger with seared beef patty and melted cheese.',
    'Burger',
    'Burger'
  ),
  createDish(
    'bistro-hamburger-cheval',
    'bistro',
    'Hamburger À Cheval',
    'Egg Burger',
    '/images/dish-grill.jpg',
    'Burger maison surmonté d’un œuf au plat.',
    'House beef burger topped with a fried egg.',
    'Burger',
    'Burger'
  ),
  createDish(
    'bistro-spaghetti-nature',
    'bistro',
    'Spaghetti Nature',
    'Nature Spaghetti',
    '/images/dish-entree.jpg',
    'Spaghettis al dente au beurre et herbes fines.',
    'Al dente spaghetti served plain with light butter.',
    'Pâtes',
    'Pasta'
  ),
  createDish(
    'bistro-spaghetti-napolitaine',
    'bistro',
    'Spaghetti Napolitaine',
    'Neapolitan Spaghetti',
    '/images/dish-entree.jpg',
    'Spaghettis nappés d’une sauce tomate basilic.',
    'Spaghetti tossed in classic tomato basil sauce.',
    'Pâtes',
    'Pasta'
  ),
  createDish(
    'bistro-spaghetti-bolognaise',
    'bistro',
    'Spaghetti Bolognaise',
    'Bolognese Spaghetti',
    '/images/dish-grill.jpg',
    'Spaghettis à la sauce bolognaise mijotée à la viande.',
    'Spaghetti with slow-simmered minced beef Bolognese sauce.',
    'Pâtes',
    'Pasta'
  ),
  createDish(
    'bistro-spaghetti-poulet',
    'bistro',
    'Spaghetti Poulet',
    'Chicken Spaghetti',
    '/images/dish-grill.jpg',
    'Spaghettis sautés aux morceaux de poulet tendre.',
    'Spaghetti prepared with tender sautéed chicken.',
    'Pâtes',
    'Pasta'
  ),
  createDish(
    'bistro-spaghetti-fruits-mer',
    'bistro',
    'Spaghetti Fruits De Mer',
    'Seafood Spaghetti',
    '/images/dish-seafood.jpg',
    'Spaghettis généreusement garnis de fruits de mer.',
    'Spaghetti tossed with fresh Mediterranean seafood.',
    'Pâtes',
    'Pasta'
  ),

  // ========================
  // 6. DESSERTS
  // ========================
  createDish(
    'dessert-creme-caramel',
    'desserts',
    'Crème Caramel',
    'Cream Caramel',
    '/images/dish-dessert.jpg',
    'Crème onctueuse maison nappée de caramel ambré.',
    'Silky house custard glazed with amber caramel.'
  ),
  createDish(
    'dessert-salade-fruits',
    'desserts',
    'Salade De Fruits',
    'Fruit Salad',
    '/images/dish-dessert.jpg',
    'Sélection fraîche de fruits de saison découpés minute.',
    'Refreshing medley of freshly cut seasonal fruits.'
  ),
  createDish(
    'dessert-orange-cannelle',
    'desserts',
    'Orange À La Cannelle',
    'Orange With Cinnamon',
    '/images/dish-dessert.jpg',
    'Tranches d’oranges douces parfumées à la cannelle.',
    'Sweet Moroccan oranges delicately dusted with cinnamon.',
    'Tradition',
    'Moroccan Classic'
  ),
  createDish(
    'dessert-nougat-glace',
    'desserts',
    'Nougat Glacé',
    'Iced Nougat',
    '/images/dish-dessert.jpg',
    'Parfait glacé au miel, éclats d’amandes et fruits confits.',
    'Chilled honey nougat parfait with toasted almonds.'
  ),
  createDish(
    'dessert-crepes-miel',
    'desserts',
    'Crêpes Au Miel',
    'Pancakes With Honer',
    '/images/dish-dessert.jpg',
    'Crêpes fines dorées arrosées de miel naturel.',
    'Warm golden crepes drizzled with natural honey.',
    'Crêpes',
    'Crepes'
  ),
  createDish(
    'dessert-crepes-confiture',
    'desserts',
    'Crêpes A La Confiture',
    'Pancakes With Jam',
    '/images/dish-dessert.jpg',
    'Crêpes moelleuses garnies de confiture.',
    'Soft golden crepes served with fruit jam.',
    'Crêpes',
    'Crepes'
  ),
  createDish(
    'dessert-crepes-chocolat',
    'desserts',
    'Crêpes Au Chocolat',
    'Pancakes With Chocolate',
    '/images/dish-dessert.jpg',
    'Crêpes chaudes nappées de chocolat fondant.',
    'Warm crepes generously topped with melted chocolate.',
    'Crêpes',
    'Crepes'
  ),
  createDish(
    'dessert-crepes-chocolat-banane',
    'desserts',
    'Crêpes Au Chocolat & Banane',
    'Pancakes With Chocolate & Banana',
    '/images/dish-dessert.jpg',
    'Crêpes gourmandes au chocolat fondant et rondelles de banane.',
    'Indulgent crepes with melted chocolate and fresh banana.',
    'Crêpes',
    'Crepes'
  ),

  // ========================
  // 7. PETITS DÉJEUNERS
  // ========================
  createDish(
    'pdj-complet',
    'petit_dejeuner',
    'Petit Déjeuner Complet',
    'Complete Breakfast',
    '/images/story-table.jpg',
    "Boisson chaude, Viennoiserie, Jus d'orange, Eau minérale, Pain grillé, Huile d'olive, fromage, Confiture, Olives.",
    'Hot drink, Pastrie, Orange juice, Mineral water, Grilled bread, Olive oil, Cheese, Jam, Olives.',
    'Formule Matin',
    'Breakfast Set'
  ),
  createDish(
    'pdj-beldi',
    'petit_dejeuner',
    'Petit Déjeuner Beldi',
    'Moroccan Beldi Breakfast',
    '/images/story-table.jpg',
    "Boisson chaude, Msemen, Harcha, Batboute, Jus d'orange, Eau minérale, Amlou, Huile d'olive, Miel, Jben, Olives.",
    'Hot drink, Msemen, Harcha, Batboute, Orange juice, Mineral water, Amlou, Olive oil, Honey, Natural cheese, Olives.',
    'Beldi',
    'Moroccan'
  ),
  createDish(
    'pdj-maison',
    'petit_dejeuner',
    'Petit Déjeuner Maison',
    'Home Breakfast',
    '/images/story-table.jpg',
    "Boisson chaude, Jus d'orange, Eau minérale, Omelette fromage ou Oeufs au plat, Pain maison.",
    'Hot drink, Orange juice, Mineral water, Cheese omelette or fried eggs - Home bread.',
    'Maison',
    'House Special'
  ),
  createDish(
    'pdj-fassi',
    'petit_dejeuner',
    'Petit Déjeuner Fassi',
    'Fassi Breakfast',
    '/images/story-table.jpg',
    "Boisson chaude, Jus d'orange, Eau minérale, Omelette Khliaa, Pain maison.",
    'Hot drink, Orange juice, Mineral water, Dried meat omelette, Home bread.',
    'Fassi',
    'Fassi'
  ),

  // ========================
  // 8. BOISSONS
  // ========================
  createDish(
    'boisson-cafe-noir',
    'boissons',
    'Café Noir',
    'Black Coffee',
    '/images/drink-botanical.jpg',
    'Expresso corsé préparé à la demande.',
    'Rich freshly brewed black espresso.',
    'Chaud',
    'Hot'
  ),
  createDish(
    'boisson-cafe-allonge',
    'boissons',
    'Café Allongé',
    'Long Coffee',
    '/images/drink-botanical.jpg',
    'Café allongé doux et aromatique.',
    'Smooth aromatic long coffee.',
    'Chaud',
    'Hot'
  ),
  createDish(
    'boisson-cafe-creme',
    'boissons',
    'Café Crème',
    'Creamed Coffee',
    '/images/drink-botanical.jpg',
    'Expresso accompagné de lait chaud velouté.',
    'Espresso blended with velvety steamed milk.',
    'Chaud',
    'Hot'
  ),
  createDish(
    'boisson-cafe-casse',
    'boissons',
    'Café Cassé',
    'Café Cassé',
    '/images/drink-botanical.jpg',
    'Expresso adouci d’une pointe de lait.',
    'Espresso lightly tempered with warm milk.',
    'Chaud',
    'Hot'
  ),
  createDish(
    'boisson-cappuccino',
    'boissons',
    'Cappuccino',
    'Cappuccino',
    '/images/drink-botanical.jpg',
    'Expresso italien surmonté d’une mousse de lait onctueuse.',
    'Classic espresso topped with creamy steamed milk foam.',
    'Chaud',
    'Hot'
  ),
  createDish(
    'boisson-the-marocain',
    'boissons',
    'Thé Marocain',
    'Moroccan Tea',
    '/images/drink-botanical.jpg',
    'Thé vert à la menthe fraîche préparé selon la tradition.',
    'Traditional Moroccan mint green tea.',
    'Tradition',
    'Traditional'
  ),
  createDish(
    'boisson-verveine',
    'boissons',
    'Verveine',
    'Verbena',
    '/images/drink-botanical.jpg',
    'Infusion apaisante de feuilles de verveine.',
    'Soothing aromatic verbena herbal infusion.',
    'Infusion',
    'Herbal'
  ),
  createDish(
    'boisson-chocolat-chaud',
    'boissons',
    'Chocolat Chaud',
    'Hot Chocolate',
    '/images/drink-botanical.jpg',
    'Chocolat chaud onctueux au cacao riche.',
    'Velvety hot chocolate.',
    'Chaud',
    'Hot'
  ),
  createDish(
    'boisson-lait-chaud',
    'boissons',
    'Lait Chaud',
    'Hot Milk',
    '/images/drink-botanical.jpg',
    'Grand verre de lait chaud.',
    'Warm glass of steamed milk.',
    'Chaud',
    'Hot'
  ),
  createDish(
    'boisson-lait-froid',
    'boissons',
    'Lait Froid',
    'Cold Milk',
    '/images/drink-botanical.jpg',
    'Grand verre de lait frais.',
    'Chilled glass of fresh milk.',
    'Frais',
    'Cold'
  ),
  createDish(
    'boisson-cafe-capsule',
    'boissons',
    'Café Capsule',
    'Capsule Coffee',
    '/images/drink-botanical.jpg',
    'Café capsule sélectionné d’origine fine.',
    'Single-serve selected capsule espresso.',
    'Chaud',
    'Hot'
  ),
  createDish(
    'boisson-cafe-double',
    'boissons',
    'Café Double',
    'Double Coffee',
    '/images/drink-botanical.jpg',
    'Double dose d’expresso intense.',
    'Double shot intense espresso.',
    'Chaud',
    'Hot'
  ),
  createDish(
    'boisson-jus-orange',
    'boissons',
    'Orange',
    'Orange',
    '/images/drink-botanical.jpg',
    "Jus d'oranges fraîches pressées à la minute.",
    'Freshly squeezed orange juice.',
    'Jus Frais',
    'Fresh Juice'
  ),
  createDish(
    'boisson-jus-pomme',
    'boissons',
    'Pomme',
    'Apple',
    '/images/drink-botanical.jpg',
    'Jus de pomme frais et désaltérant.',
    'Crisp fresh apple juice.',
    'Jus Frais',
    'Fresh Juice'
  ),
  createDish(
    'boisson-jus-banane',
    'boissons',
    'Banane',
    'Banana',
    '/images/drink-botanical.jpg',
    'Jus velouté à la banane fraîche.',
    'Smooth fresh banana blend.',
    'Jus Frais',
    'Fresh Juice'
  ),
  createDish(
    'boisson-jus-carotte',
    'boissons',
    'Carotte',
    'Carrot',
    '/images/drink-botanical.jpg',
    'Jus frais de carottes pressées.',
    'Fresh pressed carrot juice.',
    'Jus Frais',
    'Fresh Juice'
  ),
  createDish(
    'boisson-jus-papaye',
    'boissons',
    'Papaye',
    'Papaye',
    '/images/drink-botanical.jpg',
    'Jus exotique onctueux à la papaye.',
    'Exotic smooth papaya juice.',
    'Jus Frais',
    'Fresh Juice'
  ),
  createDish(
    'boisson-jus-citron',
    'boissons',
    'Citron',
    'Lemon',
    '/images/drink-botanical.jpg',
    'Citronnade fraîche pressée.',
    'Refreshing fresh lemon juice.',
    'Jus Frais',
    'Fresh Juice'
  ),
  createDish(
    'boisson-jus-mangue',
    'boissons',
    'Mangue',
    'Mango',
    '/images/drink-botanical.jpg',
    'Nectar velouté de mangue mûre.',
    'Velvety fresh mango juice.',
    'Jus Frais',
    'Fresh Juice'
  ),
  createDish(
    'boisson-jus-avocat',
    'boissons',
    'Avocat',
    'Avocado',
    '/images/drink-botanical.jpg',
    'Jus d’avocat onctueux préparé minute.',
    'Creamy fresh avocado smoothie.',
    'Jus Frais',
    'Fresh Juice'
  ),
  createDish(
    'boisson-panache-fruits',
    'boissons',
    'Panaché De Fruits',
    'Mixed Fruits',
    '/images/drink-botanical.jpg',
    'Cocktail vitaminé de fruits frais mixés.',
    'Fresh mixed seasonal fruit cocktail.',
    'Jus Frais',
    'Fresh Juice'
  ),
];

export const SPECIALITIES: SpecialityItem[] = [
  {
    id: 'spec-sea',
    titleFr: 'Paella Aux Fruits De Mer',
    titleEn: 'Seafood Paella',
    subtitleFr: 'Poissons & Fruits de Mer',
    subtitleEn: 'Fish & Seafood',
    descriptionFr:
      'Une création marine généreuse préparée avec soin, emblème des tables côtières du Restaurant Les Fleurs.',
    descriptionEn:
      'A generous coastal signature prepared with fresh seafood, celebrating the ocean spirit of Restaurant Les Fleurs.',
    priceMad: '— MAD',
    image: '/images/dish-seafood.jpg',
    tagFr: 'Signature I',
    tagEn: 'Signature I',
  },
  {
    id: 'spec-grill',
    titleFr: 'Entrecôte De Boeuf',
    titleEn: 'Beaf Steak',
    subtitleFr: 'Grillades & Sauces Maison',
    subtitleEn: 'Grills & House Sauces',
    descriptionFr:
      "Grillée selon votre préférence et accompagnée au choix d'une sauce aux champignons, sauce au poivre vert ou sauce provençale.",
    descriptionEn:
      "Grilled to your liking and served with your choice of mushroom's sauce, green pepper sauce, or Provencal sauce.",
    priceMad: '— MAD',
    image: '/images/dish-grill.jpg',
    tagFr: 'Signature II',
    tagEn: 'Signature II',
  },
  {
    id: 'spec-pastilla',
    titleFr: 'Pastilla Aux Fruits De Mer',
    titleEn: 'Seafood Pastilla',
    subtitleFr: 'Savoir-Faire Marocain',
    subtitleEn: 'Moroccan Heritage',
    descriptionFr:
      'Feuilleté doré et croustillant garni de fruits de mer délicatement relevés, entre tradition casablancaise et finesse gastronomique.',
    descriptionEn:
      'Golden crisp phyllo pastry filled with delicately spiced seafood, uniting Casablanca heritage with fine dining finesse.',
    priceMad: '— MAD',
    image: '/images/dish-entree.jpg',
    tagFr: 'Signature III',
    tagEn: 'Signature III',
  },
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'gal-1',
    category: 'atmosphere',
    titleFr: 'Façade Illuminée — Restaurant Les Fleurs',
    titleEn: 'Illuminated Facade — Restaurant Les Fleurs',
    captionFr: 'L’adresse emblématique de l’Avenue des FAR à la tombée du jour',
    captionEn: 'Our iconic Avenue des FAR frontage illuminated at dusk',
    image: '/images/real-exterior-night.jpg',
    span: 'wide',
  },
  {
    id: 'gal-2',
    category: 'interior',
    titleFr: 'La Grande Salle',
    titleEn: 'The Main Dining Hall',
    captionFr: 'Banquettes confortables, nappage blanc et coupoles lumineuses',
    captionEn: 'Plush booths, crisp white linen, and sculptural ceiling lighting',
    image: '/images/real-interior.jpg',
    span: 'normal',
  },
  {
    id: 'gal-3',
    category: 'seafood',
    titleFr: 'Poissons & Fruits de Mer',
    titleEn: 'Fish & Seafood',
    captionFr: 'Paella aux fruits de mer, fritures côtières et saveurs de l’Atlantique',
    captionEn: 'Seafood paella, crispy coastal platters, and Atlantic freshness',
    image: '/images/dish-seafood.jpg',
    span: 'normal',
  },
  {
    id: 'gal-4',
    category: 'interior',
    titleFr: 'Service & Savoir-Faire',
    titleEn: 'Hospitality & Service',
    captionFr: 'Accueil attentionné au cœur de la salle مطعم الزهور',
    captionEn: 'Attentive table service in the heart of Restaurant Les Fleurs',
    image: '/images/real-service.jpg',
    span: 'normal',
  },
  {
    id: 'gal-5',
    category: 'grill',
    titleFr: 'Grillades & Pièces de Choix',
    titleEn: 'Flame & Grills',
    captionFr: 'Entrecôte de boeuf, côtes d’agneau et sauces maison',
    captionEn: 'Grilled beef steak, lamb ribs, and classic house sauces',
    image: '/images/dish-grill.jpg',
    span: 'normal',
  },
  {
    id: 'gal-6',
    category: 'atmosphere',
    titleFr: 'La Terrasse sur l’Avenue des FAR',
    titleEn: 'Avenue des FAR Terrace',
    captionFr: 'Gastronomie marocaine et européenne en plein cœur de Casablanca',
    captionEn: 'Moroccan and European gastronomy in the heart of Casablanca',
    image: '/images/real-terrace.jpg',
    span: 'normal',
  },
  {
    id: 'gal-7',
    category: 'food',
    titleFr: 'Entrées & Art de la Table',
    titleEn: 'Starters & Culinary Artistry',
    captionFr: 'Assiettes dressées avec soin pour déjeuners et dîners',
    captionEn: 'Thoughtfully plated dishes for midday and evening dining',
    image: '/images/dish-entree.jpg',
    span: 'normal',
  },
  {
    id: 'gal-8',
    category: 'food',
    titleFr: 'Douceurs & Pâtisserie',
    titleEn: 'Desserts & Sweet Finales',
    captionFr: 'Crème caramel, nougat glacé, crêpes et salades de fruits frais',
    captionEn: 'Cream caramel, iced nougat, crepes, and fresh fruit medleys',
    image: '/images/dish-dessert.jpg',
    span: 'wide',
  },
];
