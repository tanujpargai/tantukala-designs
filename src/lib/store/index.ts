import {
  Product,
  Category,
  Collection,
  Order,
  OrderStatus,
  WholesaleEnquiry,
  ContactInquiry,
  Coupon,
  ArtisanStory,
  JournalPost,
  SiteSettings,
  HomepageContent,
  CraftDiscipline,
  CraftProcessStep,
  PatternArchiveItem,
  StoryPageContent,
  FAQItem,
  MaterialLibraryItem,
} from '@/types';
import {
  initialCategories,
  initialCollections,
  initialProducts,
  initialArtisans,
  initialJournalPosts,
  initialSiteSettings,
  initialHomepageContent,
  initialCraftDisciplines,
  initialCraftProcessSteps,
  initialPatternArchive,
  initialStoryContent,
  initialFaqs,
  initialCoupons,
  initialContactInquiries,
  initialMaterialLibrary,
} from '../data/initialData';

// Initial sample orders so the Admin dashboard is immediately rich and informative
const initialOrders: Order[] = [
  {
    id: 'ord-101',
    orderNumber: 'TK-2026-9481',
    customerName: 'Ananya Deshmukh',
    customerEmail: 'ananya.d@heritage.in',
    customerPhone: '+91 98201 44552',
    shippingAddress: {
      fullName: 'Ananya Deshmukh',
      phone: '+91 98201 44552',
      streetAddress: 'Flat 402, Samudra Towers, Worli Sea Face',
      city: 'Mumbai',
      state: 'Maharashtra',
      pincode: '400018',
      country: 'India',
    },
    items: [
      {
        id: 'item-101-1',
        productId: 'prod-005',
        productName: 'Gaja-Kamal Hand-Painted Tussar Silk Saree',
        productImage: '/media/p/saree-1.jpg',
        variantName: 'Oat Cream & Rose Lotus',
        price: 16200,
        quantity: 1,
        lineTotal: 16200,
      },
      {
        id: 'item-101-2',
        productId: 'prod-007',
        productName: 'Hand-Painted Bamboo Winnowing Platter (Soop Wall Art)',
        productImage: '/media/p/sikki-1.jpg',
        price: 3250,
        quantity: 1,
        lineTotal: 3250,
      },
    ],
    subtotal: 19450,
    discountAmount: 1945,
    shippingFee: 0,
    taxAmount: 0,
    totalAmount: 17505,
    status: 'delivered',
    paymentStatus: 'captured',
    paymentMethod: 'Razorpay UPI (Axis Bank)',
    razorpayOrderId: 'order_Otk98172hsa',
    razorpayPaymentId: 'pay_Plo89127391',
    trackingNumber: 'DTDC-IND-8912304',
    carrier: 'DTDC Express Air',
    createdAt: '2026-10-28T14:32:00Z',
    updatedAt: '2026-10-31T11:20:00Z',
  },
  {
    id: 'ord-102',
    orderNumber: 'TK-2026-9532',
    customerName: 'Vikramaditya Roy',
    customerEmail: 'v.roy@archstudio.org',
    customerPhone: '+91 98110 33819',
    shippingAddress: {
      fullName: 'Vikramaditya Roy',
      phone: '+91 98110 33819',
      streetAddress: 'Villa 14, Magnolia Enclave, Golf Course Road',
      city: 'Gurugram',
      state: 'Haryana',
      pincode: '122002',
      country: 'India',
    },
    items: [
      {
        id: 'item-102-1',
        productId: 'prod-001',
        productName: 'Vriksha & Twin Parrots Hand-Painted Linen-Silk Stole',
        productImage: '/media/p/bird-stole-1.jpg',
        variantName: 'Archival Muslin Gift Box',
        price: 6400,
        quantity: 1,
        lineTotal: 6400,
      },
    ],
    subtotal: 6400,
    discountAmount: 0,
    shippingFee: 0,
    taxAmount: 0,
    totalAmount: 6400,
    status: 'processing',
    paymentStatus: 'captured',
    paymentMethod: 'Razorpay NetBanking (HDFC)',
    razorpayOrderId: 'order_Otk98199xyz',
    razorpayPaymentId: 'pay_Plo89199201',
    trackingNumber: 'BLUEDART-8819230',
    carrier: 'BlueDart Surface Heavy',
    createdAt: '2026-11-02T09:15:00Z',
    updatedAt: '2026-11-03T10:00:00Z',
  },
  {
    id: 'ord-103',
    orderNumber: 'TK-2026-9601',
    customerName: 'Meera Sengupta',
    customerEmail: 'meera.s@kolkatart.com',
    customerPhone: '+91 94330 87112',
    shippingAddress: {
      fullName: 'Meera Sengupta',
      phone: '+91 94330 87112',
      streetAddress: '72B, Southern Avenue, Lake Area',
      city: 'Kolkata',
      state: 'West Bengal',
      pincode: '700029',
      country: 'India',
    },
    items: [
      {
        id: 'item-103-1',
        productId: 'prod-002',
        productName: 'Jharokha Parakeet & Banyan Dome Silk Stole',
        productImage: '/media/p/birdcage-1.jpg',
        price: 6450,
        quantity: 1,
        lineTotal: 6450,
      },
    ],
    subtotal: 6450,
    discountAmount: 500,
    shippingFee: 0,
    taxAmount: 0,
    totalAmount: 5950,
    status: 'confirmed',
    paymentStatus: 'captured',
    paymentMethod: 'Razorpay Cards (Visa Signature)',
    razorpayOrderId: 'order_Otk98201abc',
    razorpayPaymentId: 'pay_Plo89201332',
    createdAt: '2026-11-04T16:45:00Z',
    updatedAt: '2026-11-04T16:45:00Z',
  },
];

const initialWholesale: WholesaleEnquiry[] = [
  {
    id: 'wh-101',
    businessName: 'Virasat Luxury Concept Boutique',
    contactPerson: 'Sanjana Mehra',
    email: 'sanjana@virasatcrafts.com',
    phone: '+91 98102 77811',
    businessType: 'Retail Boutique / Gallery',
    country: 'India',
    city: 'New Delhi & Jaipur',
    taxId: '07AAACV9812K1Z9',
    estimatedQuantity: '50 - 100 units/quarter',
    productInterests: ['Madhubani Art Panels', 'Heritage Handloom Sarees', 'Artisanal Dupattas & Stoles'],
    message:
      'We operate two luxury design concept boutiques in Delhi (Mehrauli) and Jaipur (C-Scheme). We wish to curate an exclusive seasonal capsule of Tantukala hand-painted Mithila stoles and Gaja-Kamal silk sarees for our upcoming bridal salon exhibition.',
    status: 'quoted',
    internalNotes: 'Sent sample catalogue and wholesale pricing tier B on Nov 2. Follow-up scheduled with founder next week.',
    createdAt: '2026-10-29T15:20:00Z',
  },
  {
    id: 'wh-102',
    businessName: 'Aura Home & Living Pte Ltd',
    contactPerson: 'Rachel Tan',
    email: 'rachel@aurahome.sg',
    phone: '+65 6789 2201',
    businessType: 'Interior Design Firm & Concept Store',
    country: 'Singapore',
    city: 'Singapore',
    taxId: 'UEN201809182A',
    estimatedQuantity: '100 - 250 units',
    productInterests: ['Living & Interior Craft', 'Hand-Painted Bamboo Soop', 'Folk Fauna Coaster Sets'],
    message:
      'Seeking artisanal hand-painted bamboo wall platters and wooden coaster sets for a hospitality boutique hotel project in Sentosa, Singapore. Need custom color palettes in clay, moss, and oat cream.',
    status: 'new',
    internalNotes: 'New international enquiry. Review export shipping terms and MOQ.',
    createdAt: '2026-11-03T11:10:00Z',
  },
];

const STORAGE_KEYS = {
  PRODUCTS: 'tantukala_products_v5',
  CATEGORIES: 'tantukala_categories_v5',
  COLLECTIONS: 'tantukala_collections_v5',
  ORDERS: 'tantukala_orders_v5',
  WHOLESALE: 'tantukala_wholesale_v5',
  INQUIRIES: 'tantukala_inquiries_v5',
  COUPONS: 'tantukala_coupons_v5',
  ARTISANS: 'tantukala_artisans_v5',
  JOURNAL: 'tantukala_journal_v5',
  HOMEPAGE: 'tantukala_homepage_v6',
  CRAFT_DISCIPLINES: 'tantukala_craft_disciplines_v5',
  MATERIAL_LIBRARY: 'tantukala_material_library_v5',
  CRAFT_STEPS: 'tantukala_craft_steps_v5',
  PATTERNS: 'tantukala_patterns_v5',
  STORY: 'tantukala_story_v6',
  FAQS: 'tantukala_faqs_v5',
  SETTINGS: 'tantukala_settings_v5',
  SUBSCRIBERS: 'tantukala_subscribers_v5',
};

function notifyStoreUpdate() {
  if (typeof window !== 'undefined') {
    window.dispatchEvent(new Event('tantukala-store-updated'));
  }
}

// Safe helper to read from localStorage or return fallback
function getStored<T>(key: string, fallback: T): T {
  if (typeof window === 'undefined') return fallback;
  try {
    const item = window.localStorage.getItem(key);
    if (!item) {
      window.localStorage.setItem(key, JSON.stringify(fallback));
      return fallback;
    }
    return JSON.parse(item) as T;
  } catch (err) {
    console.error(`Error reading ${key} from storage:`, err);
    return fallback;
  }
}

// Safe helper to write to localStorage
function setStored<T>(key: string, val: T): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(key, JSON.stringify(val));
    notifyStoreUpdate();
  } catch (err) {
    console.error(`Error writing ${key} to storage:`, err);
  }
}

// Memory cache for SSR/Server routes
let serverProducts = [...initialProducts];
let serverCategories = [...initialCategories];
let serverCollections = [...initialCollections];
let serverOrders = [...initialOrders];
let serverWholesale = [...initialWholesale];
let serverInquiries = [...initialContactInquiries];
let serverCoupons = [...initialCoupons];
let serverArtisans = [...initialArtisans];
let serverJournal = [...initialJournalPosts];
let serverHomepage = { ...initialHomepageContent };
let serverCraftDisciplines = [...initialCraftDisciplines];
let serverMaterialLibrary = [...initialMaterialLibrary];
let serverCraftSteps = [...initialCraftProcessSteps];
let serverPatterns = [...initialPatternArchive];
let serverStory = { ...initialStoryContent };
let serverFaqs = [...initialFaqs];
let serverSubscribers: string[] = ['care@tantukaladesigns.com', 'collector@mithila.art'];
let serverSettings = { ...initialSiteSettings };

export const store = {
  // ==========================================
  // 1. PRODUCTS
  // ==========================================
  getProducts: (): Product[] => {
    return getStored<Product[]>(STORAGE_KEYS.PRODUCTS, serverProducts);
  },

  getProductBySlug: (slug: string): Product | undefined => {
    return store.getProducts().find((p) => p.slug === slug);
  },

  getProductById: (id: string): Product | undefined => {
    return store.getProducts().find((p) => p.id === id);
  },

  createProduct: (productData: Omit<Product, 'id' | 'createdAt'>): Product => {
    const prods = store.getProducts();
    const newProduct: Product = {
      ...productData,
      id: `prod-${Date.now()}`,
      createdAt: new Date().toISOString(),
    };
    const updated = [newProduct, ...prods];
    setStored(STORAGE_KEYS.PRODUCTS, updated);
    serverProducts = updated;
    return newProduct;
  },

  updateProduct: (id: string, updates: Partial<Product>): Product | null => {
    const prods = store.getProducts();
    const index = prods.findIndex((p) => p.id === id);
    if (index === -1) return null;

    const updatedProduct = { ...prods[index], ...updates };
    prods[index] = updatedProduct;
    setStored(STORAGE_KEYS.PRODUCTS, prods);
    serverProducts = prods;
    return updatedProduct;
  },

  deleteProduct: (id: string): boolean => {
    const prods = store.getProducts();
    const filtered = prods.filter((p) => p.id !== id);
    setStored(STORAGE_KEYS.PRODUCTS, filtered);
    serverProducts = filtered;
    return true;
  },

  // ==========================================
  // 2. CATEGORIES
  // ==========================================
  getCategories: (): Category[] => {
    return getStored<Category[]>(STORAGE_KEYS.CATEGORIES, serverCategories);
  },

  createCategory: (data: Omit<Category, 'id'>): Category => {
    const cats = store.getCategories();
    const newCat: Category = {
      ...data,
      id: `cat-${Date.now()}`,
    };
    const updated = [...cats, newCat];
    setStored(STORAGE_KEYS.CATEGORIES, updated);
    serverCategories = updated;
    return newCat;
  },

  updateCategory: (id: string, updates: Partial<Category>): Category | null => {
    const cats = store.getCategories();
    const idx = cats.findIndex((c) => c.id === id);
    if (idx === -1) return null;
    const updatedCat = { ...cats[idx], ...updates };
    cats[idx] = updatedCat;
    setStored(STORAGE_KEYS.CATEGORIES, cats);
    serverCategories = cats;
    return updatedCat;
  },

  deleteCategory: (id: string): boolean => {
    const cats = store.getCategories().filter((c) => c.id !== id);
    setStored(STORAGE_KEYS.CATEGORIES, cats);
    serverCategories = cats;
    return true;
  },

  // ==========================================
  // 3. COLLECTIONS
  // ==========================================
  getCollections: (): Collection[] => {
    return getStored<Collection[]>(STORAGE_KEYS.COLLECTIONS, serverCollections);
  },

  getCollectionBySlug: (slug: string): Collection | undefined => {
    return store.getCollections().find((c) => c.slug === slug);
  },

  createCollection: (data: Omit<Collection, 'id'>): Collection => {
    const cols = store.getCollections();
    const newCol: Collection = {
      ...data,
      id: `col-${Date.now()}`,
    };
    const updated = [...cols, newCol];
    setStored(STORAGE_KEYS.COLLECTIONS, updated);
    serverCollections = updated;
    return newCol;
  },

  updateCollection: (id: string, updates: Partial<Collection>): Collection | null => {
    const cols = store.getCollections();
    const idx = cols.findIndex((c) => c.id === id);
    if (idx === -1) return null;
    const updatedCol = { ...cols[idx], ...updates };
    cols[idx] = updatedCol;
    setStored(STORAGE_KEYS.COLLECTIONS, cols);
    serverCollections = cols;
    return updatedCol;
  },

  deleteCollection: (id: string): boolean => {
    const cols = store.getCollections().filter((c) => c.id !== id);
    setStored(STORAGE_KEYS.COLLECTIONS, cols);
    serverCollections = cols;
    return true;
  },

  // ==========================================
  // 4. ORDERS
  // ==========================================
  getOrders: (): Order[] => {
    return getStored<Order[]>(STORAGE_KEYS.ORDERS, serverOrders);
  },

  getOrderById: (id: string): Order | undefined => {
    return store.getOrders().find((o) => o.id === id);
  },

  getOrderByNumber: (orderNumber: string): Order | undefined => {
    return store.getOrders().find((o) => o.orderNumber.toUpperCase() === orderNumber.toUpperCase());
  },

  createOrder: (orderData: Omit<Order, 'id' | 'orderNumber' | 'createdAt' | 'updatedAt'>): Order => {
    const orders = store.getOrders();
    const randomSuffix = Math.floor(1000 + Math.random() * 9000);
    const newOrder: Order = {
      ...orderData,
      id: `ord-${Date.now()}`,
      orderNumber: `TK-2026-${randomSuffix}`,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    const updated = [newOrder, ...orders];
    setStored(STORAGE_KEYS.ORDERS, updated);
    serverOrders = updated;

    // Deduct inventory
    const prods = store.getProducts();
    newOrder.items.forEach((item) => {
      const p = prods.find((prod) => prod.id === item.productId);
      if (p) {
        p.stock = Math.max(0, p.stock - item.quantity);
      }
    });
    setStored(STORAGE_KEYS.PRODUCTS, prods);
    serverProducts = prods;

    return newOrder;
  },

  updateOrderStatus: (
    id: string,
    status: OrderStatus,
    tracking?: { carrier?: string; trackingNumber?: string }
  ): Order | null => {
    const orders = store.getOrders();
    const index = orders.findIndex((o) => o.id === id);
    if (index === -1) return null;

    const updatedOrder: Order = {
      ...orders[index],
      status,
      ...(tracking?.carrier ? { carrier: tracking.carrier } : {}),
      ...(tracking?.trackingNumber ? { trackingNumber: tracking.trackingNumber } : {}),
      updatedAt: new Date().toISOString(),
    };
    orders[index] = updatedOrder;
    setStored(STORAGE_KEYS.ORDERS, orders);
    serverOrders = orders;
    return updatedOrder;
  },

  deleteOrder: (id: string): boolean => {
    const orders = store.getOrders().filter((o) => o.id !== id);
    setStored(STORAGE_KEYS.ORDERS, orders);
    serverOrders = orders;
    return true;
  },

  // ==========================================
  // 5. COUPONS & PROMOTIONS
  // ==========================================
  getCoupons: (): Coupon[] => {
    return getStored<Coupon[]>(STORAGE_KEYS.COUPONS, serverCoupons);
  },

  createCoupon: (data: Omit<Coupon, 'id'>): Coupon => {
    const list = store.getCoupons();
    const newCoupon: Coupon = {
      ...data,
      code: data.code.trim().toUpperCase(),
      id: `coup-${Date.now()}`,
    };
    const updated = [newCoupon, ...list];
    setStored(STORAGE_KEYS.COUPONS, updated);
    serverCoupons = updated;
    return newCoupon;
  },

  updateCoupon: (id: string, updates: Partial<Coupon>): Coupon | null => {
    const list = store.getCoupons();
    const idx = list.findIndex((c) => c.id === id);
    if (idx === -1) return null;
    const updated = {
      ...list[idx],
      ...updates,
      ...(updates.code ? { code: updates.code.trim().toUpperCase() } : {}),
    };
    list[idx] = updated;
    setStored(STORAGE_KEYS.COUPONS, list);
    serverCoupons = list;
    return updated;
  },

  deleteCoupon: (id: string): boolean => {
    const list = store.getCoupons().filter((c) => c.id !== id);
    setStored(STORAGE_KEYS.COUPONS, list);
    serverCoupons = list;
    return true;
  },

  // ==========================================
  // 6. WHOLESALE & CUSTOM ENQUIRIES
  // ==========================================
  getWholesaleEnquiries: (): WholesaleEnquiry[] => {
    return getStored<WholesaleEnquiry[]>(STORAGE_KEYS.WHOLESALE, serverWholesale);
  },

  createWholesaleEnquiry: (data: Omit<WholesaleEnquiry, 'id' | 'status' | 'createdAt'>): WholesaleEnquiry => {
    const enquiries = store.getWholesaleEnquiries();
    const newEnquiry: WholesaleEnquiry = {
      ...data,
      id: `wh-${Date.now()}`,
      status: 'new',
      createdAt: new Date().toISOString(),
    };
    const updated = [newEnquiry, ...enquiries];
    setStored(STORAGE_KEYS.WHOLESALE, updated);
    serverWholesale = updated;
    return newEnquiry;
  },

  updateWholesaleStatus: (
    id: string,
    status: WholesaleEnquiry['status'],
    internalNotes?: string
  ): WholesaleEnquiry | null => {
    const enquiries = store.getWholesaleEnquiries();
    const index = enquiries.findIndex((e) => e.id === id);
    if (index === -1) return null;

    const updated = {
      ...enquiries[index],
      status,
      ...(internalNotes !== undefined ? { internalNotes } : {}),
    };
    enquiries[index] = updated;
    setStored(STORAGE_KEYS.WHOLESALE, enquiries);
    serverWholesale = enquiries;
    return updated;
  },

  deleteWholesaleEnquiry: (id: string): boolean => {
    const list = store.getWholesaleEnquiries().filter((e) => e.id !== id);
    setStored(STORAGE_KEYS.WHOLESALE, list);
    serverWholesale = list;
    return true;
  },

  // ==========================================
  // 7. CUSTOMER CONTACT INQUIRIES
  // ==========================================
  getContactInquiries: (): ContactInquiry[] => {
    return getStored<ContactInquiry[]>(STORAGE_KEYS.INQUIRIES, serverInquiries);
  },

  createContactInquiry: (data: Omit<ContactInquiry, 'id' | 'status' | 'createdAt'>): ContactInquiry => {
    const list = store.getContactInquiries();
    const newInq: ContactInquiry = {
      ...data,
      id: `inq-${Date.now()}`,
      status: 'new',
      createdAt: new Date().toISOString(),
    };
    const updated = [newInq, ...list];
    setStored(STORAGE_KEYS.INQUIRIES, updated);
    serverInquiries = updated;
    return newInq;
  },

  updateContactInquiryStatus: (
    id: string,
    status: ContactInquiry['status'],
    internalNotes?: string
  ): ContactInquiry | null => {
    const list = store.getContactInquiries();
    const idx = list.findIndex((i) => i.id === id);
    if (idx === -1) return null;
    const updated = {
      ...list[idx],
      status,
      ...(internalNotes !== undefined ? { internalNotes } : {}),
    };
    list[idx] = updated;
    setStored(STORAGE_KEYS.INQUIRIES, list);
    serverInquiries = list;
    return updated;
  },

  deleteContactInquiry: (id: string): boolean => {
    const list = store.getContactInquiries().filter((i) => i.id !== id);
    setStored(STORAGE_KEYS.INQUIRIES, list);
    serverInquiries = list;
    return true;
  },

  // ==========================================
  // 8. NEWSLETTER SUBSCRIBERS
  // ==========================================
  subscribeNewsletter: (email: string): { success: boolean; message: string } => {
    const cleanEmail = email.trim().toLowerCase();
    const list = getStored<string[]>(STORAGE_KEYS.SUBSCRIBERS, serverSubscribers);
    if (list.includes(cleanEmail)) {
      return { success: true, message: 'You are already subscribed to the Tantukala Artisan Chronicle.' };
    }
    const updated = [...list, cleanEmail];
    setStored(STORAGE_KEYS.SUBSCRIBERS, updated);
    serverSubscribers = updated;
    return { success: true, message: 'Thank you for joining our circle of textile connoisseurs.' };
  },

  getSubscribers: (): string[] => {
    return getStored<string[]>(STORAGE_KEYS.SUBSCRIBERS, serverSubscribers);
  },

  removeSubscriber: (email: string): boolean => {
    const list = store.getSubscribers().filter((e) => e !== email);
    setStored(STORAGE_KEYS.SUBSCRIBERS, list);
    serverSubscribers = list;
    return true;
  },

  // ==========================================
  // 9. ARTISANS
  // ==========================================
  getArtisans: (): ArtisanStory[] => {
    return getStored<ArtisanStory[]>(STORAGE_KEYS.ARTISANS, serverArtisans);
  },

  getArtisanBySlug: (slug: string): ArtisanStory | undefined => {
    return store.getArtisans().find((a) => a.slug === slug);
  },

  createArtisan: (data: Omit<ArtisanStory, 'id'>): ArtisanStory => {
    const list = store.getArtisans();
    const newArtisan: ArtisanStory = {
      ...data,
      id: `art-${Date.now()}`,
    };
    const updated = [...list, newArtisan];
    setStored(STORAGE_KEYS.ARTISANS, updated);
    serverArtisans = updated;
    return newArtisan;
  },

  updateArtisan: (id: string, updates: Partial<ArtisanStory>): ArtisanStory | null => {
    const list = store.getArtisans();
    const idx = list.findIndex((a) => a.id === id);
    if (idx === -1) return null;
    const updated = { ...list[idx], ...updates };
    list[idx] = updated;
    setStored(STORAGE_KEYS.ARTISANS, list);
    serverArtisans = list;
    return updated;
  },

  deleteArtisan: (id: string): boolean => {
    const list = store.getArtisans().filter((a) => a.id !== id);
    setStored(STORAGE_KEYS.ARTISANS, list);
    serverArtisans = list;
    return true;
  },

  // ==========================================
  // 10. JOURNAL POSTS
  // ==========================================
  getJournalPosts: (): JournalPost[] => {
    return getStored<JournalPost[]>(STORAGE_KEYS.JOURNAL, serverJournal);
  },

  getJournalBySlug: (slug: string): JournalPost | undefined => {
    return store.getJournalPosts().find((p) => p.slug === slug);
  },

  createJournalPost: (data: Omit<JournalPost, 'id' | 'publishedAt'>): JournalPost => {
    const list = store.getJournalPosts();
    const newPost: JournalPost = {
      ...data,
      id: `post-${Date.now()}`,
      publishedAt: new Date().toISOString(),
    };
    const updated = [newPost, ...list];
    setStored(STORAGE_KEYS.JOURNAL, updated);
    serverJournal = updated;
    return newPost;
  },

  updateJournalPost: (id: string, updates: Partial<JournalPost>): JournalPost | null => {
    const list = store.getJournalPosts();
    const idx = list.findIndex((p) => p.id === id);
    if (idx === -1) return null;
    const updated = { ...list[idx], ...updates };
    list[idx] = updated;
    setStored(STORAGE_KEYS.JOURNAL, list);
    serverJournal = list;
    return updated;
  },

  deleteJournalPost: (id: string): boolean => {
    const list = store.getJournalPosts().filter((p) => p.id !== id);
    setStored(STORAGE_KEYS.JOURNAL, list);
    serverJournal = list;
    return true;
  },

  // ==========================================
  // 11. HOMEPAGE, CRAFT, MATERIAL LIBRARY, PATTERNS, STORY & FAQS CMS
  // ==========================================
  getHomepageContent: (): HomepageContent => {
    const stored = getStored<HomepageContent>(STORAGE_KEYS.HOMEPAGE, serverHomepage);
    return { ...initialHomepageContent, ...stored };
  },

  updateHomepageContent: (updates: Partial<HomepageContent>): HomepageContent => {
    const current = store.getHomepageContent();
    const updated = { ...current, ...updates };
    setStored(STORAGE_KEYS.HOMEPAGE, updated);
    serverHomepage = updated;
    return updated;
  },

  getCraftDisciplines: (): CraftDiscipline[] => {
    return getStored<CraftDiscipline[]>(STORAGE_KEYS.CRAFT_DISCIPLINES, serverCraftDisciplines);
  },

  saveCraftDisciplines: (list: CraftDiscipline[]): CraftDiscipline[] => {
    setStored(STORAGE_KEYS.CRAFT_DISCIPLINES, list);
    serverCraftDisciplines = list;
    return list;
  },

  getMaterialLibrary: (): MaterialLibraryItem[] => {
    return getStored<MaterialLibraryItem[]>(STORAGE_KEYS.MATERIAL_LIBRARY, serverMaterialLibrary);
  },

  saveMaterialLibrary: (list: MaterialLibraryItem[]): MaterialLibraryItem[] => {
    setStored(STORAGE_KEYS.MATERIAL_LIBRARY, list);
    serverMaterialLibrary = list;
    return list;
  },

  getCraftSteps: (): CraftProcessStep[] => {
    return getStored<CraftProcessStep[]>(STORAGE_KEYS.CRAFT_STEPS, serverCraftSteps);
  },

  saveCraftSteps: (list: CraftProcessStep[]): CraftProcessStep[] => {
    setStored(STORAGE_KEYS.CRAFT_STEPS, list);
    serverCraftSteps = list;
    return list;
  },

  getPatternArchive: (): PatternArchiveItem[] => {
    return getStored<PatternArchiveItem[]>(STORAGE_KEYS.PATTERNS, serverPatterns);
  },

  savePatternArchive: (list: PatternArchiveItem[]): PatternArchiveItem[] => {
    setStored(STORAGE_KEYS.PATTERNS, list);
    serverPatterns = list;
    return list;
  },

  getStoryContent: (): StoryPageContent => {
    return getStored<StoryPageContent>(STORAGE_KEYS.STORY, serverStory);
  },

  updateStoryContent: (updates: Partial<StoryPageContent>): StoryPageContent => {
    const current = store.getStoryContent();
    const updated = { ...current, ...updates };
    setStored(STORAGE_KEYS.STORY, updated);
    serverStory = updated;
    return updated;
  },

  getFaqs: (): FAQItem[] => {
    return getStored<FAQItem[]>(STORAGE_KEYS.FAQS, serverFaqs);
  },

  saveFaqs: (list: FAQItem[]): FAQItem[] => {
    setStored(STORAGE_KEYS.FAQS, list);
    serverFaqs = list;
    return list;
  },

  // ==========================================
  // 12. SETTINGS & FULL SITE BACKUP / RESTORE
  // ==========================================
  getSettings: (): SiteSettings => {
    return getStored<SiteSettings>(STORAGE_KEYS.SETTINGS, serverSettings);
  },

  updateSettings: (updates: Partial<SiteSettings>): SiteSettings => {
    const current = store.getSettings();
    const updated = { ...current, ...updates };
    setStored(STORAGE_KEYS.SETTINGS, updated);
    serverSettings = updated;
    return updated;
  },

  exportAllData: (): string => {
    const payload = {
      version: '3.0',
      exportedAt: new Date().toISOString(),
      products: store.getProducts(),
      categories: store.getCategories(),
      collections: store.getCollections(),
      orders: store.getOrders(),
      coupons: store.getCoupons(),
      wholesale: store.getWholesaleEnquiries(),
      inquiries: store.getContactInquiries(),
      subscribers: store.getSubscribers(),
      artisans: store.getArtisans(),
      journal: store.getJournalPosts(),
      homepage: store.getHomepageContent(),
      craftDisciplines: store.getCraftDisciplines(),
      materialLibrary: store.getMaterialLibrary(),
      craftSteps: store.getCraftSteps(),
      patterns: store.getPatternArchive(),
      story: store.getStoryContent(),
      faqs: store.getFaqs(),
      settings: store.getSettings(),
    };
    return JSON.stringify(payload, null, 2);
  },

  importAllData: (jsonString: string): { success: boolean; message: string } => {
    try {
      const data = JSON.parse(jsonString);
      if (data.products) setStored(STORAGE_KEYS.PRODUCTS, data.products);
      if (data.categories) setStored(STORAGE_KEYS.CATEGORIES, data.categories);
      if (data.collections) setStored(STORAGE_KEYS.COLLECTIONS, data.collections);
      if (data.orders) setStored(STORAGE_KEYS.ORDERS, data.orders);
      if (data.coupons) setStored(STORAGE_KEYS.COUPONS, data.coupons);
      if (data.wholesale) setStored(STORAGE_KEYS.WHOLESALE, data.wholesale);
      if (data.inquiries) setStored(STORAGE_KEYS.INQUIRIES, data.inquiries);
      if (data.subscribers) setStored(STORAGE_KEYS.SUBSCRIBERS, data.subscribers);
      if (data.artisans) setStored(STORAGE_KEYS.ARTISANS, data.artisans);
      if (data.journal) setStored(STORAGE_KEYS.JOURNAL, data.journal);
      if (data.homepage) setStored(STORAGE_KEYS.HOMEPAGE, data.homepage);
      if (data.craftDisciplines) setStored(STORAGE_KEYS.CRAFT_DISCIPLINES, data.craftDisciplines);
      if (data.materialLibrary) setStored(STORAGE_KEYS.MATERIAL_LIBRARY, data.materialLibrary);
      if (data.craftSteps) setStored(STORAGE_KEYS.CRAFT_STEPS, data.craftSteps);
      if (data.patterns) setStored(STORAGE_KEYS.PATTERNS, data.patterns);
      if (data.story) setStored(STORAGE_KEYS.STORY, data.story);
      if (data.faqs) setStored(STORAGE_KEYS.FAQS, data.faqs);
      if (data.settings) setStored(STORAGE_KEYS.SETTINGS, data.settings);
      notifyStoreUpdate();
      return { success: true, message: 'Complete site snapshot imported and activated!' };
    } catch (err) {
      console.error('Failed to import snapshot:', err);
      return { success: false, message: 'Invalid JSON backup file.' };
    }
  },

  resetAllToDefaults: (): void => {
    if (typeof window === 'undefined') return;
    Object.values(STORAGE_KEYS).forEach((key) => {
      window.localStorage.removeItem(key);
    });
    notifyStoreUpdate();
  },
};
