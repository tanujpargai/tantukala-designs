export type CraftType =
  | 'Madhubani Painting'
  | 'Sujni Embroidery'
  | 'Kantha Needlework'
  | 'Rabari Mirrorwork'
  | 'Jat Cross-Stitch'
  | 'Bela Block Print'
  | 'Tussar Handloom'
  | 'Chanderi Weaving';

export interface ProductVariant {
  id: string;
  name: string;
  sku: string;
  priceOverride?: number;
  stock: number;
  colorName?: string;
  colorHex?: string;
  size?: string;
}

export interface Product {
  id: string;
  name: string;
  slug: string;
  sku: string;
  shortDescription: string;
  description: string;
  price: number;
  salePrice?: number;
  categoryId: string;
  categoryName: string;
  collectionId: string;
  collectionName: string;
  craftType: CraftType | string;
  regionProvenance: string;
  material: string;
  artisanNotes: string;
  dimensions: string;
  careInstructions: string;
  stock: number;
  isFeatured: boolean;
  isBestseller: boolean;
  isPublished: boolean;
  images: string[];
  videoUrl?: string;
  variants: ProductVariant[];
  createdAt: string;
}

export interface Category {
  id: string;
  name: string;
  slug: string;
  description: string;
  imageUrl: string;
  sortOrder: number;
}

export interface Collection {
  id: string;
  title: string;
  slug: string;
  subtitle: string;
  description: string;
  editorialStory: string;
  imageUrl: string;
  bannerUrl?: string;
  videoUrl?: string;
  isFeatured: boolean;
  sortOrder: number;
}

export interface CartItem {
  product: Product;
  variant?: ProductVariant;
  quantity: number;
  lineTotal: number;
}

export interface Address {
  fullName: string;
  phone: string;
  streetAddress: string;
  apartment?: string;
  city: string;
  state: string;
  pincode: string;
  country: string;
}

export type OrderStatus =
  | 'pending'
  | 'confirmed'
  | 'processing'
  | 'shipped'
  | 'delivered'
  | 'cancelled'
  | 'refunded';

export type PaymentStatus =
  | 'pending'
  | 'authorized'
  | 'captured'
  | 'failed'
  | 'refunded';

export interface OrderItem {
  id: string;
  productId: string;
  productName: string;
  productImage: string;
  variantId?: string;
  variantName?: string;
  price: number;
  quantity: number;
  lineTotal: number;
}

export interface Order {
  id: string;
  orderNumber: string;
  userId?: string;
  customerName: string;
  customerEmail: string;
  customerPhone: string;
  shippingAddress: Address;
  billingAddress?: Address;
  items: OrderItem[];
  subtotal: number;
  discountAmount: number;
  shippingFee: number;
  taxAmount: number;
  totalAmount: number;
  status: OrderStatus;
  paymentStatus: PaymentStatus;
  paymentMethod: string;
  razorpayOrderId?: string;
  razorpayPaymentId?: string;
  trackingNumber?: string;
  carrier?: string;
  notes?: string;
  createdAt: string;
  updatedAt: string;
}

export interface WholesaleEnquiry {
  id: string;
  businessName: string;
  contactPerson: string;
  email: string;
  phone: string;
  businessType: string;
  country: string;
  city: string;
  taxId?: string;
  estimatedQuantity: string;
  productInterests: string[];
  message: string;
  status: 'new' | 'contacted' | 'quoted' | 'in_progress' | 'closed';
  internalNotes?: string;
  createdAt: string;
}

export interface ContactInquiry {
  id: string;
  name: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
  status: 'new' | 'replied' | 'archived';
  internalNotes?: string;
  createdAt: string;
}

export interface Coupon {
  id: string;
  code: string;
  type: 'percent' | 'fixed';
  value: number;
  minOrderAmount: number;
  description: string;
  isActive: boolean;
}

export interface ArtisanStory {
  id: string;
  name: string;
  slug: string;
  craftSpecialty: string;
  villageRegion: string;
  state: string;
  experienceYears: number;
  bio: string;
  quote: string;
  portraitImage: string;
  workshopImage?: string;
  videoUrl?: string;
  isFeatured: boolean;
  sortOrder: number;
}

export interface JournalPost {
  id: string;
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  coverImage: string;
  author: string;
  readingTime: string;
  category: string;
  isPublished: boolean;
  publishedAt: string;
}

export interface HeroReel {
  id: string;
  label: string;
  tag: string;
  video: string;
  poster: string;
  caption: string;
  href: string;
}

export interface CompanionVideoCard {
  id: string;
  eyebrow: string;
  title: string;
  video: string;
  poster: string;
  href: string;
}

export interface ProvenanceHighlight {
  title: string;
  subtitle: string;
}

export interface SpotlightDoorway {
  id: string;
  eyebrow: string;
  title: string;
  description: string;
  image: string;
  video: string;
  buttonText: string;
  href: string;
}

export interface QuickDestination {
  id: string;
  label: string;
  desc: string;
  image: string;
  href: string;
}

export interface MacroDetailItem {
  id: string;
  label: string;
  detail: string;
  image: string;
}

export interface MaterialLibraryItem {
  id: string;
  name: string;
  origin: string;
  note: string;
  image: string;
}

export interface HomepageContent {
  // Full-bleed Atelier Gallery Hero
  heroVideo: string;
  heroPoster: string;
  eyebrow: string;
  heroHeadline: string;
  primaryCtaText: string;
  primaryCtaHref: string;

  // Horizontal Macro Material Studies Strip
  macroEyebrow: string;
  macroSummary: string;
  macroItems: MacroDetailItem[];

  // From the Atelier Section
  atelierEyebrow: string;
  atelierTitle: string;
  atelierDescription: string;
  atelierImage: string;
  atelierVideo: string;
  atelierCtaText: string;
  atelierCtaHref: string;

  // Private Viewing & Commissions Section
  viewingEyebrow: string;
  viewingTitle: string;
  viewingSubtitle: string;
  viewingPrimaryText: string;
  viewingPrimaryHref: string;
  viewingSecondaryText: string;
  viewingSecondaryHref: string;

  // Legacy fields retained for snapshot compatibility
  crestTitle?: string;
  crestSubtitle?: string;
  miniThumbnails?: string[];
  headlineLine1?: string;
  headlineLine2?: string;
  headlineAccent?: string;
  description?: string;
  secondaryCtaText?: string;
  secondaryCtaHref?: string;
  provenanceHighlights?: ProvenanceHighlight[];
  heroReels?: HeroReel[];
  companionReels?: CompanionVideoCard[];
  spotlightEyebrow?: string;
  spotlightQuote?: string;
  spotlightDoorways?: SpotlightDoorway[];
  quickDestinations?: QuickDestination[];
}

export interface CraftDiscipline {
  id: string;
  title: string;
  region: string;
  era: string;
  desc: string;
  materials: string;
  image: string;
  video: string;
  shopCategory: string;
  ctaLabel?: string;
}

export interface CraftProcessStep {
  id: string;
  number: string;
  title: string;
  subtitle: string;
  desc: string;
  details: string[];
  image: string;
  video: string;
}

export interface PatternArchiveItem {
  id: string;
  name: string;
  regionalOrigin: string;
  centuryOrigin: string;
  symbolism: string;
  pigmentRecipe: string;
  lineworkTechnique: string;
  quote: string;
  videoUrl: string;
  posterUrl: string;
}

export interface StoryPrinciple {
  number: string;
  title: string;
  description: string;
}

export interface StoryPageContent {
  eyebrow: string;
  title: string;
  subtitle: string;
  videoUrl: string;
  videoPoster: string;
  secondaryImage: string;
  ethosEyebrow: string;
  ethosTitle: string;
  paragraphs: string[];
  covenantEyebrow: string;
  covenantTitle: string;
  principles: StoryPrinciple[];
}

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
}

export interface SiteSettings {
  brandName: string;
  tagline: string;
  supportPhone: string;
  supportEmail: string;
  currency: string;
  currencySymbol: string;
  freeShippingThreshold: number;
  standardShippingRate: number;
  expressShippingRate: number;
  announcementActive: boolean;
  announcementText: string;
  announcementLink: string;
  footerBio?: string;
  workingHours?: string;
  studioLocations?: string[];
}
