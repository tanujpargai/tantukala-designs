'use client';

import React, { useState, useEffect, useRef } from 'react';
import { useParams } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import { Heart, Check, ChevronRight, ArrowRight, Film } from 'lucide-react';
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
  const [activeMobileSlide, setActiveMobileSlide] = useState(0);
  const carouselRef = useRef<HTMLDivElement | null>(null);

  const { addToCart } = useCart();
  const { toggleWishlist, isInWishlist } = useWishlist();

  useEffect(() => {
    if (slug) {
      const found = store.getProductBySlug(slug);
      if (found) {
        setProduct(found);
        setSelectedVariant(found.variants[0]);
        setActiveMobileSlide(0);
      }
    }
  }, [slug]);

  if (!product) {
    return (
      <div className="py-24 sm:py-32 text-center bg-ivory-100 min-h-screen px-5">
        <h2 className="font-serif text-3xl text-charcoal font-normal">Work not found</h2>
        <p className="text-xs text-charcoal/65 mt-2 mb-8 font-light">
          This piece may have been archived or belongs to an earlier atelier release.
        </p>
        <Link
          href="/shop"
          className="inline-block px-7 py-3.5 bg-brown text-ivory-50 text-[11px] uppercase tracking-[0.22em] hover:bg-terracotta transition-colors"
        >
          Return to Collection
        </Link>
      </div>
    );
  }

  const isWishlisted = isInWishlist(product.id);
  const currentPrice = selectedVariant?.priceOverride ?? product.salePrice ?? product.price;
  const editionLabel = product.stock <= 5 ? 'Limited Edition' : 'Current Release';

  // Build unified media slides for mobile swipeable carousel (images + optional video)
  const mediaSlides: { type: 'image' | 'video'; src: string; poster?: string }[] = [
    ...product.images.map((src) => ({ type: 'image' as const, src })),
    ...(product.videoUrl
      ? [
          {
            type: 'video' as const,
            src: product.videoUrl,
            poster: product.images[0] || '/media/p/bird-stole-1.jpg',
          },
        ]
      : []),
  ];

  const handleMobileScroll = () => {
    const el = carouselRef.current;
    if (!el || el.clientWidth === 0) return;
    const idx = Math.round(el.scrollLeft / el.clientWidth);
    setActiveMobileSlide(Math.max(0, Math.min(idx, mediaSlides.length - 1)));
  };

  const scrollToSlide = (idx: number) => {
    const el = carouselRef.current;
    if (!el) return;
    el.scrollTo({ left: idx * el.clientWidth, behavior: 'smooth' });
    setActiveMobileSlide(idx);
  };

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
    <div className="pt-6 pb-28 lg:py-16 bg-ivory-100 min-h-screen">
      <div className="max-w-[1360px] mx-auto px-5 sm:px-10 lg:px-16">
        {/* Minimal Breadcrumb */}
        <nav
          aria-label="Breadcrumb"
          className="flex items-center space-x-2 text-[10px] sm:text-[11px] uppercase tracking-[0.16em] text-charcoal/55 mb-6 sm:mb-10 overflow-x-auto whitespace-nowrap scrollbar-none"
        >
          <Link href="/" className="hover:text-terracotta transition-colors flex-shrink-0">
            Home
          </Link>
          <ChevronRight className="w-3 h-3 text-charcoal/35 flex-shrink-0" />
          <Link href="/shop" className="hover:text-terracotta transition-colors flex-shrink-0">
            Collection
          </Link>
          <ChevronRight className="w-3 h-3 text-charcoal/35 flex-shrink-0" />
          <Link
            href={`/shop?category=${product.categoryId}`}
            className="hover:text-terracotta transition-colors flex-shrink-0"
          >
            {product.categoryName}
          </Link>
          <ChevronRight className="w-3 h-3 text-charcoal/35 flex-shrink-0" />
          <span className="text-charcoal truncate max-w-[180px] sm:max-w-none">{product.name}</span>
        </nav>

        {/* Immersive Split: Swipeable Carousel on Mobile / 65% Vertical Gallery on Desktop */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-16 items-start">
          {/* LEFT: Mobile Swipe Carousel (< lg) + Desktop Vertical Editorial Gallery (lg+) */}
          <div className="lg:col-span-7">
            {/* MOBILE SWIPEABLE CAROUSEL */}
            <div className="lg:hidden space-y-3">
              <div className="relative -mx-5 sm:mx-0">
                <div
                  ref={carouselRef}
                  onScroll={handleMobileScroll}
                  className="flex overflow-x-auto snap-x snap-mandatory scrollbar-none"
                >
                  {mediaSlides.map((slide, idx) => (
                    <div
                      key={`${slide.src}-${idx}`}
                      className="w-full flex-shrink-0 snap-center relative aspect-[4/5] bg-parchment/25 overflow-hidden"
                    >
                      {slide.type === 'video' ? (
                        <>
                          <video
                            src={slide.src}
                            poster={slide.poster}
                            autoPlay
                            loop
                            muted
                            playsInline
                            className="w-full h-full object-cover"
                          />
                          <span className="absolute bottom-3.5 left-4 text-[10px] uppercase tracking-[0.22em] text-ivory-50/90 bg-charcoal-dark/65 px-3 py-1.5 backdrop-blur-sm">
                            Atelier Motion Study
                          </span>
                        </>
                      ) : (
                        <Image
                          src={slide.src}
                          alt={`${product.name} — view ${idx + 1}`}
                          fill
                          priority={idx === 0}
                          sizes="100vw"
                          className="object-cover"
                        />
                      )}
                    </div>
                  ))}
                </div>

                {/* Slide Counter Badge */}
                {mediaSlides.length > 1 && (
                  <span className="absolute bottom-3.5 right-4 px-2.5 py-1 rounded-full bg-charcoal-dark/70 backdrop-blur-sm text-ivory-50 text-[10px] tracking-[0.18em] font-medium">
                    {activeMobileSlide + 1} / {mediaSlides.length}
                  </span>
                )}
              </div>

              {/* Thumbnail Strip for 1-Tap Jump */}
              {mediaSlides.length > 1 && (
                <div className="flex items-center space-x-2 overflow-x-auto scrollbar-none pb-1">
                  {mediaSlides.map((slide, idx) => (
                    <button
                      key={`thumb-${idx}`}
                      type="button"
                      onClick={() => scrollToSlide(idx)}
                      aria-label={`View slide ${idx + 1}`}
                      className={`relative w-14 h-16 flex-shrink-0 overflow-hidden border transition-all ${
                        activeMobileSlide === idx
                          ? 'border-terracotta ring-1 ring-terracotta'
                          : 'border-parchment opacity-65'
                      }`}
                    >
                      <Image
                        src={slide.type === 'video' ? slide.poster || product.images[0] : slide.src}
                        alt=""
                        fill
                        sizes="56px"
                        className="object-cover"
                      />
                      {slide.type === 'video' && (
                        <span className="absolute inset-0 bg-charcoal/40 flex items-center justify-center text-ivory-50">
                          <Film className="w-4 h-4" />
                        </span>
                      )}
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* DESKTOP VERTICAL EDITORIAL GALLERY */}
            <div className="hidden lg:block space-y-6">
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
                    sizes="58vw"
                    className="object-cover"
                  />
                </div>
              ))}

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
          </div>

          {/* RIGHT: Narrow Sticky Product Panel (5 Cols) */}
          <div className="lg:col-span-5 lg:sticky lg:top-28 space-y-6 sm:space-y-8">
            {/* Edition Status & Title */}
            <div className="space-y-2 pb-5 sm:pb-6 border-b border-parchment/80">
              <span className="text-[10px] uppercase tracking-[0.24em] text-terracotta font-medium block">
                {editionLabel} &middot; {product.sku}
              </span>

              <h1 className="font-serif text-2xl sm:text-4xl font-normal text-charcoal leading-tight">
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
                      className={`min-h-[44px] px-4 py-2.5 text-xs border transition-colors ${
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
              <div className="flex items-center space-x-2.5 sm:space-x-3">
                {/* Quantity */}
                <div className="flex items-center border border-parchment h-12 px-1 sm:px-2">
                  <button
                    onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                    className="min-w-[36px] min-h-[44px] flex items-center justify-center text-charcoal/75 hover:text-charcoal text-base"
                    aria-label="Decrease quantity"
                  >
                    &minus;
                  </button>
                  <span className="text-xs font-medium w-6 text-center">{quantity}</span>
                  <button
                    onClick={() => setQuantity((q) => Math.min(product.stock || 1, q + 1))}
                    className="min-w-[36px] min-h-[44px] flex items-center justify-center text-charcoal/75 hover:text-charcoal text-base"
                    aria-label="Increase quantity"
                  >
                    +
                  </button>
                </div>

                {/* Add to Bag */}
                <button
                  onClick={handleAddToCart}
                  disabled={isAdded || product.stock === 0}
                  className="flex-1 h-12 bg-brown hover:bg-terracotta text-ivory-50 text-[11px] uppercase tracking-[0.2em] font-medium transition-colors flex items-center justify-center space-x-2 disabled:opacity-50"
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
                  className={`h-12 w-12 border flex items-center justify-center transition-colors flex-shrink-0 ${
                    isWishlisted
                      ? 'border-terracotta bg-terracotta text-ivory-50'
                      : 'border-parchment text-charcoal hover:border-charcoal'
                  }`}
                  aria-label="Save to wishlist"
                >
                  <Heart className={`w-4 h-4 ${isWishlisted ? 'fill-current' : ''}`} />
                </button>
              </div>

              {/* Secondary Actions: Enquire & Bespoke (Wraps cleanly on 320px phones) */}
              <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-3 pt-2 text-[11px] uppercase tracking-[0.18em]">
                <Link
                  href={`/contact?subject=${encodeURIComponent(`Enquiry: ${product.name}`)}`}
                  className="py-1 text-charcoal hover:text-terracotta border-b border-charcoal/35 hover:border-terracotta pb-0.5 transition-colors"
                >
                  Enquire About This Piece
                </Link>
                <Link
                  href="/bespoke"
                  className="py-1 text-terracotta hover:text-brown border-b border-terracotta/40 hover:border-brown pb-0.5 transition-colors"
                >
                  Bespoke Commission
                </Link>
              </div>
            </div>

            {/* Hairline Craft & Material Dossier (Stacks cleanly on narrow mobile) */}
            <div className="divide-y divide-parchment/80 border-y border-parchment/80 text-xs">
              {[
                { label: 'Material', value: product.material },
                { label: 'Dimensions', value: product.dimensions },
                { label: 'Technique', value: product.craftType },
                { label: 'Origin', value: product.regionProvenance },
                { label: 'Care', value: product.careInstructions },
              ].map((row) => (
                <div
                  key={row.label}
                  className="py-3.5 flex flex-col sm:flex-row sm:justify-between gap-1 sm:gap-4"
                >
                  <span className="text-[10px] uppercase tracking-[0.2em] text-charcoal/55 flex-shrink-0">
                    {row.label}
                  </span>
                  <span className="sm:text-right text-charcoal font-light leading-relaxed">
                    {row.value}
                  </span>
                </div>
              ))}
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

              <p className="text-xs text-charcoal/75 font-light leading-relaxed">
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
          <div className="mt-20 sm:mt-28 pt-12 sm:pt-16 border-t border-parchment/80">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-10 sm:mb-12 gap-3">
              <div>
                <span className="text-[10px] uppercase tracking-[0.26em] text-terracotta font-medium block mb-2">
                  From the Same Release
                </span>
                <h2 className="font-serif text-2xl sm:text-3xl font-normal text-charcoal">
                  Further Works
                </h2>
              </div>
              <Link
                href="/shop"
                className="min-h-[40px] inline-flex items-center space-x-2 text-[11px] uppercase tracking-[0.2em] text-charcoal hover:text-terracotta transition-colors self-start sm:self-auto"
              >
                <span>View Collection</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 lg:gap-x-10 gap-y-12 sm:gap-y-14">
              {related.map((rel) => (
                <ProductCard key={rel.id} product={rel} />
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Sticky Mobile Purchase Bar (< lg) — Safe-area padded, zero collision */}
      <div className="lg:hidden fixed inset-x-0 bottom-0 z-40 bg-ivory-100/95 backdrop-blur-md border-t border-parchment px-4 pt-3 pb-safe shadow-2xl">
        <div className="flex items-center gap-3 max-w-lg mx-auto">
          <div className="min-w-0">
            <span className="text-[10px] uppercase tracking-[0.18em] text-charcoal/55 block truncate">
              {selectedVariant?.name || editionLabel}
            </span>
            <span className="font-serif text-base font-medium text-charcoal block">
              ₹{currentPrice.toLocaleString('en-IN')}
            </span>
          </div>

          <button
            onClick={handleAddToCart}
            disabled={isAdded || product.stock === 0}
            className="flex-1 min-h-[46px] bg-brown active:bg-terracotta text-ivory-50 text-[11px] uppercase tracking-[0.2em] font-medium transition-colors flex items-center justify-center space-x-2 disabled:opacity-50"
          >
            {isAdded ? (
              <>
                <Check className="w-4 h-4" />
                <span>Added</span>
              </>
            ) : (
              <span>{product.stock === 0 ? 'Archived' : 'Add to Bag'}</span>
            )}
          </button>

          <button
            onClick={() => toggleWishlist(product)}
            className={`min-h-[46px] min-w-[46px] border flex items-center justify-center transition-colors flex-shrink-0 ${
              isWishlisted
                ? 'border-terracotta bg-terracotta text-ivory-50'
                : 'border-parchment bg-ivory-50 text-charcoal'
            }`}
            aria-label="Save to wishlist"
          >
            <Heart className={`w-4 h-4 ${isWishlisted ? 'fill-current' : ''}`} />
          </button>
        </div>
      </div>
    </div>
  );
}
