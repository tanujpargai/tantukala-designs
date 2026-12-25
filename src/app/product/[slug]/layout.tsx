import React from 'react';
import type { Metadata } from 'next';
import { initialProducts } from '@/lib/data/initialData';
import { JsonLd } from '@/components/seo/JsonLd';
import {
  createPageMetadata,
  getBreadcrumbSchema,
  getProductSchema,
} from '@/lib/seo';

interface ProductLayoutProps {
  children: React.ReactNode;
  params: { slug: string };
}

export async function generateMetadata({
  params,
}: {
  params: { slug: string };
}): Promise<Metadata> {
  const product = initialProducts.find((p) => p.slug === params.slug);

  if (!product) {
    return createPageMetadata({
      title: 'Handcrafted Creation',
      description:
        'Explore one-of-a-kind hand-painted Mithila silks and Indian handloom textiles from the Tantukala Designs atelier.',
      path: `/product/${params.slug}`,
    });
  }

  const effectivePrice = (product.salePrice ?? product.price).toLocaleString('en-IN');

  return createPageMetadata({
    title: `${product.name} — ${product.craftType}`,
    description: `${product.shortDescription} Price: ₹${effectivePrice}. Crafted in ${product.regionProvenance} using ${product.material}.`,
    path: `/product/${product.slug}`,
    image: product.images[0],
    imageAlt: `${product.name} — Tantukala Designs`,
    keywords: [
      product.name,
      product.craftType,
      product.categoryName,
      product.collectionName,
      product.regionProvenance,
      'Tantukala Designs',
      'hand-painted silk India',
    ],
  });
}

export default function ProductLayout({ children, params }: ProductLayoutProps) {
  const product = initialProducts.find((p) => p.slug === params.slug);

  return (
    <>
      {product && (
        <JsonLd
          data={[
            getBreadcrumbSchema([
              { name: 'Home', path: '/' },
              { name: 'Shop', path: '/shop' },
              { name: product.categoryName, path: `/shop?category=${product.categoryId}` },
              { name: product.name, path: `/product/${product.slug}` },
            ]),
            getProductSchema(product),
          ]}
        />
      )}
      {children}
    </>
  );
}
