import type { Metadata } from 'next';
import {
  Product,
  Collection,
  JournalPost,
  FAQItem,
} from '@/types';
import { initialSiteSettings } from '@/lib/data/initialData';

const rawEnvSiteUrl = (process.env.NEXT_PUBLIC_SITE_URL || '').trim();
export const SITE_URL = (
  rawEnvSiteUrl && !rawEnvSiteUrl.includes('localhost') && !rawEnvSiteUrl.includes('127.0.0.1')
    ? rawEnvSiteUrl
    : 'https://tantukaladesigns.com'
).replace(/\/$/, '');

export const SITE_NAME = 'Tantukala Designs';
export const SITE_TAGLINE = 'From Concept to Creation';
export const DEFAULT_DESCRIPTION =
  'Tantukala Designs LLP — Founded in 2024 in Darbhanga, Bihar by textile designers Vikash Kumar (NID, Ahmedabad) and Akshiti Sharma. Contemporary hand-painted Silk Cotton, Chanderi, Linen & Tussar textiles and original Godna, Kachni & Bharni Madhubani paintings crafted with 150 women artisans.';

export function absoluteUrl(path = '/'): string {
  if (!path) return SITE_URL;
  if (path.startsWith('http://') || path.startsWith('https://')) return path;
  const normalized = path.startsWith('/') ? path : `/${path}`;
  return `${SITE_URL}${normalized}`;
}

interface CreatePageMetadataOptions {
  title: string;
  description: string;
  path: string;
  keywords?: string[];
  image?: string;
  imageAlt?: string;
  type?: 'website' | 'article';
  noIndex?: boolean;
}

export function createPageMetadata({
  title,
  description,
  path,
  keywords,
  image,
  imageAlt,
  type = 'website',
  noIndex = false,
}: CreatePageMetadataOptions): Metadata {
  const url = absoluteUrl(path);
  const ogImages = image
    ? [
        {
          url: absoluteUrl(image),
          alt: imageAlt || `${title} | ${SITE_NAME}`,
        },
      ]
    : undefined;

  return {
    title,
    description,
    ...(keywords && keywords.length > 0 ? { keywords } : {}),
    alternates: {
      canonical: url,
    },
    openGraph: {
      title: `${title} | ${SITE_NAME}`,
      description,
      url,
      siteName: SITE_NAME,
      locale: 'en_IN',
      type,
      ...(ogImages ? { images: ogImages } : {}),
    },
    twitter: {
      card: 'summary_large_image',
      title: `${title} | ${SITE_NAME}`,
      description,
      ...(ogImages ? { images: ogImages.map((img) => img.url) } : {}),
    },
    robots: noIndex
      ? {
          index: false,
          follow: false,
          nocache: true,
          googleBot: {
            index: false,
            follow: false,
            noimageindex: true,
          },
        }
      : {
          index: true,
          follow: true,
          googleBot: {
            index: true,
            follow: true,
            'max-video-preview': -1,
            'max-image-preview': 'large',
            'max-snippet': -1,
          },
        },
  };
}

export function getOrganizationSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    '@id': `${SITE_URL}/#organization`,
    name: SITE_NAME,
    legalName: 'Tantukala Designs LLP',
    alternateName: 'Tantukala Design Studio',
    foundingDate: '2024',
    founders: [
      { '@type': 'Person', name: 'Vikash Kumar', alumniOf: 'National Institute of Design (NID), Ahmedabad' },
      { '@type': 'Person', name: 'Akshiti Sharma' },
    ],
    url: SITE_URL,
    logo: absoluteUrl('/media/brand/logo-mark.png'),
    image: absoluteUrl('/opengraph-image'),
    description: DEFAULT_DESCRIPTION,
    slogan: SITE_TAGLINE,
    email: initialSiteSettings.supportEmail,
    telephone: initialSiteSettings.supportPhone,
    sameAs: ['https://www.instagram.com/tantukala_/'],
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Darbhanga',
      addressRegion: 'Bihar',
      addressCountry: 'IN',
    },
    areaServed: ['IN', 'US', 'GB', 'AE', 'SG', 'EU'],
    contactPoint: [
      {
        '@type': 'ContactPoint',
        name: 'Vikash Kumar',
        telephone: '+91-9805580333',
        email: initialSiteSettings.supportEmail,
        contactType: 'customer service',
        availableLanguage: ['English', 'Hindi'],
      },
      {
        '@type': 'ContactPoint',
        name: 'Akshiti Sharma',
        telephone: '+91-8285631919',
        email: initialSiteSettings.supportEmail,
        contactType: 'customer service',
        availableLanguage: ['English', 'Hindi'],
      },
    ],
  };
}

export function getWebsiteSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': `${SITE_URL}/#website`,
    name: SITE_NAME,
    url: SITE_URL,
    description: DEFAULT_DESCRIPTION,
    publisher: {
      '@id': `${SITE_URL}/#organization`,
    },
    potentialAction: {
      '@type': 'SearchAction',
      target: {
        '@type': 'EntryPoint',
        urlTemplate: `${SITE_URL}/shop?q={search_term_string}`,
      },
      'query-input': 'required name=search_term_string',
    },
  };
}

export function getBreadcrumbSchema(items: { name: string; path: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  };
}

export function getProductSchema(product: Product) {
  const effectivePrice = product.salePrice ?? product.price;
  const productUrl = absoluteUrl(`/product/${product.slug}`);

  return {
    '@context': 'https://schema.org',
    '@type': 'Product',
    '@id': `${productUrl}#product`,
    name: product.name,
    description: product.description || product.shortDescription,
    sku: product.sku,
    category: product.categoryName,
    material: product.material,
    image: product.images.map((img) => absoluteUrl(img)),
    brand: {
      '@type': 'Brand',
      name: SITE_NAME,
    },
    manufacturer: {
      '@id': `${SITE_URL}/#organization`,
    },
    countryOfOrigin: {
      '@type': 'Country',
      name: 'India',
    },
    offers: {
      '@type': 'Offer',
      url: productUrl,
      priceCurrency: 'INR',
      price: effectivePrice,
      availability:
        product.stock > 0
          ? 'https://schema.org/InStock'
          : 'https://schema.org/OutOfStock',
      itemCondition: 'https://schema.org/NewCondition',
      seller: {
        '@id': `${SITE_URL}/#organization`,
      },
      shippingDetails: {
        '@type': 'OfferShippingDetails',
        shippingRate: {
          '@type': 'MonetaryAmount',
          value:
            effectivePrice >= initialSiteSettings.freeShippingThreshold
              ? 0
              : initialSiteSettings.standardShippingRate,
          currency: 'INR',
        },
        shippingDestination: {
          '@type': 'DefinedRegion',
          addressCountry: 'IN',
        },
        deliveryTime: {
          '@type': 'ShippingDeliveryTime',
          handlingTime: {
            '@type': 'QuantitativeValue',
            minValue: 1,
            maxValue: 3,
            unitCode: 'DAY',
          },
          transitTime: {
            '@type': 'QuantitativeValue',
            minValue: 3,
            maxValue: 6,
            unitCode: 'DAY',
          },
        },
      },
      hasMerchantReturnPolicy: {
        '@type': 'MerchantReturnPolicy',
        applicableCountry: 'IN',
        returnPolicyCategory:
          'https://schema.org/MerchantReturnFiniteReturnWindow',
        merchantReturnDays: 7,
        returnMethod: 'https://schema.org/ReturnByMail',
      },
    },
  };
}

export function getCollectionItemListSchema(
  title: string,
  description: string,
  path: string,
  products: Product[]
) {
  return {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name: title,
    description,
    url: absoluteUrl(path),
    isPartOf: {
      '@id': `${SITE_URL}/#website`,
    },
    mainEntity: {
      '@type': 'ItemList',
      numberOfItems: products.length,
      itemListElement: products.map((product, index) => ({
        '@type': 'ListItem',
        position: index + 1,
        url: absoluteUrl(`/product/${product.slug}`),
        name: product.name,
        image: absoluteUrl(product.images[0] || '/opengraph-image'),
      })),
    },
  };
}

export function getArticleSchema(post: JournalPost) {
  const articleUrl = absoluteUrl(`/journal/${post.slug}`);
  return {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    '@id': `${articleUrl}#article`,
    headline: post.title,
    description: post.excerpt,
    image: absoluteUrl(post.coverImage),
    datePublished: post.publishedAt,
    dateModified: post.publishedAt,
    articleSection: post.category,
    author: {
      '@type': 'Organization',
      name: post.author || SITE_NAME,
      url: SITE_URL,
    },
    publisher: {
      '@id': `${SITE_URL}/#organization`,
    },
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': articleUrl,
    },
  };
}

export function getFaqSchema(faqs: FAQItem[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((faq) => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.answer,
      },
    })),
  };
}

export function getCollectionMetaDescription(collection: Collection): string {
  return `${collection.description} Explore the ${collection.title} chapter handcrafted in India by Tantukala Designs.`;
}
