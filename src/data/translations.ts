import type { Language } from '../types/restaurant';
import { ADDITIONAL_TRANSLATIONS } from './translations.additional';

interface ChefCardTranslation {
  title: string;
  specialty: string;
  description: string;
  imageAlt: string;
}

export interface TranslationSchema {
  common: {
    languageSelector: string;
    primaryNavigation: string;
    mobileNavigation: string;
    homeLink: string;
    loading: string;
    instagram: string;
    maps: string;
  };
  slider: {
    countriesLabel: string;
    welcomeTravelers: string;
    previousCountries: string;
    nextCountries: string;
    welcome: string;
  };
  nav: {
    home: string;
    story: string;
    menu: string;
    specialities: string;
    gallery: string;
    reviews: string;
    couscous: string;
    tourism: string;
    location: string;
    contact: string;
    reserve: string;
    openMenu: string;
    closeMenu: string;
  };
  hero: {
    eyebrow: string;
    title: string;
    tagline: string;
    subtitle: string;
    ctaMenu: string;
    ctaReserve: string;
    scrollLabel: string;
    interactiveHint: string;
  };
  about: {
    eyebrow: string;
    title: string;
    leadQuote: string;
    bodyPrimary: string;
    bodySecondary: string;
    pillarOneTitle: string;
    pillarOneText: string;
    pillarTwoTitle: string;
    pillarTwoText: string;
    pillarThreeTitle: string;
    pillarThreeText: string;
    captionLeft: string;
    captionRight: string;
  };
  menu: {
    eyebrow: string;
    title: string;
    subtitle: string;
    allCategories: string;
    searchPlaceholder: string;
    clearSearch: string;
    noResults: string;
    showAllPrefix: string;
    showLess: string;
    dishesWord: string;
    priceNotListed: string;
    frenchLabel: string;
    englishLabel: string;
  };
  dishViewer: {
    view3D: string;
    title: string;
    close: string;
    loading: string;
    modelUnavailableTitle: string;
    modelUnavailableDescription: string;
    modelLoadError: string;
    arOnlyModel: string;
    descriptionUnavailable: string;
    rotateLeft: string;
    rotateRight: string;
    zoomIn: string;
    zoomOut: string;
    resetView: string;
    autoRotate: string;
    fullscreen: string;
    exitFullscreen: string;
    viewOnTable: string;
    arUnavailable: string;
    priceLabel: string;
    imageAlt: string;
  };
  specialities: {
    eyebrow: string;
    title: string;
    subtitle: string;
    ctaExplore: string;
  };
  gallery: {
    eyebrow: string;
    title: string;
    subtitle: string;
    filters: {
      all: string;
      interior: string;
      food: string;
      seafood: string;
      grill: string;
      atmosphere: string;
    };
    closeLightbox: string;
    openLightbox: string;
    prevImage: string;
    nextImage: string;
    pauseAutoplay: string;
    resumeAutoplay: string;
  };
  couscous: {
    eyebrow: string;
    title: string;
    subtitle: string;
    dailyLabel: string;
    fridayLabel: string;
    selectionTitle: string;
    imageAlt: string;
    cta: string;
  };
  tourism: {
    eyebrow: string;
    title: string;
    subtitle: string;
    imageAlt: string;
    features: Array<{ title: string; description: string }>;
    menuCta: string;
    visitCta: string;
  };
  reviews: {
    eyebrow: string;
    title: string;
    subtitle: string;
    cardTitle: string;
    cardText: string;
    cta: string;
    directionsCta: string;
    addressLabel: string;
    imageAlt: string;
  };
  chefs: {
    cards: ChefCardTranslation[];
    eyebrow: string;
    title: string;
    subtitle: string;
    imageAlt: string;
    imageCaption: string;
    craftTitle: string;
    craftText: string;
    seaTitle: string;
    seaText: string;
    heritageTitle: string;
    heritageText: string;
    cta: string;
  };
  location: {
    eyebrow: string;
    title: string;
    placeLabel: string;
    addressLabel: string;
    hoursLabel: string;
    directionsBtn: string;
    mapUnavailableTitle: string;
    mapUnavailableDesc: string;
    mapBadge: string;
    mapFrameTitle: string;
  };
  contact: {
    eyebrow: string;
    title: string;
    subtitle: string;
    phoneLabel: string;
    administrationPhoneLabel: string;
    phonePlaceholder: string;
    emailLabel: string;
    directionsLabel: string;
    form: {
      title: string;
      nameLabel: string;
      namePlaceholder: string;
      emailLabel: string;
      emailPlaceholder: string;
      phoneLabel: string;
      phonePlaceholder: string;
      reservationDateLabel: string;
      reservationTimeLabel: string;
      partySizeLabel: string;
      reservationNote: string;
      subjectLabel: string;
      subjectOptions: {
        reservation: string;
        privateEvent: string;
        menuInquiry: string;
        other: string;
      };
      messageLabel: string;
      messagePlaceholder: string;
      submitBtn: string;
      submittingBtn: string;
      successTitle: string;
      successBody: string;
      reservationSuccessTitle: string;
      reservationSuccessBody: string;
      activationRequired: string;
      submissionFailed: string;
      sendAnother: string;
      validation: {
        required: string;
        invalidEmail: string;
        reservationRequired: string;
      };
    };
  };
  footer: {
    tagline: string;
    navigationTitle: string;
    categoriesTitle: string;
    contactTitle: string;
    followTitle: string;
    rights: string;
    backToTop: string;
    developedBy: string;
  };
}

export const TRANSLATIONS: Record<Language, TranslationSchema> = {
  fr: {
    common: {
      languageSelector: 'Choisir la langue',
      primaryNavigation: 'Navigation principale',
      mobileNavigation: 'Navigation mobile',
      homeLink: 'Restaurant Les Fleurs — Accueil',
      loading: 'Chargement du Restaurant Les Fleurs',
      instagram: 'Instagram Restaurant Les Fleurs',
      maps: 'Google Maps Restaurant Les Fleurs',
    },
    slider: {
      countriesLabel: 'Drapeaux des visiteurs internationaux',
      welcomeTravelers: 'Bienvenue aux voyageurs',
      previousCountries: 'Pays précédents',
      nextCountries: 'Pays suivants',
      welcome: 'Bienvenue chez Les Fleurs',
    },
    nav: {
      home: 'Accueil',
      story: 'Notre Histoire',
      menu: 'Menu',
      specialities: 'Spécialités',
      gallery: 'Galerie',
      reviews: 'Avis',
      couscous: 'Couscous',
      tourism: 'Tourisme',
      location: 'Accès',
      contact: 'Contact',
      reserve: 'Réserver une table',
      openMenu: 'Ouvrir le menu de navigation',
      closeMenu: 'Fermer le menu de navigation',
    },
    hero: {
      eyebrow: 'Casablanca · Maroc',
      title: 'À Casablanca, découvrez la cuisine marocaine au Restaurant Les Fleurs',
      tagline: 'Restaurant Les Fleurs · Avenue des FAR',
      subtitle:
        'Une carte de cuisine marocaine, de grillades, de poissons et de fruits de mer, complétée par des options méditerranéennes et internationales.',
      ctaMenu: 'Découvrir notre menu',
      ctaReserve: 'Réserver une table',
      scrollLabel: 'Défiler pour explorer',
      interactiveHint: 'Fleur 3D interactive · Déplacez votre curseur',
    },
    about: {
      eyebrow: 'Restaurant Les Fleurs · Casablanca',
      title: 'Cuisine marocaine et carte variée',
      leadQuote:
        'Restaurant Les Fleurs vous accueille avenue des FAR à Casablanca avec une carte de cuisine marocaine et des options méditerranéennes et internationales.',
      bodyPrimary:
        'À la carte, les spécialités marocaines côtoient les grillades, les poissons et fruits de mer ainsi que des propositions méditerranéennes et internationales.',
      bodySecondary:
        'Consultez les catégories de la carte — entrées, poissons et fruits de mer, grillades, tajines, couscous, pastillas, desserts et boissons — puis contactez le restaurant pour confirmer les plats et tarifs disponibles.',
      pillarOneTitle: 'Cuisine marocaine',
      pillarOneText: 'Tajines, couscous et pastillas figurent parmi les catégories de la carte.',
      pillarTwoTitle: 'Poissons, fruits de mer & grillades',
      pillarTwoText: 'Retrouvez ces catégories et leurs plats dans la carte du restaurant.',
      pillarThreeTitle: 'Carte variée',
      pillarThreeText: 'Des options méditerranéennes et internationales complètent la cuisine marocaine.',
      captionLeft: 'Salle intérieure du Restaurant Les Fleurs, Casablanca',
      captionRight: 'Banquette et table dressée du Restaurant Les Fleurs, Casablanca',
    },
    menu: {
      eyebrow: 'Gastronomie & Saveurs',
      title: 'Our Menu',
      subtitle:
        'Découvrez l’intégralité de la carte du Restaurant Les Fleurs : entrées, fruits de mer, grillades, grands classiques marocains, desserts et boissons.',
      allCategories: 'Toutes les catégories',
      searchPlaceholder: 'Rechercher un plat, tajine, boisson...',
      clearSearch: 'Effacer',
      noResults: 'Aucun plat ne correspond à votre recherche.',
      showAllPrefix: 'Afficher toute la carte',
      showLess: 'Réduire l’affichage',
      dishesWord: 'sélections',
      priceNotListed: 'Prix non indiqué',
      frenchLabel: 'FR',
      englishLabel: 'EN',
    },
    dishViewer: {
      view3D: 'Voir en 3D',
      title: 'Une expérience à table',
      close: 'Fermer le visualiseur 3D',
      loading: 'Préparation de votre expérience 3D…',
      modelUnavailableTitle: 'Modèle 3D bientôt disponible',
      modelUnavailableDescription:
        'La photographie du plat est présentée en attendant que son modèle 3D soit ajouté.',
      modelLoadError: 'Impossible de charger ce modèle 3D. Veuillez réessayer plus tard.',
      arOnlyModel:
        'Ce modèle USDZ s’ouvre en réalité augmentée sur les iPhone et iPad compatibles. Un aperçu 3D dans le navigateur nécessite un fichier GLB.',
      descriptionUnavailable: 'La description de ce plat n’est pas encore disponible.',
      rotateLeft: 'Tourner à gauche',
      rotateRight: 'Tourner à droite',
      zoomIn: 'Zoom avant',
      zoomOut: 'Zoom arrière',
      resetView: 'Réinitialiser la vue',
      autoRotate: 'Rotation automatique',
      fullscreen: 'Plein écran',
      exitFullscreen: 'Quitter le plein écran',
      viewOnTable: 'Voir sur ma table',
      arUnavailable: 'La réalité augmentée n’est pas disponible sur cet appareil. Vous pouvez explorer le plat en 3D.',
      priceLabel: 'Prix',
      imageAlt: 'Photographie du plat',
    },
    specialities: {
      eyebrow: 'Signatures de la Maison',
      title: 'Nos Spécialités',
      subtitle:
        'Trois expressions emblématiques qui incarnent l’identité culinaire du Restaurant Les Fleurs.',
      ctaExplore: 'Voir la carte complète',
    },
    gallery: {
      eyebrow: 'Atmosphère & Images',
      title: 'Galerie',
      subtitle:
        'Plongez dans l’univers visuel du restaurant : salle botanique, assiettes d’auteur, produits de la mer et instants choisis.',
      filters: {
        all: 'Tout voir',
        interior: 'Intérieur',
        food: 'Gastronomie',
        seafood: 'Poissons & Fruits de Mer',
        grill: 'Grillades',
        atmosphere: 'Atmosphère',
      },
      closeLightbox: 'Fermer l’aperçu',
      openLightbox: 'Ouvrir l’aperçu',
      prevImage: 'Image précédente',
      nextImage: 'Image suivante',
      pauseAutoplay: 'Suspendre le défilement automatique',
      resumeAutoplay: 'Reprendre le défilement automatique',
    },
    couscous: {
      eyebrow: 'Tradition marocaine · Tous les jours',
      title: 'Le couscous, chaque jour',
      subtitle: 'Une sélection généreuse de couscous marocains, à savourer toute la semaine.',
      dailyLabel: 'Disponible tous les jours',
      fridayLabel: 'À découvrir tout particulièrement le vendredi',
      selectionTitle: 'Choisissez votre couscous',
      imageAlt: 'Couscous marocain servi à table chez Restaurant Les Fleurs',
      cta: 'Découvrir le menu complet',
    },
    tourism: {
      eyebrow: 'Pour les voyageurs',
      title: 'Votre escale gourmande à Casablanca',
      subtitle: 'Profitez de votre passage pour découvrir les saveurs marocaines chez Les Fleurs et préparer votre visite en toute simplicité.',
      imageAlt: 'Salle marocaine du Restaurant Les Fleurs à Casablanca',
      features: [
        { title: 'Cuisine marocaine', description: 'Tajines, couscous, pastillas et spécialités de la mer à découvrir sur notre carte.' },
        { title: 'Une carte en six langues', description: 'Consultez le menu en français, anglais, espagnol, allemand, italien ou arabe.' },
        { title: 'Préparez votre visite', description: 'Retrouvez nos informations pratiques et contactez le restaurant avant votre passage.' },
      ],
      menuCta: 'Explorer le menu',
      visitCta: 'Préparer ma visite',
    },
    reviews: {
      eyebrow: 'Avis & Expériences',
      directionsCta: 'Nous trouver',
      addressLabel: 'Adresse',
      imageAlt: 'Salle du Restaurant Les Fleurs à Casablanca',
      title: 'Les avis de nos visiteurs',
      subtitle:
        'Découvrez les expériences partagées sur Google et préparez votre prochaine visite.',
      cardTitle: 'Partagez votre expérience',
      cardText:
        'Consultez les derniers retours sur notre fiche Google Maps, puis laissez le vôtre après votre visite.',
      cta: 'Lire les avis',
    },
    chefs: {
      cards: [
        {
          title: 'Chef poisson',
          specialty: 'Poissons & fruits de mer',
          description: 'Les saveurs de la mer, travaillées avec justesse et générosité.',
          imageAlt: 'Assiette de poisson et de fruits de mer',
        },
        {
          title: 'Chef grillardin',
          specialty: 'Grillades',
          description: 'Des pièces grillées et des sauces qui révèlent chaque saveur.',
          imageAlt: 'Pièce de viande grillée accompagnée de légumes',
        },
        {
          title: 'Chef pâtissier',
          specialty: 'Desserts & douceurs',
          description: 'Une note sucrée pour terminer le repas tout en douceur.',
          imageAlt: 'Dessert présenté dans une assiette',
        },
      ],
      eyebrow: 'Les gestes derrière chaque assiette',
      title: 'À la rencontre de nos chefs',
      subtitle:
        'Dans les cuisines du Restaurant Les Fleurs, notre équipe compose chaque assiette avec attention, entre inspirations marocaines et cuisine généreuse.',
      imageAlt: 'Assiette de poisson et de fruits de mer préparée au restaurant',
      imageCaption: 'Le savoir-faire de la maison',
      craftTitle: 'Le geste juste',
      craftText: 'Une cuisine préparée avec soin et précision.',
      seaTitle: 'L’esprit de la mer',
      seaText: 'Poissons et fruits de mer au cœur de notre carte.',
      heritageTitle: 'Tradition marocaine',
      heritageText: 'Des recettes qui célèbrent les saveurs d’ici.',
      cta: 'Découvrir la carte',
    },
    location: {
      eyebrow: 'Casablanca, Maroc',
      title: 'Nous trouver',
      placeLabel: 'Restaurant Les Fleurs — Casablanca, Maroc',
      addressLabel: 'Adresse',
      hoursLabel: 'Horaires',
      directionsBtn: 'Obtenir l’itinéraire',
      mapUnavailableTitle: 'Carte indisponible pour le moment',
      mapUnavailableDesc:
        'La carte ne s’est pas chargée. Retrouvez l’adresse ci-dessous et ouvrez Google Maps pour obtenir votre itinéraire.',
      mapBadge: 'Casablanca · Localisation',
      mapFrameTitle: 'Restaurant Les Fleurs — Google Maps',
    },
    contact: {
      eyebrow: 'Conciergerie & Informations',
      title: 'Contact',
      subtitle:
        'Pour toute demande particulière, privatisation ou information complémentaire, notre équipe reste à votre écoute.',
      phoneLabel: 'Téléphone',
      administrationPhoneLabel: 'Administration',
      phonePlaceholder: '+212 [Numéro de téléphone à compléter]',
      emailLabel: 'E-mail',
      directionsLabel: 'Itinéraire Google Maps',
      form: {
        title: 'Envoyer un message',
        nameLabel: 'Nom complet',
        namePlaceholder: 'Votre nom et prénom',
        emailLabel: 'Adresse e-mail',
        emailPlaceholder: 'vous@exemple.com',
        phoneLabel: 'Téléphone (facultatif)',
        phonePlaceholder: '+212 6 XX XX XX XX',
        reservationDateLabel: 'Date souhaitée',
        reservationTimeLabel: 'Heure souhaitée',
        partySizeLabel: 'Nombre de personnes',
        reservationNote:
          'Il s’agit d’une demande de réservation. Notre équipe vous contactera par e-mail pour confirmer la disponibilité.',
        subjectLabel: 'Objet de la demande',
        subjectOptions: {
          reservation: 'Demande de réservation',
          privateEvent: 'Événement privé / Groupe',
          menuInquiry: 'Question sur la carte',
          other: 'Autre demande',
        },
        messageLabel: 'Message',
        messagePlaceholder: 'Précisez votre demande, date souhaitée ou attention particulière...',
        submitBtn: 'Envoyer le message',
        submittingBtn: 'Envoi en cours...',
        successTitle: 'Message envoyé',
        successBody:
          'Merci pour votre message. Notre équipe vous répondra dès que possible.',
        reservationSuccessTitle: 'Demande de réservation envoyée',
        reservationSuccessBody:
          'Votre demande a bien été envoyée. L’équipe vous contactera par e-mail pour confirmer la disponibilité. La réservation n’est pas confirmée avant son retour.',
        activationRequired:
          'Le formulaire attend encore son activation. Vérifiez votre boîte e-mail et cliquez sur le lien « Activate Form » de FormSubmit, puis réessayez.',
        submissionFailed:
          'Votre message n’a pas pu être envoyé. Veuillez réessayer ou nous contacter par e-mail.',
        sendAnother: 'Envoyer un autre message',
        validation: {
          required: 'Veuillez renseigner votre nom, votre adresse e-mail et votre message.',
          invalidEmail: 'Veuillez saisir une adresse e-mail valide.',
          reservationRequired:
            'Veuillez choisir une date, une heure et indiquer au moins une personne.',
        },
      },
    },
    footer: {
      tagline:
        'Une expérience culinaire unique à Casablanca, entre raffinement botanique et gastronomie chaleureuse.',
      navigationTitle: 'Navigation',
      categoriesTitle: 'Notre Carte',
      contactTitle: 'Lieu & Contact',
      followTitle: 'Réseaux',
      rights: 'Tous droits réservés.',
      backToTop: 'Haut de page',
      developedBy: 'Développé par',
    },
  },
  en: {
    common: {
      languageSelector: 'Choose language',
      primaryNavigation: 'Main navigation',
      mobileNavigation: 'Mobile navigation',
      homeLink: 'Restaurant Les Fleurs — Home',
      loading: 'Loading Restaurant Les Fleurs',
      instagram: 'Restaurant Les Fleurs on Instagram',
      maps: 'Restaurant Les Fleurs on Google Maps',
    },
    slider: {
      countriesLabel: 'Flags of international visitors',
      welcomeTravelers: 'Welcome, travelers',
      previousCountries: 'Previous countries',
      nextCountries: 'Next countries',
      welcome: 'Welcome to Les Fleurs',
    },
    nav: {
      home: 'Home',
      story: 'Our Story',
      menu: 'Menu',
      specialities: 'Specialities',
      gallery: 'Gallery',
      reviews: 'Reviews',
      couscous: 'Couscous',
      tourism: 'For Visitors',
      location: 'Location',
      contact: 'Contact',
      reserve: 'Book a Table',
      openMenu: 'Open navigation menu',
      closeMenu: 'Close navigation menu',
    },
    hero: {
      eyebrow: 'Casablanca · Morocco',
      title: 'Discover Moroccan Cuisine in Casablanca at Restaurant Les Fleurs',
      tagline: 'Restaurant Les Fleurs · Avenue des FAR',
      subtitle:
        'Explore Moroccan cuisine, grills, fish and seafood, alongside Mediterranean and international options.',
      ctaMenu: 'Explore our menu',
      ctaReserve: 'Book a table',
      scrollLabel: 'Scroll to explore',
      interactiveHint: 'Interactive 3D blossom · Move your cursor',
    },
    about: {
      eyebrow: 'Restaurant Les Fleurs · Casablanca',
      title: 'Moroccan cuisine and a varied menu',
      leadQuote:
        'Restaurant Les Fleurs is on Avenue des FAR in Casablanca, with Moroccan cuisine alongside Mediterranean and international options.',
      bodyPrimary:
        'The menu brings Moroccan dishes together with grills, fish and seafood, as well as Mediterranean and international options.',
      bodySecondary:
        'The menu is organised into starters, fish and seafood, grills, tagines, couscous, pastillas, desserts and drinks. Contact the restaurant to confirm current dishes and prices.',
      pillarOneTitle: 'Moroccan cuisine',
      pillarOneText: 'Tagines, couscous and pastillas are among the menu categories.',
      pillarTwoTitle: 'Fish, seafood and grills',
      pillarTwoText: 'Explore these categories and their dishes in the restaurant menu.',
      pillarThreeTitle: 'A varied menu',
      pillarThreeText: 'Mediterranean and international options complement the Moroccan cuisine.',
      captionLeft: 'Restaurant Les Fleurs dining room, Casablanca',
      captionRight: 'Restaurant Les Fleurs booth and set table, Casablanca',
    },
    menu: {
      eyebrow: 'Gastronomy & Flavours',
      title: 'Notre Carte',
      subtitle:
        'Explore the complete Restaurant Les Fleurs menu: starters, seafood, grills, Moroccan classics, desserts, breakfasts, and beverages.',
      allCategories: 'All Categories',
      searchPlaceholder: 'Search a dish, tagine, drink...',
      clearSearch: 'Clear',
      noResults: 'No dishes match your search.',
      showAllPrefix: 'View full menu',
      showLess: 'Show fewer items',
      dishesWord: 'items',
      priceNotListed: 'Price not listed',
      frenchLabel: 'FR',
      englishLabel: 'EN',
    },
    dishViewer: {
      view3D: 'View in 3D',
      title: 'A dining experience',
      close: 'Close 3D viewer',
      loading: 'Preparing your 3D experience…',
      modelUnavailableTitle: '3D model coming soon',
      modelUnavailableDescription:
        'The dish photograph is shown while its 3D model is being prepared.',
      modelLoadError: 'This 3D model could not be loaded. Please try again later.',
      arOnlyModel:
        'This USDZ model opens in augmented reality on compatible iPhones and iPads. An interactive browser preview requires a GLB file.',
      descriptionUnavailable: 'A description for this dish is not available yet.',
      rotateLeft: 'Rotate left',
      rotateRight: 'Rotate right',
      zoomIn: 'Zoom in',
      zoomOut: 'Zoom out',
      resetView: 'Reset view',
      autoRotate: 'Auto-rotate',
      fullscreen: 'Full screen',
      exitFullscreen: 'Exit full screen',
      viewOnTable: 'View on My Table',
      arUnavailable: 'Augmented reality is not available on this device. You can still explore the dish in 3D.',
      priceLabel: 'Price',
      imageAlt: 'Dish photograph',
    },
    specialities: {
      eyebrow: 'House Signatures',
      title: 'Signature Specialities',
      subtitle:
        'Three defining culinary pillars expressing the refined spirit of Restaurant Les Fleurs.',
      ctaExplore: 'View full menu',
    },
    gallery: {
      eyebrow: 'Atmosphere & Visuals',
      title: 'Gallery',
      subtitle:
        'Step inside our Casablanca dining room: botanical interiors, plated artistry, seafood, grills, and evening ambiance.',
      filters: {
        all: 'All',
        interior: 'Interior',
        food: 'Food Photography',
        seafood: 'Seafood',
        grill: 'Grilled Dishes',
        atmosphere: 'Atmosphere',
      },
      closeLightbox: 'Close preview',
      openLightbox: 'Open preview',
      prevImage: 'Previous image',
      nextImage: 'Next image',
      pauseAutoplay: 'Pause automatic slideshow',
      resumeAutoplay: 'Resume automatic slideshow',
    },
    couscous: {
      eyebrow: 'Moroccan tradition · Every day',
      title: 'Couscous, every day',
      subtitle: 'A generous selection of Moroccan couscous to enjoy throughout the week.',
      dailyLabel: 'Available every day',
      fridayLabel: 'Especially on Fridays',
      selectionTitle: 'Choose your couscous',
      imageAlt: 'Moroccan couscous served at Restaurant Les Fleurs',
      cta: 'Explore the full menu',
    },
    tourism: {
      eyebrow: 'For travelers',
      title: 'A flavorful stop in Casablanca',
      subtitle: 'Make time during your visit to discover Moroccan flavors at Les Fleurs and plan your stop with ease.',
      imageAlt: 'Moroccan dining room at Restaurant Les Fleurs in Casablanca',
      features: [
        { title: 'Moroccan cuisine', description: 'Discover tagines, couscous, pastillas, and seafood specialties on our menu.' },
        { title: 'A menu in six languages', description: 'Browse the menu in French, English, Spanish, German, Italian, or Arabic.' },
        { title: 'Plan your visit', description: 'Find practical information and contact the restaurant before you arrive.' },
      ],
      menuCta: 'Explore the menu',
      visitCta: 'Plan your visit',
    },
    reviews: {
      eyebrow: 'Reviews & Experiences',
      directionsCta: 'Get directions',
      addressLabel: 'Address',
      imageAlt: 'Dining room at Restaurant Les Fleurs in Casablanca',
      title: 'Guest experiences',
      subtitle:
        'Explore the experiences shared on Google and plan your next visit.',
      cardTitle: 'Share your experience',
      cardText:
        'Read the latest feedback on Google Maps, then leave your own after your visit.',
      cta: 'Read the reviews',
    },
    chefs: {
      cards: [
        {
          title: 'Seafood chef',
          specialty: 'Fish & seafood',
          description: 'Generous flavours from the sea, prepared with a delicate touch.',
          imageAlt: 'Fish and seafood served on a plate',
        },
        {
          title: 'Grill chef',
          specialty: 'Grilled dishes',
          description: 'Grilled cuts and sauces that bring out every flavour.',
          imageAlt: 'Grilled steak served with vegetables',
        },
        {
          title: 'Pastry chef',
          specialty: 'Desserts & sweets',
          description: 'A sweet finish to round off the meal.',
          imageAlt: 'Dessert presented on a plate',
        },
      ],
      eyebrow: 'The craft behind every plate',
      title: 'Meet our chefs',
      subtitle:
        'In the kitchen at Restaurant Les Fleurs, our team brings care to every plate, pairing Moroccan inspiration with generous cooking.',
      imageAlt: 'Fish and seafood plate prepared at the restaurant',
      imageCaption: 'The craft of our kitchen',
      craftTitle: 'A precise hand',
      craftText: 'Thoughtful cooking, prepared with care.',
      seaTitle: 'Inspired by the sea',
      seaText: 'Fish and seafood are at the heart of our menu.',
      heritageTitle: 'Moroccan heritage',
      heritageText: 'Recipes that celebrate the flavours of home.',
      cta: 'Explore the menu',
    },
    location: {
      eyebrow: 'Casablanca, Morocco',
      title: 'Nous trouver',
      placeLabel: 'Restaurant Les Fleurs — Casablanca, Maroc',
      addressLabel: 'Address',
      hoursLabel: 'Opening Hours',
      directionsBtn: 'Get Directions',
      mapUnavailableTitle: 'Map unavailable right now',
      mapUnavailableDesc:
        'The map did not load. Use the address below to open directions in Google Maps.',
      mapBadge: 'Casablanca · Restaurant location',
      mapFrameTitle: 'Restaurant Les Fleurs — Google Maps',
    },
    contact: {
      eyebrow: 'Concierge & Inquiries',
      title: 'Contact',
      subtitle:
        'For private dining, special requests, or menu inquiries, our team is delighted to assist you.',
      phoneLabel: 'Phone',
      administrationPhoneLabel: 'Administration',
      phonePlaceholder: '+212 [Phone number placeholder]',
      emailLabel: 'Email',
      directionsLabel: 'Google Maps Directions',
      form: {
        title: 'Send a Message',
        nameLabel: 'Full Name',
        namePlaceholder: 'Your full name',
        emailLabel: 'Email Address',
        emailPlaceholder: 'you@example.com',
        phoneLabel: 'Phone (optional)',
        phonePlaceholder: '+212 6 XX XX XX XX',
        reservationDateLabel: 'Preferred date',
        reservationTimeLabel: 'Preferred time',
        partySizeLabel: 'Number of guests',
        reservationNote:
          'This is a reservation request. Our team will email you to confirm availability.',
        subjectLabel: 'Inquiry Type',
        subjectOptions: {
          reservation: 'Table Reservation',
          privateEvent: 'Private Event / Group',
          menuInquiry: 'Menu Question',
          other: 'Other Inquiry',
        },
        messageLabel: 'Message',
        messagePlaceholder: 'Share your preferred date, party size, or special request...',
        submitBtn: 'Send Message',
        submittingBtn: 'Sending...',
        successTitle: 'Message sent',
        successBody:
          'Thank you for your message. Our team will get back to you as soon as possible.',
        reservationSuccessTitle: 'Reservation request sent',
        reservationSuccessBody:
          'Your request has been sent. The restaurant will email you to confirm availability; your reservation is not confirmed until then.',
        activationRequired:
          'The form still needs activation. Check your inbox and click FormSubmit’s “Activate Form” link, then try again.',
        submissionFailed:
          'Your message could not be sent. Please try again or contact us by email.',
        sendAnother: 'Send another message',
        validation: {
          required: 'Please enter your name, email address, and message.',
          invalidEmail: 'Please enter a valid email address.',
          reservationRequired:
            'Please choose a date and time and enter at least one guest.',
        },
      },
    },
    footer: {
      tagline:
        'A unique culinary experience in Casablanca, uniting botanical elegance with warm gastronomy.',
      navigationTitle: 'Navigation',
      categoriesTitle: 'Our Menu',
      contactTitle: 'Location & Contact',
      followTitle: 'Social',
      rights: 'All rights reserved.',
      backToTop: 'Back to top',
      developedBy: 'Developed by',
    },
  },
  ...ADDITIONAL_TRANSLATIONS,
};
