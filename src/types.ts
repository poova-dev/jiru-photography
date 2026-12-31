export type CategoryKey =
  | 'wedding-photography'
  | 'wedding-films'
  | 'pre-post-wedding'
  | 'newborn'
  | 'maternity';

export interface MediaPhoto {
  id: string;
  url: string;
  caption?: string;
  sizeMB?: number;
  uploadedAt?: string;
}

export interface ClientAlbum {
  id: string;
  category: 'wedding-photography' | 'pre-post-wedding';
  coupleName: string;
  eventTitle: string;
  location: string;
  date: string;
  coverUrl: string;
  description: string;
  photos: MediaPhoto[];
}

export interface WeddingFilm {
  id: string;
  title: string;
  coupleName: string;
  location: string;
  duration: string;
  thumbnailUrl: string;
  videoUrl: string;
  sizeMB: number;
  description: string;
}

export interface PackageItem {
  id: string;
  name: string;
  tagline: string;
  price: string;
  featured?: boolean;
  features: string[];
}

export interface ServiceItem {
  id: string;
  categoryKey: CategoryKey;
  title: string;
  subtitle: string;
  description: string;
}

export interface TestimonialItem {
  id: string;
  couple: string;
  location: string;
  quote: string;
  avatarUrl: string;
  rating: number;
}

export interface HeroSlide {
  id: string;
  imageUrl: string;
  eyebrow: string;
  headline: string;
  subtext: string;
  sizeMB?: number;
}

export interface ContactInfo {
  studioName: string;
  tagline: string;
  phone: string;
  whatsapp: string;
  email: string;
  instagramHandle: string;
  instagramUrl: string;
  websiteUrl: string;
  address: string;
}

export interface AboutInfo {
  eyebrow: string;
  headline: string;
  description: string;
  imageUrl: string;
  stats: { value: string; label: string }[];
}

export interface SiteData {
  logoUrl: string | null;
  maternityIconUrl?: string;
  deliverablesVideoUrl?: string;
  qualityVideoUrl?: string;
  heroSlides: HeroSlide[];
  services: ServiceItem[];
  albums: ClientAlbum[];
  films: WeddingFilm[];
  newbornGallery: MediaPhoto[];
  maternityGallery: MediaPhoto[];
  packages: PackageItem[];
  about: AboutInfo;
  testimonials: TestimonialItem[];
  contact: ContactInfo;
}

export const LIMITS = {
  MAX_IMAGE_MB: 10,
  MAX_VIDEO_MB: 100,
  MAX_WEDDING_CLIENTS: 10,
  MAX_PREPOST_CLIENTS: 10,
  MAX_IMAGES_PER_CLIENT: 50,
  MAX_FILMS: 5,
  MAX_NEWBORN_IMAGES: 50,
  MAX_MATERNITY_IMAGES: 50,
  MAX_HERO_SLIDES: 5,
} as const;
