import type { Language } from '../types/restaurant';

export const SEO_METADATA: Record<Language, { title: string; description: string; locale: string }> = {
  fr: {
    title: 'Restaurant Les Fleurs à Casablanca | Cuisine marocaine',
    description:
      'Restaurant Les Fleurs à Casablanca, avenue des FAR : cuisine marocaine, tajines, couscous, grillades et poissons. Consultez la carte et préparez votre visite.',
    locale: 'fr_MA',
  },
  en: {
    title: 'Restaurant Les Fleurs in Casablanca | Moroccan Cuisine',
    description:
      'Restaurant Les Fleurs in Casablanca, on Avenue des FAR: Moroccan cuisine, tagines, couscous, grilled dishes and seafood. Explore the menu before your visit.',
    locale: 'en_MA',
  },
  es: {
    title: 'Restaurante Les Fleurs en Casablanca | Cocina marroquí',
    description:
      'Restaurant Les Fleurs, en Casablanca (Avenue des FAR): cocina marroquí, tajines, cuscús, parrilla y pescado. Consulte la carta antes de su visita.',
    locale: 'es_MA',
  },
  de: {
    title: 'Restaurant Les Fleurs in Casablanca | Marokkanische Küche',
    description:
      'Restaurant Les Fleurs in Casablanca, an der Avenue des FAR: marokkanische Küche, Tajines, Couscous, Grillgerichte und Fisch. Speisekarte ansehen.',
    locale: 'de_MA',
  },
  it: {
    title: 'Ristorante Les Fleurs a Casablanca | Cucina marocchina',
    description:
      'Ristorante Les Fleurs a Casablanca, in Avenue des FAR: cucina marocchina, tajine, couscous, grigliate e pesce. Scoprite il menu prima della visita.',
    locale: 'it_MA',
  },
  ar: {
    title: 'مطعم Les Fleurs في الدار البيضاء | مطبخ مغربي',
    description:
      'مطعم Les Fleurs في الدار البيضاء، بشارع الجيش الملكي: أطباق مغربية وطواجن وكسكس ومشاوي وأسماك. اكتشفوا القائمة قبل زيارتكم.',
    locale: 'ar_MA',
  },
};
