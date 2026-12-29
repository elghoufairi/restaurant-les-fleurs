export type Language = 'fr' | 'en' | 'ar' | 'es' | 'de' | 'it';

export type MenuCategoryId =
  | 'all'
  | 'entrees'
  | 'poissons'
  | 'grillades'
  | 'marocain'
  | 'bistro'
  | 'omelettes'
  | 'desserts'
  | 'boissons';

export interface MenuCategory {
  id: Exclude<MenuCategoryId, 'all'>;
  labelFr: string;
  labelEn: string;
  subtitleFr: string;
  subtitleEn: string;
}

export interface Dish3DModelConfiguration {
  glb: string | null;
  usdz: string | null;
  enabled: boolean;
}

export interface MenuItem {
  id: string;
  category: Exclude<MenuCategoryId, 'all'>;
  groupFr: string;
  groupEn: string;
  nameFr: string;
  nameEn: string;
  priceMad: string | null;
  descriptionFr: string;
  descriptionEn: string;
  image: string;
  model3D: Dish3DModelConfiguration;
  badgeFr?: string;
  badgeEn?: string;
  isPlaceholder: boolean;
}

export interface SpecialityItem {
  id: string;
  titleFr: string;
  titleEn: string;
  subtitleFr: string;
  subtitleEn: string;
  descriptionFr: string;
  descriptionEn: string;
  priceMad: string;
  image: string;
  tagFr: string;
  tagEn: string;
}

export type GalleryCategoryId =
  | 'all'
  | 'interior'
  | 'food'
  | 'seafood'
  | 'grill'
  | 'atmosphere';

export interface GalleryItem {
  id: string;
  category: Exclude<GalleryCategoryId, 'all'>;
  titleFr: string;
  titleEn: string;
  captionFr: string;
  captionEn: string;
  image: string;
  video?: string;
  span?: 'tall' | 'wide' | 'normal';
}

export interface RestaurantConfig {
  name: string;
  cityFr: string;
  cityEn: string;
  addressFr: string;
  addressEn: string;
  phoneDisplay: string | null;
  administrationPhones: string[];
  email: string | null;
  whatsappNumber: string | null;
  emailPlaceholder: string | null;
  googleRating: number | null;
  googleReviewCount: number | null;
  hoursFr: string;
  hoursEn: string;
  googleMapsEmbedUrl: string | null;
  googleReviewsUrl: string;
  directionsUrl: string;
  instagramUrl: string | null;
  facebookUrl: string | null;
}
