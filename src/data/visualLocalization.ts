import type { GalleryItem, Language, RestaurantConfig, SpecialityItem } from '../types/restaurant';

type AdditionalLanguage = 'ar' | 'es' | 'de' | 'it';

interface SpecialityText {
  title: string;
  subtitle: string;
  description: string;
  tag: string;
}

interface GalleryText {
  title: string;
  caption: string;
}

const specialityText: Record<string, Record<AdditionalLanguage, SpecialityText>> = {
  'spec-sea': {
    es: {
      title: 'Paella de marisco',
      subtitle: 'Pescados y mariscos',
      description:
        'Una generosa creación marinera preparada con esmero, emblema de las mesas costeras de Restaurant Les Fleurs.',
      tag: 'Especialidad I',
    },
    de: {
      title: 'Meeresfrüchte-Paella',
      subtitle: 'Fisch und Meeresfrüchte',
      description:
        'Eine großzügige Meereskreation, sorgfältig zubereitet und ein Wahrzeichen der Küchentafeln von Restaurant Les Fleurs.',
      tag: 'Spezialität I',
    },
    it: {
      title: 'Paella ai frutti di mare',
      subtitle: 'Pesce e frutti di mare',
      description:
        'Una generosa creazione di mare preparata con cura, emblema delle tavole costiere di Restaurant Les Fleurs.',
      tag: 'Specialità I',
    },
    ar: {
      title: 'باييّا بالمأكولات البحرية',
      subtitle: 'الأسماك والمأكولات البحرية',
      description:
        'طبق بحري غني يُحضّر بعناية، ويجسد روح الموائد الساحلية في مطعم Les Fleurs.',
      tag: 'توقيع المطعم الأول',
    },
  },
  'spec-grill': {
    es: {
      title: 'Entrecot de ternera',
      subtitle: 'Parrilla y salsas de la casa',
      description:
        'A la parrilla al punto deseado, con salsa de champiñones, pimienta verde o provenzal a elegir.',
      tag: 'Especialidad II',
    },
    de: {
      title: 'Rindersteak',
      subtitle: 'Grillgerichte und hausgemachte Saucen',
      description:
        'Nach Wunsch gegrillt und wahlweise mit Pilz-, Grünpfeffer- oder provenzalischer Sauce serviert.',
      tag: 'Spezialität II',
    },
    it: {
      title: 'Entrecôte di manzo',
      subtitle: 'Grigliate e salse della casa',
      description:
        'Grigliata secondo la cottura desiderata, con salsa ai funghi, al pepe verde o provenzale a scelta.',
      tag: 'Specialità II',
    },
    ar: {
      title: 'شريحة لحم بقري',
      subtitle: 'مشاوي وصلصات المطعم',
      description:
        'تُشوى حسب درجة النضج التي تفضلونها، مع اختيار صلصة الفطر أو الفلفل الأخضر أو الصلصة البروفنسالية.',
      tag: 'توقيع المطعم الثاني',
    },
  },
  'spec-pastilla': {
    es: {
      title: 'Pastela de marisco',
      subtitle: 'Tradición marroquí',
      description:
        'Hojaldre dorado y crujiente relleno de marisco delicadamente especiado, entre la tradición de Casablanca y la cocina refinada.',
      tag: 'Especialidad III',
    },
    de: {
      title: 'Meeresfrüchte-Pastilla',
      subtitle: 'Marokkanische Tradition',
      description:
        'Knuspriger, goldbrauner Teig mit fein gewürzten Meeresfrüchten – eine Verbindung aus Tradition Casablancas und raffinierter Küche.',
      tag: 'Spezialität III',
    },
    it: {
      title: 'Pastilla ai frutti di mare',
      subtitle: 'Tradizione marocchina',
      description:
        'Sfoglia dorata e croccante con frutti di mare delicatamente speziati, tra la tradizione di Casablanca e la raffinatezza gastronomica.',
      tag: 'Specialità III',
    },
    ar: {
      title: 'بسطيلة بالمأكولات البحرية',
      subtitle: 'تراث مغربي',
      description:
        'عجينة مورقة ذهبية ومقرمشة محشوة بمأكولات بحرية متبلة برفق، تجمع بين تقاليد الدار البيضاء وفنون الطهي الراقية.',
      tag: 'توقيع المطعم الثالث',
    },
  },
};

const galleryText: Record<string, Record<AdditionalLanguage, GalleryText>> = {
  'gal-video-1': {
    es: { title: 'Una velada en Les Fleurs', caption: 'Descubre el comedor y su cálido ambiente nocturno.' },
    de: { title: 'Ein Abend im Les Fleurs', caption: 'Entdecken Sie den Speisesaal und seine warme Abendstimmung.' },
    it: { title: 'Una serata da Les Fleurs', caption: 'Scopri la sala e la sua calda atmosfera serale.' },
    ar: { title: 'أمسية في مطعم ليه فلور', caption: 'اكتشف قاعة المطعم وأجواءها الدافئة في المساء.' },
  },
  'gal-1': {
    es: { title: 'Fachada iluminada — Restaurant Les Fleurs', caption: 'Nuestra emblemática fachada de la Avenue des FAR al anochecer' },
    de: { title: 'Beleuchtete Fassade — Restaurant Les Fleurs', caption: 'Unsere markante Fassade an der Avenue des FAR in der Abenddämmerung' },
    it: { title: 'Facciata illuminata — Restaurant Les Fleurs', caption: 'La nostra facciata sull’Avenue des FAR illuminata al tramonto' },
    ar: { title: 'واجهة مطعم Les Fleurs المضيئة', caption: 'واجهتنا المميزة في شارع الجيش الملكي عند الغروب' },
  },
  'gal-2': {
    es: { title: 'El comedor principal', caption: 'Cómodos bancos, mantelería blanca e iluminación escultural' },
    de: { title: 'Der große Speisesaal', caption: 'Bequeme Sitzbänke, weißes Leinen und skulpturale Beleuchtung' },
    it: { title: 'La sala principale', caption: 'Comode sedute, biancheria bianca e luci scultoree' },
    ar: { title: 'قاعة الطعام الرئيسية', caption: 'مقاعد مريحة ومفارش بيضاء وإضاءة فنية' },
  },
  'gal-3': {
    es: { title: 'Pescados y mariscos', caption: 'Paella de marisco, frituras marineras y sabores del Atlántico' },
    de: { title: 'Fisch und Meeresfrüchte', caption: 'Meeresfrüchte-Paella, knusprige Meeresplatten und Atlantik-Aromen' },
    it: { title: 'Pesce e frutti di mare', caption: 'Paella ai frutti di mare, fritture di mare e sapori atlantici' },
    ar: { title: 'الأسماك والمأكولات البحرية', caption: 'باييّا بحرية ومقليات بحرية ونكهات الأطلسي' },
  },
  'gal-4': {
    es: { title: 'Un rincón marroquí', caption: 'Bancos bordados, cojines de colores y mesas preparadas' },
    de: { title: 'Eine marokkanische Sitzecke', caption: 'Bestickte Sitzbänke, farbige Kissen und gedeckte Tische' },
    it: { title: 'Un angolo marocchino', caption: 'Panche ricamate, cuscini colorati e tavoli apparecchiati' },
    ar: { title: 'ركن مغربي', caption: 'مقاعد مزخرفة ووسائد ملونة وطاولات مجهزة' },
  },
  'gal-5': {
    es: { title: 'Parrilla y cortes selectos', caption: 'Entrecot de ternera, chuletas de cordero y salsas de la casa' },
    de: { title: 'Grillgerichte und ausgewählte Stücke', caption: 'Rindersteak, Lammkoteletts und hausgemachte Saucen' },
    it: { title: 'Grigliate e tagli selezionati', caption: 'Entrecôte di manzo, costolette d’agnello e salse della casa' },
    ar: { title: 'مشاوي وقطع مختارة', caption: 'شرائح لحم بقري وضلوع ضأن وصلصات المطعم' },
  },
  'gal-6': {
    es: { title: 'La terraza de la Avenue des FAR', caption: 'Cocina marroquí y europea en el corazón de Casablanca' },
    de: { title: 'Die Terrasse an der Avenue des FAR', caption: 'Marokkanische und europäische Küche im Herzen Casablancas' },
    it: { title: 'La terrazza sull’Avenue des FAR', caption: 'Cucina marocchina ed europea nel cuore di Casablanca' },
    ar: { title: 'شرفة شارع الجيش الملكي', caption: 'مطبخ مغربي وأوروبي في قلب الدار البيضاء' },
  },
  'gal-7': {
    es: { title: 'Entrantes y arte en la mesa', caption: 'Platos presentados con esmero para almuerzos y cenas' },
    de: { title: 'Vorspeisen und Tischkunst', caption: 'Sorgfältig angerichtete Gerichte für Mittag- und Abendessen' },
    it: { title: 'Antipasti e arte della tavola', caption: 'Piatti curati per pranzi e cene' },
    ar: { title: 'مقبلات وفن تقديم الطعام', caption: 'أطباق متقنة لوجبات الغداء والعشاء' },
  },
  'gal-8': {
    es: { title: 'Postres y dulces', caption: 'Crema de caramelo, nougat helado, crepes y fruta fresca' },
    de: { title: 'Desserts und süße Köstlichkeiten', caption: 'Crème caramel, Eisnougat, Crêpes und frische Früchte' },
    it: { title: 'Dessert e dolci', caption: 'Crème caramel, nougat gelato, crêpes e frutta fresca' },
    ar: { title: 'حلويات ومذاقات حلوة', caption: 'كريم كراميل ونوجا مثلجة وكريب وفواكه طازجة' },
  },
  'gal-9': {
    es: { title: 'La fachada de Restaurant Les Fleurs', caption: 'Una vista del restaurante desde la calle' },
    de: { title: 'Die Fassade des Restaurant Les Fleurs', caption: 'Blick von der Straße auf das Restaurant' },
    it: { title: 'La facciata di Restaurant Les Fleurs', caption: 'Una veduta del ristorante dalla strada' },
    ar: { title: 'واجهة مطعم Les Fleurs', caption: 'إطلالة على المطعم من الشارع' },
  },
  'gal-10': {
    es: { title: 'Comedor y bancos', caption: 'Asientos, mesas preparadas y luz de tarde' },
    de: { title: 'Speisesaal und Sitzbänke', caption: 'Sitzbänke, gedeckte Tische und Abendlicht' },
    it: { title: 'Sala da pranzo e sedute', caption: 'Sedute, tavoli apparecchiati e luce serale' },
    ar: { title: 'قاعة الطعام والمقاعد', caption: 'مقاعد وطاولات مجهزة وإضاءة مسائية' },
  },
  'gal-11': {
    es: { title: 'Una comida marroquí para compartir', caption: 'Pastela, tajín y acompañamientos servidos en la mesa' },
    de: { title: 'Ein marokkanisches Essen zum Teilen', caption: 'Pastilla, Tajine und Beilagen auf dem Tisch serviert' },
    it: { title: 'Un pasto marocchino da condividere', caption: 'Pastilla, tajine e contorni serviti a tavola' },
    ar: { title: 'مائدة مغربية للمشاركة', caption: 'بسطيلة وطاجين وأطباق جانبية على المائدة' },
  },
  'gal-12': {
    es: { title: 'Pastela de almendras', caption: 'Pastela con azúcar glas, canela y almendras' },
    de: { title: 'Mandel-Pastilla', caption: 'Pastilla mit Puderzucker, Zimt und Mandeln' },
    it: { title: 'Pastilla alle mandorle', caption: 'Pastilla con zucchero a velo, cannella e mandorle' },
    ar: { title: 'بسطيلة باللوز', caption: 'بسطيلة مزينة بالسكر الناعم والقرفة واللوز' },
  },
  'gal-13': {
    es: { title: 'Servicio con campana', caption: 'Un plato presentado en la mesa bajo una campana metálica' },
    de: { title: 'Servieren unter der Cloche', caption: 'Ein Gericht wird am Tisch unter einer Metallglocke präsentiert' },
    it: { title: 'Servizio con cloche', caption: 'Un piatto viene presentato a tavola sotto una campana di metallo' },
    ar: { title: 'تقديم الطبق تحت الغطاء', caption: 'يُقدّم الطبق على المائدة تحت غطاء معدني' },
  },
  'gal-14': {
    es: { title: 'Comedor luminoso', caption: 'Mesas preparadas en el comedor' },
    de: { title: 'Heller Speisesaal', caption: 'Gedeckte Tische im Speisesaal' },
    it: { title: 'Sala da pranzo luminosa', caption: 'Tavoli apparecchiati nella sala da pranzo' },
    ar: { title: 'قاعة طعام مضيئة', caption: 'طاولات مجهزة في قاعة الطعام' },
  },
  'gal-15': {
    es: { title: 'Zumo de naranja en la mesa', caption: 'Un vaso de zumo de naranja acompañado de pan' },
    de: { title: 'Orangensaft am Tisch', caption: 'Ein Glas Orangensaft mit Brot' },
    it: { title: 'Succo d’arancia a tavola', caption: 'Un bicchiere di succo d’arancia accompagnato dal pane' },
    ar: { title: 'عصير برتقال على المائدة', caption: 'كأس من عصير البرتقال مع الخبز' },
  },
  'gal-16': {
    es: { title: 'Mesa preparada para los comensales', caption: 'Una mesa reservada junto a los bancos' },
    de: { title: 'Ein gedeckter Tisch für Gäste', caption: 'Ein reservierter Tisch im Sitzbankbereich' },
    it: { title: 'Tavolo preparato per gli ospiti', caption: 'Un tavolo riservato nella zona con sedute' },
    ar: { title: 'مائدة مجهزة للضيوف', caption: 'طاولة محجوزة في مساحة المقاعد' },
  },
  'gal-17': {
    es: { title: 'Gambas y acompañamientos', caption: 'Gambas servidas con arroz y verduras' },
    de: { title: 'Garnelen und Beilagen', caption: 'Garnelen mit Reis und Gemüse' },
    it: { title: 'Gamberi e contorni', caption: 'Gamberi serviti con riso e verdure' },
    ar: { title: 'روبيان وأطباق جانبية', caption: 'روبيان يقدم مع الأرز والخضروات' },
  },
  'gal-18': {
    es: { title: 'Fritura variada de pescado y marisco', caption: 'Selección de pescado y marisco con limón' },
    de: { title: 'Frittierter Fisch und Meeresfrüchte', caption: 'Eine Auswahl an Fisch und Meeresfrüchten mit Zitrone' },
    it: { title: 'Frittura di pesce e frutti di mare', caption: 'Assortimento di pesce e frutti di mare con limone' },
    ar: { title: 'تشكيلة سمك ومأكولات بحرية مقلية', caption: 'تشكيلة من السمك والمأكولات البحرية مع الليمون' },
  },
  'gal-19': {
    es: { title: 'Paella de marisco', caption: 'Arroz y marisco presentados en una paellera' },
    de: { title: 'Meeresfrüchte-Paella', caption: 'Reis und Meeresfrüchte in einer Paellapfanne' },
    it: { title: 'Paella ai frutti di mare', caption: 'Riso e frutti di mare serviti in una paelliera' },
    ar: { title: 'باييّا بالمأكولات البحرية', caption: 'أرز ومأكولات بحرية في مقلاة الباييّا' },
  },
  'gal-20': {
    es: { title: 'Detalles artesanales marroquíes', caption: 'Zellige, yeso tallado y detalles de cobre en el comedor' },
    de: { title: 'Marokkanische Handwerkskunst', caption: 'Zellige, geschnitzter Gips und Kupferdetails im Speisesaal' },
    it: { title: 'Dettagli artigianali marocchini', caption: 'Zellige, gesso scolpito e dettagli in rame nella sala' },
    ar: { title: 'تفاصيل من الصناعة المغربية', caption: 'زليج وجص منقوش ولمسات نحاسية في القاعة' },
  },
  'gal-21': {
    es: { title: 'Bebida caliente con canela', caption: 'Una bebida caliente espolvoreada con canela' },
    de: { title: 'Heißgetränk mit Zimt', caption: 'Ein warmes Getränk mit Zimt bestäubt' },
    it: { title: 'Bevanda calda alla cannella', caption: 'Una bevanda calda spolverata di cannella' },
    ar: { title: 'مشروب ساخن بالقرفة', caption: 'مشروب ساخن مرشوش بالقرفة' },
  },
  'gal-22': {
    es: { title: 'Servicio de té marroquí', caption: 'Tetera y vaso presentados en una bandeja' },
    de: { title: 'Marokkanischer Teeservice', caption: 'Teekanne und Glas auf einem Tablett' },
    it: { title: 'Servizio di tè marocchino', caption: 'Teiera e bicchiere presentati su un vassoio' },
    ar: { title: 'جلسة الشاي المغربي', caption: 'إبريق وكأس شاي على صينية' },
  },
  'gal-23': {
    es: { title: 'Una mesa en el rincón marroquí', caption: 'Una mesa preparada en un rincón con detalles tradicionales' },
    de: { title: 'Ein gedeckter Tisch in der marokkanischen Sitzecke', caption: 'Ein gedeckter Tisch in einer Sitzecke mit traditionellen Details' },
    it: { title: 'Un tavolo nell’angolo marocchino', caption: 'Un tavolo apparecchiato in un angolo dai dettagli tradizionali' },
    ar: { title: 'مائدة في الركن المغربي', caption: 'مائدة مجهزة في زاوية من القاعة بتفاصيل تقليدية' },
  },
  'gal-24': {
    es: { title: 'Ensalada de aguacate y atún', caption: 'Aguacate, atún, tomate y verduras frescas' },
    de: { title: 'Avocado-Thunfischsalat', caption: 'Avocado, Thunfisch, Tomaten und frisches Gemüse' },
    it: { title: 'Insalata di avocado e tonno', caption: 'Avocado, tonno, pomodori e verdure fresche' },
    ar: { title: 'سلطة الأفوكادو والتونة', caption: 'أفوكادو وتونة وطماطم وخضروات طازجة' },
  },
  'gal-25': {
    es: { title: 'Ensalada del chef', caption: 'Una generosa combinación de verduras, atún y guarniciones' },
    de: { title: 'Salat des Küchenchefs', caption: 'Eine reichhaltige Mischung aus Gemüse, Thunfisch und Beilagen' },
    it: { title: 'Insalata dello chef', caption: 'Un ricco mix di verdure, tonno e contorni' },
    ar: { title: 'سلطة الشيف', caption: 'تشكيلة غنية من الخضروات والتونة والإضافات الطازجة' },
  },
  'gal-26': {
    es: { title: 'Ensalada marroquí de verduras', caption: 'Tomate, pepino, zanahoria, aceitunas y cebolla' },
    de: { title: 'Marokkanischer Gemüsesalat', caption: 'Tomaten, Gurke, Karotten, Oliven und Zwiebeln' },
    it: { title: 'Insalata marocchina di verdure', caption: 'Pomodori, cetriolo, carote, olive e cipolla' },
    ar: { title: 'سلطة مغربية بالخضروات', caption: 'طماطم وخيار وجزر وزيتون وبصل' },
  },
  'gal-27': {
    es: { title: 'Ensalada nizarda con atún', caption: 'Atún, huevo, judías verdes, patatas y verduras frescas' },
    de: { title: 'Nizza-Salat mit Thunfisch', caption: 'Thunfisch, Ei, grüne Bohnen, Kartoffeln und frisches Gemüse' },
    it: { title: 'Insalata nizzarda al tonno', caption: 'Tonno, uovo, fagiolini, patate e verdure fresche' },
    ar: { title: 'سلطة نيسواز بالتونة', caption: 'تونة وبيض وفاصولياء خضراء وبطاطس وخضروات طازجة' },
  },
  'gal-28': {
    es: { title: 'Ensalada de tomate fresco', caption: 'Tomates, pimientos, pepino y aceitunas' },
    de: { title: 'Frischer Tomatensalat', caption: 'Tomaten, Paprika, Gurke und Oliven' },
    it: { title: 'Insalata di pomodori freschi', caption: 'Pomodori, peperoni, cetriolo e olive' },
    ar: { title: 'سلطة الطماطم الطازجة', caption: 'طماطم وفلفل وخيار وزيتون' },
  },
};

const restaurantText: Record<AdditionalLanguage, { city: string; address: string; hours: string }> = {
  es: {
    city: 'Casablanca, Marruecos',
    address: 'Avenue des FAR, Casablanca 20000, Marruecos',
    hours: 'Todos los días · 07:00–00:30',
  },
  de: {
    city: 'Casablanca, Marokko',
    address: 'Avenue des FAR, Casablanca 20000, Marokko',
    hours: 'Täglich · 07:00–00:30 Uhr',
  },
  it: {
    city: 'Casablanca, Marocco',
    address: 'Avenue des FAR, Casablanca 20000, Marocco',
    hours: 'Tutti i giorni · 07:00–00:30',
  },
  ar: {
    city: 'الدار البيضاء، المغرب',
    address: 'شارع الجيش الملكي، الدار البيضاء 20000، المغرب',
    hours: 'يوميًا · 07:00–00:30',
  },
};

export function getSpecialityText(
  item: SpecialityItem,
  lang: Language
): SpecialityText {
  if (lang === 'fr') {
    return {
      title: item.titleFr,
      subtitle: item.subtitleFr,
      description: item.descriptionFr,
      tag: item.tagFr,
    };
  }
  if (lang === 'en') {
    return {
      title: item.titleEn,
      subtitle: item.subtitleEn,
      description: item.descriptionEn,
      tag: item.tagEn,
    };
  }
  const text = specialityText[item.id]?.[lang];
  if (!text) throw new Error(`Missing speciality translation: ${item.id}/${lang}`);
  return text;
}

export function getGalleryText(item: GalleryItem, lang: Language): GalleryText {
  if (lang === 'fr') return { title: item.titleFr, caption: item.captionFr };
  if (lang === 'en') return { title: item.titleEn, caption: item.captionEn };
  const text = galleryText[item.id]?.[lang];
  if (!text) throw new Error(`Missing gallery translation: ${item.id}/${lang}`);
  return text;
}

export function getRestaurantText(
  config: RestaurantConfig,
  lang: Language
): { city: string; address: string; hours: string } {
  if (lang === 'fr') return { city: config.cityFr, address: config.addressFr, hours: config.hoursFr };
  if (lang === 'en') return { city: config.cityEn, address: config.addressEn, hours: config.hoursEn };
  const text = restaurantText[lang];
  if (!text) throw new Error(`Missing restaurant information translation: ${lang}`);
  return text;
}
