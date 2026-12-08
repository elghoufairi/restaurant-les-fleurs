export type Language = 'fr' | 'en';

export type MenuCategoryId =
  | 'all'
  | 'entrees'
  | 'poissons'
  | 'grillades'
  | 'marocain'
  | 'bistro'
  | 'desserts'
  | 'petit_dejeuner'
  | 'boissons';

export interface MenuCategory {
  id: Exclude<MenuCategoryId, 'all'>;
  labelFr: string;
  labelEn: string;
  subtitleFr: string;
  subtitleEn: string;
}

export interface MenuItem {
  id: string;
  category: Exclude<MenuCategoryId, 'all'>;
  nameFr: string;
  nameEn: string;
  priceMad: string;
  descriptionFr: string;
  descriptionEn: string;
  image: string;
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
  span?: 'tall' | 'wide' | 'normal';
}

export interface RestaurantConfig {
  name: string;
  cityFr: string;
  cityEn: string;
  addressFr: string;
  addressEn: string;
  phoneDisplay: string | null;
  whatsappNumber: string | null;
  emailPlaceholder: string;
  hoursFr: string;
  hoursEn: string;
  googleMapsEmbedUrl: string | null;
  googleReviewsUrl: string;
  googleRating: number;
  googleReviewCount: number;
  directionsUrl: string;
  instagramUrl: string;
  facebookUrl: string;
}
