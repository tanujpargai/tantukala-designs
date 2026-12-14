'use client';

import React, { useState, useEffect } from 'react';
import { useParams } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import { Heart, Check, ChevronRight, ArrowRight } from 'lucide-react';
import { Product, ProductVariant } from '@/types';
import { store } from '@/lib/store';
import { useCart } from '@/context/CartContext';
import { useWishlist } from '@/context/WishlistContext';
import { ProductCard } from '@/components/ecommerce/ProductCard';

export default function ProductDetailPage() {
  const params = useParams();
  const slug = params?.slug as string;

  const [product, setProduct] = useState<Product | null>(null);
  const [selectedVariant, setSelectedVariant] = useState<ProductVariant | undefined>(undefined);
  const [quantity, setQuantity] = useState<number>(1);
  const [isAdded, setIsAdded] = useState(false);

  const { addToCart } = useCart();
  const { toggleWishlist, isInWishlist } = useWishlist();

  useEffect(() => {
    if (slug) {
      const found = store.getProductBySlug(slug);
      if (found) {
        setProduct(found);
        setSelectedVariant(found.variants[0]);
      }
    }
  }, [slug]);

  if (!product) {
    return (
      <div className="py-32 text-center bg-ivory-100 min-h-screen px-6">
        <h2 className="font-serif text-3xl text-charcoal font-normal">Work not found</h2>
        <p className="text-xs text-charcoal/65 mt-2 mb-8 font-light">
          This piece may have been archived or belongs to an earlier atelier release.
        </p>
        <Link
          href="/shop"
          className="px-7 py-3 bg-brown text-ivory-50 text-[11px] uppercase tracking-[0.22em] hover:bg-terracotta transition-colors"
        >
          Return to Collection
        </Link>
      </div>
    );
  }

  const isWishlisted = isInWishlist(product.id);
  const currentPrice = selectedVariant?.priceOverride ?? product.salePrice ?? product.price;
  const editionLabel = product.stock <= 5 ? 'Limited Edition' : 'Current Release';

  const handleAddToCart = () => {
    addToCart(product, quantity, selectedVariant);
    setIsAdded(true);
    setTimeout(() => setIsAdded(false), 900);
  };

  const allProds = store.getProducts();
  const related = allProds
    .filter(
      (p) =>
        p.isPublished &&
        p.id !== product.id &&
        (p.categoryId === product.categoryId || p.collectionId === product.collectionId)
    )
    .slice(0, 3);

  return (
    <div className="py-10 sm:py-16 bg-ivory-100 min-h-screen">
      <div className="max-w-[1360px] mx-auto px-6 sm:px-10 lg:px-16">
        {/* Minimal Breadcrumb */}
        <nav className="flex items-center space-x-2 text-[11px] uppercase tracking-[0.18em] text-charcoal/55 mb-10 overflow-x-auto whitespace-nowrap">
          <Link href="/" className="hover:text-terracotta transition-colors">Home</Link>
          <ChevronRight className="w-3 h-3 text-charcoal/35" />
          <Link href="/shop" className="hover:text-terracotta transition-colors">Collection</Link>
          <ChevronRight className="w-3 h-3 text-charcoal/35" />
          <Link
            href={`/shop?category=${product.categoryId}`}
            className="hover:text-terracotta transition-colors"
          >
            {product.categoryName}
          </Link>
          <ChevronRight className="w-3 h-3 text-charcoal/35" />
          <span className="text-charcoal truncate">{product.name}</span>
        </nav>

        {/* Immersive Split: 65% Vertical Gallery Left + 35% Sticky Product Panel Right */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* LEFT: Vertical Image Gallery (7 Cols) */}
          <div className="lg:col-span-7 space-y-6">
            {product.images.map((img, idx) => (
              <div
                key={`${img}-${idx}`}
                className="relative aspect-[4/5] w-full overflow-hidden bg-parchment/25"
              >
                <Image
                  src={img}
                  alt={`${product.name} — view ${idx + 1}`}
                  fill
                  priority={idx === 0}
                  sizes="(max-width: 1024px) 100vw, 58vw"
                  className="object-cover"
                />
              </div>
            ))}

            {/* Motion Study at end of gallery if available */}
            {product.videoUrl && (
              <div className="relative aspect-[4/5] w-full overflow-hidden bg-brown-deep">
                <video
                  src={product.videoUrl}
                  poster={product.images[0] || '/media/p/bird-stole-1.jpg'}
                  autoPlay
                  loop
                  muted
                  playsInline
                  className="w-full h-full object-cover"
                />
                <span className="absolute bottom-4 left-4 text-[10px] uppercase tracking-[0.22em] text-ivory-50/85 bg-charcoal-dark/60 px-3 py-1.5 backdrop-blur-sm">
                  Atelier Motion Study
                </span>
              </div>
            )}
          </div>

          {/* RIGHT: Narrow Sticky Product Panel (5 Cols) */}
          <div className="lg:col-span-5 lg:sticky lg:top-28 space-y-8">
            {/* Edition Status & Title */}
            <div className="space-y-2.5 pb-6 border-b border-parchment/80">
              <span className="text-[10px] uppercase tracking-[0.26em] text-terracotta font-medium block">
                {editionLabel} &middot; {product.sku}
              </span>

              <h1 className="font-serif text-3xl sm:text-4xl font-normal text-charcoal leading-tight">
                {product.name}
              </h1>

              <p className="text-lg font-medium text-charcoal pt-1">
                ₹{currentPrice.toLocaleString('en-IN')}
              </p>
            </div>

            {/* Short Poetic Description */}
            <p className="text-sm text-charcoal/80 leading-relaxed font-light">
              {product.shortDescription}
            </p>

            {/* Variant Selector */}
            {product.variants.length > 0 && (
              <div className="space-y-3">
                <span className="text-[10px] uppercase tracking-[0.22em] text-charcoal/60 block">
                  Edition
                </span>
                <div className="flex flex-wrap gap-2.5">
                  {product.variants.map((v) => (
                    <button
                      key={v.id}
                      onClick={() => setSelectedVariant(v)}
                      className={`px-4 py-2.5 text-xs border transition-colors ${
                        selectedVariant?.id === v.id
                          ? 'border-charcoal bg-charcoal text-ivory-50'
                          : 'border-parchment bg-transparent text-charcoal/80 hover:border-charcoal'
                      }`}
                    >
                      {v.name}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Quantity & Primary Actions */}
            <div className="space-y-3 pt-1">
              <div className="flex items-center space-x-3">
                {/* Quantity */}
                <div className="flex items-center border border-parchment h-12 px-3 space-x-4">
                  <button
                    onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                    className="text-charcoal/70 hover:text-charcoal text-sm"
                    aria-label="Decrease quantity"
                  >
                    &minus;
                  </button>
                  <span className="text-xs font-medium w-4 text-center">{quantity}</span>
                  <button
                    onClick={() => setQuantity((q) => Math.min(product.stock || 1, q + 1))}
                    className="text-charcoal/70 hover:text-charcoal text-sm"
                    aria-label="Increase quantity"
                  >
                    +
                  </button>
                </div>

                {/* Add to Bag */}
                <button
                  onClick={handleAddToCart}
                  disabled={isAdded || product.stock === 0}
                  className="flex-1 h-12 bg-brown hover:bg-terracotta text-ivory-50 text-[11px] uppercase tracking-[0.22em] font-medium transition-colors flex items-center justify-center space-x-2 disabled:opacity-50"
                >
                  {isAdded ? (
                    <>
                      <Check className="w-3.5 h-3.5" />
                      <span>Added to Bag</span>
                    </>
                  ) : (
                    <span>{product.stock === 0 ? 'Archived' : 'Add to Bag'}</span>
                  )}
                </button>

                {/* Wishlist */}
                <button
                  onClick={() => toggleWishlist(product)}
                  className={`h-12 w-12 border flex items-center justify-center transition-colors ${
                    isWishlisted
                      ? 'border-terracotta bg-terracotta text-ivory-50'
                      : 'border-parchment text-charcoal hover:border-charcoal'
                  }`}
                  aria-label="Save to wishlist"
                >
                  <Heart className={`w-4 h-4 ${isWishlisted ? 'fill-current' : ''}`} />
                </button>
              </div>

              {/* Secondary Actions: Enquire & Bespoke */}
              <div className="flex items-center justify-between pt-2 text-[11px] uppercase tracking-[0.2em]">
                <Link
                  href={`/contact?subject=${encodeURIComponent(`Enquiry: ${product.name}`)}`}
                  className="text-charcoal hover:text-terracotta border-b border-charcoal/35 hover:border-terracotta pb-0.5 transition-colors"
                >
                  Enquire About This Piece
                </Link>
                <Link
                  href="/bespoke"
                  className="text-terracotta hover:text-brown border-b border-terracotta/40 hover:border-brown pb-0.5 transition-colors"
                >
                  Bespoke Commission
                </Link>
              </div>
            </div>

            {/* Hairline Craft & Material Dossier */}
            <div className="divide-y divide-parchment/80 border-y border-parchment/80 text-xs">
              <div className="py-3.5 flex justify-between gap-4">
                <span className="text-[10px] uppercase tracking-[0.2em] text-charcoal/55 flex-shrink-0">
                  Material
                </span>
                <span className="text-right text-charcoal font-light">{product.material}</span>
              </div>
              <div className="py-3.5 flex justify-between gap-4">
                <span className="text-[10px] uppercase tracking-[0.2em] text-charcoal/55 flex-shrink-0">
                  Dimensions
                </span>
                <span className="text-right text-charcoal font-light">{product.dimensions}</span>
              </div>
              <div className="py-3.5 flex justify-between gap-4">
                <span className="text-[10px] uppercase tracking-[0.2em] text-charcoal/55 flex-shrink-0">
                  Technique
                </span>
                <span className="text-right text-charcoal font-light">{product.craftType}</span>
              </div>
              <div className="py-3.5 flex justify-between gap-4">
                <span className="text-[10px] uppercase tracking-[0.2em] text-charcoal/55 flex-shrink-0">
                  Origin
                </span>
                <span className="text-right text-charcoal font-light">{product.regionProvenance}</span>
              </div>
              <div className="py-3.5 flex justify-between gap-4">
                <span className="text-[10px] uppercase tracking-[0.2em] text-charcoal/55 flex-shrink-0">
                  Care
                </span>
                <span className="text-right text-charcoal font-light">{product.careInstructions}</span>
              </div>
            </div>

            {/* Artisan Note & Full Narrative */}
            <div className="space-y-4 pt-2">
              <div className="border-l border-terracotta pl-4 space-y-1">
                <span className="text-[10px] uppercase tracking-[0.22em] text-terracotta block">
                  Mithila Atelier Note
                </span>
                <p className="text-xs italic text-charcoal/75 font-light leading-relaxed">
                  &ldquo;{product.artisanNotes}&rdquo;
                </p>
              </div>

              <p className="text-xs text-charcoal/70 font-light leading-relaxed">
                {product.description}
              </p>

              <p className="text-[11px] text-charcoal/55 font-light">
                Includes signed certificate of handloom provenance. Complimentary insured shipping across India above ₹4,999.
              </p>
            </div>
          </div>
        </div>

        {/* Related Works (3-Column Calm Grid) */}
        {related.length > 0 && (
          <div className="mt-28 pt-16 border-t border-parchment/80">
            <div className="flex items-end justify-between mb-12">
              <div>
                <span className="text-[10px] uppercase tracking-[0.28em] text-terracotta font-medium block mb-2">
                  From the Same Release
                </span>
                <h2 className="font-serif text-2xl sm:text-3xl font-normal text-charcoal">
                  Further Works
                </h2>
              </div>
              <Link
                href="/shop"
                className="inline-flex items-center space-x-2 text-[11px] uppercase tracking-[0.2em] text-charcoal hover:text-terracotta transition-colors"
              >
                <span>View Collection</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-10 gap-y-14">
              {related.map((rel) => (
                <ProductCard key={rel.id} product={rel} />
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
