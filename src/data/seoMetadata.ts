import type { Language } from '../types/restaurant';

export const SEO_METADATA: Record<Language, { title: string; description: string; locale: string }> = {
  fr: {
    title: 'Restaurant marocain à Casablanca | Les Fleurs',
    description:
      'Restaurant Les Fleurs, avenue des FAR à Casablanca : cuisine marocaine et carte méditerranéenne et internationale. Consultez la carte et l’itinéraire.',
    locale: 'fr_MA',
  },
  en: {
    title: 'Moroccan Restaurant in Casablanca | Les Fleurs',
    description:
      'Restaurant Les Fleurs on Avenue des FAR in Casablanca. Discover Moroccan cuisine alongside Mediterranean and international options. View the menu and directions.',
    locale: 'en_MA',
  },
};
