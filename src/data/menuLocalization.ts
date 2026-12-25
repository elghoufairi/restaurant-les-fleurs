import type { Language, MenuCategory, MenuItem } from '../types/restaurant';

type AdditionalLanguage = 'ar' | 'es' | 'de' | 'it';
type LocaleTuple = readonly [es: string, de: string, it: string, ar: string];

const localeIndex: Record<AdditionalLanguage, number> = { es: 0, de: 1, it: 2, ar: 3 };

const categoryText: Record<string, { label: LocaleTuple; subtitle: LocaleTuple }> = {
  entrees: {
    label: ['ENTRANTES Y SOPAS', 'VORSPEISEN & SUPPEN', 'ANTIPASTI E ZUPPE', 'مقبلات وشوربات'],
    subtitle: [
      'Ensaladas, entrantes calientes y sopas',
      'Kalte und warme Vorspeisen sowie Suppen',
      'Insalate, antipasti caldi e zuppe',
      'سلطات ومقبلات ساخنة وشوربات',
    ],
  },
  poissons: {
    label: ['PESCADOS Y MARISCOS', 'FISCH & MEERESFRÜCHTE', 'PESCE E FRUTTI DI MARE', 'أسماك ومأكولات بحرية'],
    subtitle: [
      'Frituras del mar y paella de marisco',
      'Frittierte Meeresgerichte und Meeresfrüchte-Paella',
      'Fritture di mare e paella ai frutti di mare',
      'مقليات بحرية وباييّا بالمأكولات البحرية',
    ],
  },
  grillades: {
    label: ['CARNES Y AVES', 'FLEISCH & GEFLÜGEL', 'CARNI E POLLAME', 'لحوم ودواجن'],
    subtitle: [
      'Carnes rojas, parrilla y especialidades de ave',
      'Rotes Fleisch, Grillgerichte und Geflügelspezialitäten',
      'Carni rosse, grigliate e specialità di pollame',
      'لحوم حمراء ومشاوي وأطباق الدواجن',
    ],
  },
  marocain: {
    label: ['TAJINES, CUSCÚS Y PASTELAS', 'TAJINES, COUSCOUS & PASTILLAS', 'TAJINE, COUSCOUS E PASTILLA', 'طواجن وكسكس وبسطيلة'],
    subtitle: [
      'Clásicos de la cocina marroquí',
      'Klassiker der marokkanischen Küche',
      'I grandi classici della cucina marocchina',
      'من كلاسيكيات المطبخ المغربي',
    ],
  },
  bistro: {
    label: ['HAMBURGUESAS, SÁNDWICHES Y PASTA', 'BURGER, SANDWICHES & PASTA', 'HAMBURGER, PANINI E PASTA', 'برغر وسندويشات ومعكرونة'],
    subtitle: [
      'Hamburguesas, sándwiches y espaguetis',
      'Burger, Sandwiches und Spaghetti',
      'Hamburger, panini e spaghetti',
      'برغر وسندويشات وسباغيتي',
    ],
  },
  omelettes: {
    label: ['TORTILLAS', 'OMELETTS', 'OMELETTE', 'عجّات'],
    subtitle: [
      'Tortillas sencillas, con hierbas, queso o rellenas',
      'Natur-, Kräuter-, Käse- und gefüllte Omeletts',
      'Omelette semplici, alle erbe, al formaggio o farcite',
      'عجّات سادة أو بالأعشاب أو الجبن أو محشوة',
    ],
  },
  desserts: {
    label: ['POSTRES Y CREPES', 'DESSERTS & CRÊPES', 'DESSERT E CRÊPES', 'حلويات وكريب'],
    subtitle: [
      'Postres, fruta fresca y crepes',
      'Desserts, frisches Obst und Crêpes',
      'Dessert, frutta fresca e crêpes',
      'حلويات وفواكه طازجة وكريب',
    ],
  },
  boissons: {
    label: ['BEBIDAS', 'GETRÄNKE', 'BEVANDE', 'مشروبات'],
    subtitle: [
      'Café, té marroquí, bebidas calientes y zumos',
      'Kaffee, marokkanischer Tee, Heißgetränke und frische Säfte',
      'Caffè, tè marocchino, bevande calde e succhi freschi',
      'قهوة وشاي مغربي ومشروبات ساخنة وعصائر طازجة',
    ],
  },
};

const groupText: Record<string, LocaleTuple> = {
  'Entrées froides': ['Entrantes fríos', 'Kalte Vorspeisen', 'Antipasti freddi', 'مقبلات باردة'],
  'Entrées chaudes': ['Entrantes calientes', 'Warme Vorspeisen', 'Antipasti caldi', 'مقبلات ساخنة'],
  Soupes: ['Sopas', 'Suppen', 'Zuppe', 'شوربات'],
  'Tagines marocains': ['Tajines marroquíes', 'Marokkanische Tajines', 'Tajine marocchini', 'طواجن مغربية'],
  Couscous: ['Cuscús', 'Couscous', 'Couscous', 'كسكس'],
  Pastilla: ['Pastela', 'Pastilla', 'Pastilla', 'بسطيلة'],
  'Viandes rouges': ['Carnes rojas', 'Rotes Fleisch', 'Carni rosse', 'لحوم حمراء'],
  Burgers: ['Hamburguesas', 'Burger', 'Hamburger', 'برغر'],
  Poissons: ['Pescados', 'Fisch', 'Pesce', 'أسماك'],
  Omelettes: ['Tortillas', 'Omeletts', 'Omelette', 'عجّات'],
  Sandwichs: ['Sándwiches', 'Sandwiches', 'Panini', 'سندويشات'],
  Volaille: ['Aves', 'Geflügel', 'Pollame', 'دواجن'],
  Pâtes: ['Pasta', 'Pasta', 'Pasta', 'معكرونة'],
  Desserts: ['Postres', 'Desserts', 'Dessert', 'حلويات'],
  Crêpes: ['Crepes', 'Crêpes', 'Crêpes', 'كريب'],
  'Boissons chaudes': ['Bebidas calientes', 'Heißgetränke', 'Bevande calde', 'مشروبات ساخنة'],
  Jus: ['Zumos', 'Säfte', 'Succhi', 'عصائر'],
  Sodas: ['Refrescos', 'Softdrinks', 'Bibite gassate', 'مشروبات غازية'],
  Eaux: ['Aguas', 'Wasser', 'Acque', 'مياه'],
};

const menuNames: Record<string, LocaleTuple> = {
  'loup-grille': ['Lubina a la parrilla', 'Gegrillter Wolfsbarsch', 'Branzino alla griglia', 'قاروص مشوي'],
  dorade: ['Dorada', 'Goldbrasse', 'Orata', 'سمك الدنيس'],
  'salade-marocaine': ['Ensalada marroquí', 'Marokkanischer Salat', 'Insalata marocchina', 'سلطة مغربية'],
  'salade-tomate': ['Ensalada de tomate', 'Tomatensalat', 'Insalata di pomodori', 'سلطة طماطم'],
  'salade-thon': ['Ensalada de atún', 'Thunfischsalat', 'Insalata di tonno', 'سلطة تونة'],
  'salade-nicoise': ['Ensalada nizarda', 'Nizza-Salat', 'Insalata nizzarda', 'سلطة نيسواز'],
  'salade-mexicaine': ['Ensalada mexicana', 'Mexikanischer Salat', 'Insalata messicana', 'سلطة مكسيكية'],
  'salade-russe': ['Ensalada rusa', 'Russischer Salat', 'Insalata russa', 'سلطة روسية'],
  'salade-italienne': ['Ensalada italiana', 'Italienischer Salat', 'Insalata italiana', 'سلطة إيطالية'],
  'salade-avocat-dinde': ['Ensalada de aguacate y pavo', 'Avocado-Puten-Salat', 'Insalata di avocado e tacchino', 'سلطة أفوكادو وديك رومي'],
  'salade-avocat-thon': ['Ensalada de aguacate y atún', 'Avocado-Thunfisch-Salat', 'Insalata di avocado e tonno', 'سلطة أفوكادو وتونة'],
  'salade-chef': ['Ensalada del chef', 'Salat des Küchenchefs', 'Insalata dello chef', 'سلطة الشيف'],
  'crevettes-pil-pil': ['Gambas pil pil', 'Garnelen Pil Pil', 'Gamberi pil pil', 'روبيان بيل بيل'],
  'crevettes-provencal': ['Gambas a la provenzal', 'Garnelen provenzalisch', 'Gamberi alla provenzale', 'روبيان على الطريقة البروفنسالية'],
  'gratin-fruits-de-mer': ['Gratin de mariscos', 'Meeresfrüchtegratin', 'Gratin di frutti di mare', 'غراتان المأكولات البحرية'],
  'soupe-harira': ['Sopa marroquí (harira)', 'Marokkanische Suppe (Harira)', 'Zuppa marocchina (harira)', 'حريرة مغربية'],
  'soupe-poisson': ['Sopa de pescado', 'Fischsuppe', 'Zuppa di pesce', 'شوربة السمك'],
  'soupe-legumes': ['Sopa de verduras', 'Gemüsesuppe', 'Zuppa di verdure', 'شوربة الخضار'],
  'tagine-agneau': ['Tajín de cordero (verduras / ciruelas / aceitunas)', 'Lamm-Tajine (Gemüse / Pflaumen / Oliven)', 'Tajine d’agnello (verdure / prugne / olive)', 'طاجين لحم الضأن (خضار / برقوق / زيتون)'],
  'tagine-veau': ['Tajín de ternera (verduras / ciruelas / aceitunas)', 'Kalbs-Tajine (Gemüse / Pflaumen / Oliven)', 'Tajine di vitello (verdure / prugne / olive)', 'طاجين لحم العجل (خضار / برقوق / زيتون)'],
  'tagine-poulet': ['Tajín de pollo (verduras / ciruelas / limón)', 'Hähnchen-Tajine (Gemüse / Pflaumen / Zitrone)', 'Tajine di pollo (verdure / prugne / limone)', 'طاجين الدجاج (خضار / برقوق / ليمون)'],
  'tagine-poisson': ['Tajín de pescado', 'Fisch-Tajine', 'Tajine di pesce', 'طاجين السمك'],
  'tagine-kefta': ['Tajín de kefta', 'Kefta-Tajine', 'Tajine di kefta', 'طاجين الكفتة'],
  'tagine-legumes': ['Tajín de verduras', 'Gemüse-Tajine', 'Tajine di verdure', 'طاجين الخضار'],
  'couscous-legumes': ['Cuscús con verduras', 'Couscous mit Gemüse', 'Couscous alle verdure', 'كسكس بالخضار'],
  'couscous-agneau': ['Cuscús de cordero', 'Couscous mit Lamm', 'Couscous d’agnello', 'كسكس بلحم الضأن'],
  'couscous-veau': ['Cuscús de ternera', 'Couscous mit Kalb', 'Couscous di vitello', 'كسكس بلحم العجل'],
  'couscous-poulet': ['Cuscús de pollo', 'Couscous mit Hähnchen', 'Couscous di pollo', 'كسكس بالدجاج'],
  'couscous-poisson': ['Cuscús de pescado', 'Couscous mit Fisch', 'Couscous di pesce', 'كسكس بالسمك'],
  'couscous-royal': ['Cuscús real', 'Royaler Couscous', 'Couscous reale', 'كسكس ملكي'],
  'pastilla-poulet': ['Pastela de pollo', 'Hähnchen-Pastilla', 'Pastilla di pollo', 'بسطيلة بالدجاج'],
  'pastilla-fruits-de-mer': ['Pastela de marisco', 'Meeresfrüchte-Pastilla', 'Pastilla ai frutti di mare', 'بسطيلة بالمأكولات البحرية'],
  'entrecote-boeuf': ['Entrecot de ternera a la parrilla (champiñones / pimienta verde / provenzal)', 'Gegrilltes Rindersteak (Pilz / grüner Pfeffer / provenzalisch)', 'Entrecôte di manzo alla griglia (funghi / pepe verde / provenzale)', 'شريحة لحم بقري مشوية (فطر / فلفل أخضر / بروفنسالية)'],
  'escalope-veau-panee': ['Escalope de ternera empanado', 'Paniertes Kalbsschnitzel', 'Cotoletta di vitello impanata', 'إسكالوب لحم عجل مقرمش'],
  'escalope-veau-champignons': ['Escalope de ternera con champiñones', 'Kalbsschnitzel mit Pilzen', 'Cotoletta di vitello ai funghi', 'إسكالوب لحم عجل بالفطر'],
  'emince-veau-champignons': ['Tiras de ternera con champiñones', 'Kalbfleischstreifen mit Pilzen', 'Straccetti di vitello ai funghi', 'شرائح لحم عجل بالفطر'],
  'cote-agneau': ['Chuletas de cordero (champiñones / pimienta verde / provenzal)', 'Lammkoteletts (Pilz / grüner Pfeffer / provenzalisch)', 'Costolette d’agnello (funghi / pepe verde / provenzale)', 'ضلوع لحم الضأن (فطر / فلفل أخضر / بروفنسالية)'],
  'brochettes-agneau': ['Brochetas de cordero', 'Lammspieße', 'Spiedini d’agnello', 'أسياخ لحم الضأن'],
  'brochettes-viande-hachee': ['Brochetas de carne picada', 'Hackfleischspieße', 'Spiedini di carne macinata', 'أسياخ لحم مفروم'],
  'mixte-grille': ['Parrillada mixta', 'Gemischter Grillteller', 'Grigliata mista', 'مشاوي مشكلة'],
  'hamburger-fromage': ['Hamburguesa con queso', 'Cheeseburger', 'Hamburger al formaggio', 'برغر بالجبن'],
  'hamburger-cheval': ['Hamburguesa con huevo', 'Burger mit Spiegelei', 'Hamburger con uovo', 'برغر بالبيض'],
  'calamar-frit': ['Calamar frito', 'Frittierter Tintenfisch', 'Calamaro fritto', 'حبار مقلي'],
  'filet-merlan': ['Filete de merlán a la parrilla o a la meunière', 'Gegrilltes oder Müllerin-Art Wittlingsfilet', 'Filetto di merlano alla griglia o alla mugnaia', 'فيليه سمك موسى مشوي أو على طريقة المونيير'],
  'filet-saint-pierre': ['Filete de pez de San Pedro a la parrilla o a la meunière', 'Gegrilltes oder Müllerin-Art Petersfischfilet', 'Filetto di San Pietro alla griglia o alla mugnaia', 'فيليه سمك القديس بطرس مشوي أو على طريقة المونيير'],
  'filet-saint-pierre-normande': ['Filete de pez de San Pedro con salsa normanda', 'Petersfischfilet mit Normandie-Sauce', 'Filetto di San Pietro alla normanna', 'فيليه سمك القديس بطرس بصلصة نورماندي'],
  'friture-mixte-poissons': ['Fritura variada de pescado', 'Gemischte Fischfritüre', 'Frittura mista di pesce', 'تشكيلة أسماك مقلية'],
  'paella-fruits-de-mer': ['Paella de marisco', 'Meeresfrüchte-Paella', 'Paella ai frutti di mare', 'باييّا بالمأكولات البحرية'],
  'autre-poisson-sa': ['Otro pescado (S.A.)', 'Anderer Fisch (S.A.)', 'Altro pesce (S.A.)', 'سمك آخر (S.A.)'],
  'omelette-nature': ['Tortilla francesa', 'Omelett natur', 'Omelette semplice', 'عجّة سادة'],
  'omelette-fines-herbes': ['Tortilla a las finas hierbas', 'Kräuteromelett', 'Omelette alle erbe aromatiche', 'عجّة بالأعشاب'],
  'omelette-fromage': ['Tortilla de queso', 'Käseomelett', 'Omelette al formaggio', 'عجّة بالجبن'],
  'omelette-espagnole': ['Tortilla española', 'Spanisches Omelett', 'Frittata spagnola', 'عجّة إسبانية'],
  'omelette-champignons': ['Tortilla de champiñones', 'Pilzomelett', 'Omelette ai funghi', 'عجّة بالفطر'],
  'omelette-crevettes': ['Tortilla de gambas', 'Garnelenomelett', 'Omelette ai gamberi', 'عجّة بالروبيان'],
  'sandwich-poulet': ['Sándwich de pollo', 'Hähnchensandwich', 'Panino al pollo', 'سندويش دجاج'],
  'sandwich-dinde': ['Sándwich de pavo', 'Putensandwich', 'Panino al tacchino', 'سندويش ديك رومي'],
  'sandwich-merguez': ['Sándwich de salchicha merguez', 'Merguez-Sandwich', 'Panino con merguez', 'سندويش مرقاز'],
  'sandwich-thon': ['Sándwich de atún', 'Thunfischsandwich', 'Panino al tonno', 'سندويش تونة'],
  'sandwich-fromage': ['Sándwich de queso', 'Käsesandwich', 'Panino al formaggio', 'سندويش جبن'],
  'sandwich-viande-hachee': ['Sándwich de carne picada', 'Hackfleischsandwich', 'Panino con carne macinata', 'سندويش لحم مفروم'],
  'poulet-roti': ['¼ de pollo asado', '¼ Brathähnchen', '¼ di pollo arrosto', 'ربع دجاجة مشوية'],
  'poulet-moutarde': ['¼ de pollo a la mostaza', '¼ Hähnchen mit Senf', '¼ di pollo alla senape', 'ربع دجاجة بالخردل'],
  'poulet-creme-champignons': ['Pollo con crema de champiñones', 'Hähnchen in Pilzrahmsauce', 'Pollo alla crema di funghi', 'دجاج بكريمة الفطر'],
  'croquettes-poulet': ['Croquetas de pollo', 'Hähnchenkroketten', 'Crocchette di pollo', 'كروكيت الدجاج'],
  'brochettes-dinde': ['Brochetas de pavo', 'Putenspieße', 'Spiedini di tacchino', 'أسياخ ديك رومي'],
  'escalope-dinde-panee': ['Escalope de pavo empanado', 'Paniertes Putenschnitzel', 'Cotoletta di tacchino impanata', 'إسكالوب ديك رومي مقرمش'],
  'escalope-dinde-champignons': ['Escalope de pavo con champiñones', 'Putenschnitzel mit Pilzen', 'Cotoletta di tacchino ai funghi', 'إسكالوب ديك رومي بالفطر'],
  'emince-dinde-champignons': ['Tiras de pavo con champiñones', 'Putenstreifen mit Pilzen', 'Straccetti di tacchino ai funghi', 'شرائح ديك رومي بالفطر'],
  'julienne-dinde-provencale': ['Juliana de pavo a la provenzal', 'Putenjulienne provenzalisch', 'Julienne di tacchino alla provenzale', 'شرائح ديك رومي على الطريقة البروفنسالية'],
  'nuggets-dinde': ['Nuggets de pavo', 'Putennuggets', 'Nuggets di tacchino', 'ناجتس الديك الرومي'],
  'spaghetti-nature': ['Espaguetis sencillos', 'Spaghetti natur', 'Spaghetti semplici', 'سباغيتي سادة'],
  'spaghetti-napolitaine': ['Espaguetis a la napolitana', 'Spaghetti nach neapolitanischer Art', 'Spaghetti alla napoletana', 'سباغيتي نابوليتانا'],
  'spaghetti-bolognaise': ['Espaguetis a la boloñesa', 'Spaghetti Bolognese', 'Spaghetti alla bolognese', 'سباغيتي بولونيز'],
  'spaghetti-poulet': ['Espaguetis con pollo (salsa blanca / salsa roja)', 'Spaghetti mit Hähnchen (weiße / rote Sauce)', 'Spaghetti al pollo (salsa bianca / rossa)', 'سباغيتي بالدجاج (صلصة بيضاء / حمراء)'],
  'spaghetti-fruits-de-mer': ['Espaguetis con marisco (salsa blanca / salsa roja)', 'Spaghetti mit Meeresfrüchten (weiße / rote Sauce)', 'Spaghetti ai frutti di mare (salsa bianca / rossa)', 'سباغيتي بالمأكولات البحرية (صلصة بيضاء / حمراء)'],
  'creme-caramel': ['Crema de caramelo', 'Crème caramel', 'Crème caramel', 'كريم كراميل'],
  'salade-fruits': ['Ensalada de frutas', 'Obstsalat', 'Macedonia di frutta', 'سلطة فواكه'],
  'orange-cannelle': ['Naranja con canela', 'Orange mit Zimt', 'Arancia alla cannella', 'برتقال بالقرفة'],
  'nougat-glace': ['Nougat helado', 'Eisnougat', 'Nougat gelato', 'نوجا مثلجة'],
  'fruits-saison': ['Fruta de temporada', 'Saisonales Obst', 'Frutta di stagione', 'فواكه موسمية'],
  'crepes-sucre': ['Crepes con azúcar', 'Crêpes mit Zucker', 'Crêpes allo zucchero', 'كريب بالسكر'],
  'crepes-miel': ['Crepes con miel', 'Crêpes mit Honig', 'Crêpes al miele', 'كريب بالعسل'],
  'crepes-confiture': ['Crepes con mermelada', 'Crêpes mit Konfitüre', 'Crêpes alla marmellata', 'كريب بالمربى'],
  'crepes-chocolat': ['Crepes con chocolate', 'Crêpes mit Schokolade', 'Crêpes al cioccolato', 'كريب بالشوكولاتة'],
  'crepes-chocolat-bananes': ['Crepes con chocolate y plátano', 'Crêpes mit Schokolade und Banane', 'Crêpes con cioccolato e banana', 'كريب بالشوكولاتة والموز'],
  'cafe-noir': ['Café solo', 'Schwarzer Kaffee', 'Caffè nero', 'قهوة سوداء'],
  'cafe-allonge': ['Café largo', 'Verlängerter Kaffee', 'Caffè lungo', 'قهوة طويلة'],
  'cafe-creme': ['Café con crema', 'Kaffee mit Sahne', 'Caffè con panna', 'قهوة بالكريمة'],
  'cafe-casse': ['Café cassé', 'Café cassé', 'Caffè cassé', 'قهوة كاسيه'],
  'lait-chaud': ['Leche caliente', 'Heiße Milch', 'Latte caldo', 'حليب ساخن'],
  'the-marocain': ['Té marroquí', 'Marokkanischer Tee', 'Tè marocchino', 'شاي مغربي'],
  verveine: ['Infusión de verbena', 'Eisenkrauttee', 'Tisana alla verbena', 'شاي اللويزة'],
  'chocolat-chaud': ['Chocolate caliente', 'Heiße Schokolade', 'Cioccolata calda', 'شوكولاتة ساخنة'],
  cappuccino: ['Cappuccino', 'Cappuccino', 'Cappuccino', 'كابتشينو'],
  'cafe-capsule': ['Café de cápsula', 'Kapselkaffee', 'Caffè in capsula', 'قهوة كبسولة'],
  'cafe-double': ['Café doble', 'Doppelter Kaffee', 'Caffè doppio', 'قهوة مزدوجة'],
  'jus-orange': ['Zumo de naranja', 'Orangensaft', 'Succo d’arancia', 'عصير برتقال'],
  'jus-pomme': ['Zumo de manzana', 'Apfelsaft', 'Succo di mela', 'عصير تفاح'],
  'jus-banane': ['Batido de plátano', 'Bananensaft', 'Frullato alla banana', 'عصير موز'],
  'jus-carotte': ['Zumo de zanahoria', 'Karottensaft', 'Succo di carota', 'عصير جزر'],
  'jus-papaye': ['Zumo de papaya', 'Papayasaft', 'Succo di papaya', 'عصير بابايا'],
  'jus-ananas': ['Zumo de piña', 'Ananassaft', 'Succo d’ananas', 'عصير أناناس'],
  'jus-citron': ['Zumo de limón', 'Zitronensaft', 'Succo di limone', 'عصير ليمون'],
  'jus-mangue': ['Zumo de mango', 'Mangosaft', 'Succo di mango', 'عصير مانجو'],
  'jus-avocat': ['Zumo de aguacate', 'Avocadosaft', 'Succo di avocado', 'عصير أفوكادو'],
  'jus-fruits': ['Zumo de frutas variadas', 'Gemischter Fruchtsaft', 'Succo di frutta mista', 'عصير فواكه مشكلة'],
  'coca-cola': ['Coca-Cola', 'Coca-Cola', 'Coca-Cola', 'كوكاكولا'],
  sprite: ['Sprite', 'Sprite', 'Sprite', 'سبرايت'],
  poms: ['Pom’s', 'Pom’s', 'Pom’s', 'بومس'],
  hawai: ['Hawai', 'Hawai', 'Hawai', 'هاواي'],
  'schweppes-citron': ['Schweppes de limón', 'Schweppes Zitrone', 'Schweppes al limone', 'شويبس بالليمون'],
  'schweppes-tonic': ['Schweppes tónica', 'Schweppes Tonic', 'Schweppes tonica', 'شويبس تونيك'],
  'coca-zero': ['Coca-Cola Zero', 'Coca-Cola Zero', 'Coca-Cola Zero', 'كوكاكولا زيرو'],
  'eau-minerale-05l': ['½ L de agua mineral', '½ l Mineralwasser', '½ L di acqua minerale', 'نصف لتر ماء معدني'],
  'eau-minerale-15l': ['1,5 L de agua mineral', '1,5 l Mineralwasser', '1,5 L di acqua minerale', '١٫٥ لتر ماء معدني'],
  'eau-oulmes-05l': ['½ L de agua con gas Oulmes', '½ l Oulmes-Mineralwasser mit Kohlensäure', '½ L di acqua frizzante Oulmes', 'نصف لتر ماء أولماس فوار'],
  'eau-oulmes-1l': ['1 L de agua con gas Oulmes', '1 l Oulmes-Mineralwasser mit Kohlensäure', '1 L di acqua frizzante Oulmes', 'لتر ماء أولماس فوار'],
};

function additionalValue(tuple: LocaleTuple, lang: AdditionalLanguage): string {
  return tuple[localeIndex[lang]];
}

export function getMenuCategoryText(
  category: MenuCategory,
  lang: Language
): { label: string; subtitle: string } {
  if (lang === 'fr') return { label: category.labelFr, subtitle: category.subtitleFr };
  if (lang === 'en') return { label: category.labelEn, subtitle: category.subtitleEn };

  const translated = categoryText[category.id];
  if (!translated) throw new Error(`Missing menu category translation: ${category.id}/${lang}`);
  return {
    label: additionalValue(translated.label, lang),
    subtitle: additionalValue(translated.subtitle, lang),
  };
}

export function getMenuItemText(
  item: MenuItem,
  lang: Language
): { name: string; group: string; description: string; badge?: string } {
  if (lang === 'fr') {
    return {
      name: item.nameFr,
      group: item.groupFr,
      description: item.descriptionFr,
      badge: item.badgeFr,
    };
  }
  if (lang === 'en') {
    return {
      name: item.nameEn,
      group: item.groupEn,
      description: item.descriptionEn,
      badge: item.badgeEn,
    };
  }

  const name = menuNames[item.id];
  const group = groupText[item.groupFr];
  if (!name) throw new Error(`Missing menu item translation: ${item.id}/${lang}`);
  if (!group) throw new Error(`Missing menu group translation: ${item.groupFr}/${lang}`);
  return {
    name: additionalValue(name, lang),
    group: additionalValue(group, lang),
    description: '',
    badge: undefined,
  };
}

export function getLocalizedMenuSearchText(item: MenuItem, lang: Language): string[] {
  const current = getMenuItemText(item, lang);
  return [item.nameFr, item.nameEn, item.groupFr, item.groupEn, current.name, current.group];
}

export function assertMenuTranslations(items: readonly MenuItem[]): void {
  for (const item of items) {
    if (!menuNames[item.id]) throw new Error(`Missing menu item translation: ${item.id}`);
    if (!groupText[item.groupFr]) throw new Error(`Missing menu group translation: ${item.groupFr}`);
  }
}
