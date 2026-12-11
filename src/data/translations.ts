import type { Language } from '../types/restaurant';

interface ChefCardTranslation {
  title: string;
  specialty: string;
  description: string;
  imageAlt: string;
}

export interface TranslationSchema {
  nav: {
    home: string;
    story: string;
    menu: string;
    gallery: string;
    reviews: string;
    chefs: string;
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
    placeholderBannerTitle: string;
    placeholderBannerText: string;
    frenchLabel: string;
    englishLabel: string;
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
    prevImage: string;
    nextImage: string;
  };
  reviews: {
    eyebrow: string;
    title: string;
    subtitle: string;
    starsLabel: string;
    ratingLabel: string;
    ratingOutOf: string;
    reviewCountLabel: string;
    cardTitle: string;
    cardText: string;
    cta: string;
    directionsCta: string;
    addressLabel: string;
    snapshotNote: string;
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
    mapPlaceholderTitle: string;
    mapPlaceholderDesc: string;
    mapBadge: string;
  };
  contact: {
    eyebrow: string;
    title: string;
    subtitle: string;
    phoneLabel: string;
    phonePlaceholder: string;
    whatsappLabel: string;
    whatsappBtnActive: string;
    whatsappBtnPlaceholder: string;
    whatsappPlaceholderNote: string;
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
      sendAnother: string;
    };
  };
  reservation: {
    eyebrow: string;
    title: string;
    subtitle: string;
    dateLabel: string;
    timeLabel: string;
    guestsLabel: string;
    seatingLabel: string;
    seatingOptions: string[];
    nameLabel: string;
    phoneLabel: string;
    notesLabel: string;
    notesPlaceholder: string;
    confirmBtn: string;
    successTitle: string;
    successBody: string;
    closeBtn: string;
    guestWord: string;
    guestsWord: string;
  };
  footer: {
    tagline: string;
    navigationTitle: string;
    categoriesTitle: string;
    contactTitle: string;
    followTitle: string;
    rights: string;
    backToTop: string;
  };
}

export const TRANSLATIONS: Record<Language, TranslationSchema> = {
  fr: {
    nav: {
      home: 'Accueil',
      story: 'Notre Histoire',
      menu: 'Menu',
      gallery: 'Galerie',
      reviews: 'Avis',
      chefs: 'Nos chefs',
      contact: 'Contact',
      reserve: 'Réserver une table',
      openMenu: 'Ouvrir le menu de navigation',
      closeMenu: 'Fermer le menu de navigation',
    },
    hero: {
      eyebrow: 'Casablanca · Maroc',
      title: 'Restaurant Les Fleurs',
      tagline: 'Une expérience culinaire unique à Casablanca',
      subtitle: 'Découvrez une cuisine raffinée dans un cadre élégant et chaleureux.',
      ctaMenu: 'Découvrir notre menu',
      ctaReserve: 'Réserver une table',
      scrollLabel: 'Défiler pour explorer',
      interactiveHint: 'Fleur 3D interactive · Déplacez votre curseur',
    },
    about: {
      eyebrow: 'Art de Vivre & Gastronomie',
      title: 'Notre Histoire',
      leadQuote:
        "Bienvenue au Restaurant Les Fleurs, un lieu où la passion culinaire rencontre l'élégance. Nous vous invitons à découvrir une expérience gastronomique unique, dans une atmosphère chaleureuse et raffinée.",
      bodyPrimary:
        'Pensé comme un jardin d’hiver contemporain au cœur de Casablanca, notre établissement célèbre l’harmonie entre la fraîcheur botanique, les saveurs méditerranéennes et l’hospitalité marocaine.',
      bodySecondary:
        'Chaque détail — des compositions florales renouvelées aux arts de la table en grès ivoire et laiton doré — accompagne un moment suspendu, conçu pour vos déjeuners d’affaires, dîners intimes et célébrations.',
      pillarOneTitle: 'Savoir-Faire Culinaire',
      pillarOneText: 'Produits sélectionnés avec exigence et cuissons de précision.',
      pillarTwoTitle: 'Écrin Floral & Or',
      pillarTwoText: 'Une atmosphère feutrée mêlant noir profond, reflets dorés et fleurs fraîches.',
      pillarThreeTitle: 'Accueil Sur-Mesure',
      pillarThreeText: 'Un service attentif, discret et profondément chaleureux.',
      captionLeft: 'La grande salle — Avenue des FAR, Casablanca',
      captionRight: 'Terrasse & Gastronomie Les Fleurs',
    },
    menu: {
      eyebrow: 'Gastronomie & Saveurs',
      title: 'Notre Carte',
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
      placeholderBannerTitle: 'Carte officielle chargée',
      placeholderBannerText:
        'Tous les plats et boissons ci-dessous correspondent à votre carte officielle. Les tarifs restent indiqués en « — MAD » tant que la grille tarifaire exacte n’est pas fournie.',
      frenchLabel: 'FR',
      englishLabel: 'EN',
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
      prevImage: 'Image précédente',
      nextImage: 'Image suivante',
    },
    reviews: {
      eyebrow: 'Avis & Expériences',
      ratingLabel: 'Note Google',
      ratingOutOf: 'sur 5',
      reviewCountLabel: 'avis',
      directionsCta: 'Nous trouver',
      addressLabel: 'Adresse',
      snapshotNote: 'La note et le nombre d’avis peuvent évoluer. Consultez Google pour les données à jour.',
      imageAlt: 'Salle du Restaurant Les Fleurs à Casablanca',
      title: 'Les avis de nos visiteurs',
      subtitle:
        'Découvrez les expériences partagées sur Google et préparez votre prochaine visite.',
      starsLabel: 'Avis sur Google',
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
      mapPlaceholderTitle: 'Emplacement Google Maps vérifié à insérer',
      mapPlaceholderDesc:
        'Aucune coordonnée ou adresse exacte n’étant fournie dans le contexte du projet, cet espace préserve l’intégration pour votre lien Google Maps vérifié.',
      mapBadge: 'Casablanca · Carte prête pour intégration',
    },
    contact: {
      eyebrow: 'Conciergerie & Informations',
      title: 'Contact',
      subtitle:
        'Pour toute demande particulière, privatisation ou information complémentaire, notre équipe reste à votre écoute.',
      phoneLabel: 'Téléphone',
      phonePlaceholder: '+212 [Numéro de téléphone à compléter]',
      whatsappLabel: 'WhatsApp',
      whatsappBtnActive: 'Écrire sur WhatsApp',
      whatsappBtnPlaceholder: 'WhatsApp — Numéro à configurer',
      whatsappPlaceholderNote:
        'Le bouton WhatsApp s’activera automatiquement dès que le numéro officiel sera renseigné.',
      emailLabel: 'E-mail',
      directionsLabel: 'Itinéraire Google Maps',
      form: {
        title: 'Envoyer un message',
        nameLabel: 'Nom complet',
        namePlaceholder: 'Votre nom et prénom',
        emailLabel: 'Adresse e-mail',
        emailPlaceholder: 'vous@exemple.com',
        phoneLabel: 'Téléphone',
        phonePlaceholder: '+212 6 XX XX XX XX',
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
        successTitle: 'Message enregistré',
        successBody:
          'Merci pour votre message. Pour une confirmation immédiate, connectez le formulaire ou renseignez le numéro officiel du restaurant.',
        sendAnother: 'Envoyer un autre message',
      },
    },
    reservation: {
      eyebrow: 'Expérience Sur-Mesure',
      title: 'Réserver une table',
      subtitle: 'Préparez votre venue au Restaurant Les Fleurs à Casablanca.',
      dateLabel: 'Date souhaitée',
      timeLabel: 'Horaire',
      guestsLabel: 'Convives',
      seatingLabel: 'Espace préféré',
      seatingOptions: ['Salle Botanique', 'Salon Intime', 'Table Près des Arches'],
      nameLabel: 'Nom de la réservation',
      phoneLabel: 'Téléphone ou E-mail',
      notesLabel: 'Notes ou allergies (optionnel)',
      notesPlaceholder: 'Anniversaire, bouquet sur table, allergie alimentaire...',
      confirmBtn: 'Confirmer la demande',
      successTitle: 'Demande de réservation prête',
      successBody:
        'Votre demande a été enregistrée dans cette interface. Ajoutez le numéro WhatsApp ou l’API du restaurant pour automatiser l’envoi.',
      closeBtn: 'Fermer',
      guestWord: 'personne',
      guestsWord: 'personnes',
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
    },
  },
  en: {
    nav: {
      home: 'Home',
      story: 'Our Story',
      menu: 'Menu',
      gallery: 'Gallery',
      reviews: 'Reviews',
      chefs: 'Our Chefs',
      contact: 'Contact',
      reserve: 'Book a Table',
      openMenu: 'Open navigation menu',
      closeMenu: 'Close navigation menu',
    },
    hero: {
      eyebrow: 'Casablanca · Morocco',
      title: 'Restaurant Les Fleurs',
      tagline: 'A unique culinary experience in Casablanca',
      subtitle: 'Discover refined cuisine in an elegant and welcoming setting.',
      ctaMenu: 'Explore our menu',
      ctaReserve: 'Book a table',
      scrollLabel: 'Scroll to explore',
      interactiveHint: 'Interactive 3D blossom · Move your cursor',
    },
    about: {
      eyebrow: 'Art of Living & Gastronomy',
      title: 'Notre Histoire',
      leadQuote:
        'Welcome to Restaurant Les Fleurs, a sanctuary where culinary passion meets timeless elegance. We invite you to experience bespoke gastronomy in a warm and refined atmosphere.',
      bodyPrimary:
        'Conceived as a contemporary botanical conservatory in the heart of Casablanca, our dining room celebrates the harmony between floral poise, coastal freshness, and Moroccan hospitality.',
      bodySecondary:
        'Every detail — from fresh morning blossoms to ivory stoneware and brushed brass — frames an unhurried moment designed for intimate dinners, business luncheons, and memorable gatherings.',
      pillarOneTitle: 'Culinary Craft',
      pillarOneText: 'Thoughtfully sourced ingredients prepared with precision.',
      pillarTwoTitle: 'Floral & Gold Sanctuary',
      pillarTwoText: 'A serene palette of deep obsidian black, burnished gold, and fresh blooms.',
      pillarThreeTitle: 'Warm Hospitality',
      pillarThreeText: 'Attentive, discreet service tailored to every guest.',
      captionLeft: 'The Main Dining Hall — Avenue des FAR, Casablanca',
      captionRight: 'Terrace & Les Fleurs Gastronomy',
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
      placeholderBannerTitle: 'Official Menu Loaded',
      placeholderBannerText:
        'All dishes and beverages below reflect your official menu. Prices remain shown as “— MAD” placeholders until exact MAD pricing is provided.',
      frenchLabel: 'FR',
      englishLabel: 'EN',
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
      prevImage: 'Previous image',
      nextImage: 'Next image',
    },
    reviews: {
      eyebrow: 'Reviews & Experiences',
      ratingLabel: 'Google rating',
      ratingOutOf: 'out of 5',
      reviewCountLabel: 'reviews',
      directionsCta: 'Get directions',
      addressLabel: 'Address',
      snapshotNote: 'The rating and review count can change. Visit Google for the latest information.',
      imageAlt: 'Dining room at Restaurant Les Fleurs in Casablanca',
      title: 'Guest experiences',
      subtitle:
        'Explore the experiences shared on Google and plan your next visit.',
      starsLabel: 'Google reviews',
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
      mapPlaceholderTitle: 'Verified Google Maps Embed Slot',
      mapPlaceholderDesc:
        'Because no exact street address or coordinates were provided in the project context, this frame cleanly reserves space for your verified Google Maps embed.',
      mapBadge: 'Casablanca · Ready for verified map embed',
    },
    contact: {
      eyebrow: 'Concierge & Inquiries',
      title: 'Contact',
      subtitle:
        'For private dining, special requests, or menu inquiries, our team is delighted to assist you.',
      phoneLabel: 'Phone',
      phonePlaceholder: '+212 [Phone number placeholder]',
      whatsappLabel: 'WhatsApp',
      whatsappBtnActive: 'Message on WhatsApp',
      whatsappBtnPlaceholder: 'WhatsApp — Number to configure',
      whatsappPlaceholderNote:
        'The WhatsApp action activates automatically once an official restaurant number is configured.',
      emailLabel: 'Email',
      directionsLabel: 'Google Maps Directions',
      form: {
        title: 'Send a Message',
        nameLabel: 'Full Name',
        namePlaceholder: 'Your full name',
        emailLabel: 'Email Address',
        emailPlaceholder: 'you@example.com',
        phoneLabel: 'Phone',
        phonePlaceholder: '+212 6 XX XX XX XX',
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
        successTitle: 'Message Captured',
        successBody:
          'Thank you for reaching out. Connect a backend endpoint or official contact number to route live submissions.',
        sendAnother: 'Send another message',
      },
    },
    reservation: {
      eyebrow: 'Bespoke Dining',
      title: 'Book a Table',
      subtitle: 'Plan your evening at Restaurant Les Fleurs in Casablanca.',
      dateLabel: 'Preferred Date',
      timeLabel: 'Time',
      guestsLabel: 'Guests',
      seatingLabel: 'Seating Preference',
      seatingOptions: ['Botanical Dining Room', 'Intimate Lounge', 'Archway Table'],
      nameLabel: 'Guest Name',
      phoneLabel: 'Phone or Email',
      notesLabel: 'Special Requests (optional)',
      notesPlaceholder: 'Celebration, floral arrangement, dietary notes...',
      confirmBtn: 'Confirm Request',
      successTitle: 'Reservation Request Prepared',
      successBody:
        'Your table preferences have been recorded in this preview. Connect your booking backend or WhatsApp number for live confirmations.',
      closeBtn: 'Close',
      guestWord: 'guest',
      guestsWord: 'guests',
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
    },
  },
};
