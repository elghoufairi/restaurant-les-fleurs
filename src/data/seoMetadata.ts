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
  es: {
    title: 'Restaurante marroquí en Casablanca | Les Fleurs',
    description:
      'Restaurant Les Fleurs, en Avenue des FAR, Casablanca. Descubra la cocina marroquí y una carta mediterránea e internacional. Consulte el menú y cómo llegar.',
    locale: 'es_MA',
  },
  de: {
    title: 'Marokkanisches Restaurant in Casablanca | Les Fleurs',
    description:
      'Restaurant Les Fleurs an der Avenue des FAR in Casablanca. Entdecken Sie marokkanische Küche sowie mediterrane und internationale Gerichte. Speisekarte und Wegbeschreibung ansehen.',
    locale: 'de_MA',
  },
  it: {
    title: 'Ristorante marocchino a Casablanca | Les Fleurs',
    description:
      'Restaurant Les Fleurs, in Avenue des FAR a Casablanca. Scoprite la cucina marocchina e un menu mediterraneo e internazionale. Consultate il menu e le indicazioni.',
    locale: 'it_MA',
  },
  ar: {
    title: 'مطعم مغربي في الدار البيضاء | Les Fleurs',
    description:
      'مطعم Les Fleurs في شارع الجيش الملكي بالدار البيضاء، يقدم المأكولات المغربية وأطباقًا متوسطية وعالمية. اكتشفوا قائمة الطعام وطريقة الوصول.',
    locale: 'ar_MA',
  },
};
