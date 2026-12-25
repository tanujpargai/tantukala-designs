'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Heart, Plus, Check } from 'lucide-react';
import { Product } from '@/types';
import { useCart } from '@/context/CartContext';
import { useWishlist } from '@/context/WishlistContext';

interface ProductCardProps {
  product: Product;
  onQuickView?: (product: Product) => void;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const { addToCart } = useCart();
  const { toggleWishlist, isInWishlist } = useWishlist();
  const isWishlisted = isInWishlist(product.id);
  const [isHovered, setIsHovered] = useState(false);
  const [isAdding, setIsAdding] = useState(false);

  const primaryImage = product.images[0] || '/media/p/bird-stole-1.jpg';
  const secondaryImage = product.images[1] || primaryImage;
  const displayPrice = product.salePrice ?? product.price;
  const isPainting = product.categoryId === 'cat-madhubani';

  const handleQuickAdd = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsAdding(true);
    addToCart(product, 1, product.variants[0]);
    setTimeout(() => setIsAdding(false), 700);
  };

  const handleWishlistClick = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    toggleWishlist(product);
  };

  return (
    <article
      className="group flex flex-col"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Object-First Portrait Frame (object-top for apparel/sarees, museum object-contain for paintings) */}
      <div
        className={`relative aspect-[4/5] w-full overflow-hidden mb-3 sm:mb-4 ${
          isPainting ? 'bg-ivory-50 border border-parchment/70' : 'bg-parchment/25'
        }`}
      >
        <Link href={`/product/${product.slug}`} className="block w-full h-full">
          <Image
            src={primaryImage}
            alt={product.name}
            fill
            sizes="(max-width: 640px) 50vw, (max-width: 1280px) 33vw, 28vw"
            className={`${
              isPainting ? 'object-contain p-2.5 sm:p-3.5' : 'object-cover object-top'
            } transition-all duration-700 ease-out ${
              isHovered && secondaryImage !== primaryImage
                ? 'opacity-0 scale-[1.02]'
                : 'opacity-100 group-hover:scale-[1.02]'
            }`}
          />
          {secondaryImage !== primaryImage && (
            <Image
              src={secondaryImage}
              alt={`${product.name} — alternate view`}
              fill
              sizes="(max-width: 640px) 50vw, (max-width: 1280px) 33vw, 28vw"
              className={`${
                isPainting ? 'object-contain p-2.5 sm:p-3.5' : 'object-cover object-top'
              } transition-all duration-700 ease-out ${
                isHovered ? 'opacity-100 scale-[1.02]' : 'opacity-0 scale-100'
              }`}
            />
          )}
        </Link>

        {/* Quiet Wishlist Icon — Always visible on mobile, hover-reveal on desktop */}
        <button
          onClick={handleWishlistClick}
          className={`absolute top-2.5 right-2.5 sm:top-3.5 sm:right-3.5 z-10 w-9 h-9 sm:w-8 sm:h-8 rounded-full flex items-center justify-center transition-all duration-200 shadow-xs ${
            isWishlisted
              ? 'bg-terracotta text-ivory-50 opacity-100'
              : 'bg-ivory-50/90 text-charcoal opacity-100 sm:opacity-0 sm:group-hover:opacity-100 hover:bg-ivory-50 hover:text-terracotta'
          }`}
          aria-label={isWishlisted ? 'Remove from wishlist' : 'Add to wishlist'}
        >
          <Heart className={`w-3.5 h-3.5 ${isWishlisted ? 'fill-current' : ''}`} />
        </button>

        {/* Desktop Subtle Add to Bag on Hover */}
        <button
          onClick={handleQuickAdd}
          disabled={isAdding || product.stock === 0}
          className="hidden sm:flex absolute bottom-3.5 left-3.5 right-3.5 z-10 py-2.5 bg-ivory-50/95 hover:bg-brown hover:text-ivory-50 text-charcoal text-[10px] uppercase tracking-[0.22em] font-medium opacity-0 translate-y-1 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-200 items-center justify-center space-x-1.5"
        >
          {isAdding ? (
            <>
              <Check className="w-3 h-3" />
              <span>Added</span>
            </>
          ) : (
            <>
              <Plus className="w-3 h-3" />
              <span>{product.stock === 0 ? 'Archive' : 'Add to Bag'}</span>
            </>
          )}
        </button>
      </div>

      {/* Restrained Object Details */}
      <div className="space-y-1 sm:space-y-1.5 flex-1 flex flex-col justify-between">
        <div className="space-y-1">
          <h3 className="font-serif text-sm sm:text-base lg:text-lg font-normal text-charcoal group-hover:text-terracotta transition-colors leading-snug line-clamp-2">
            <Link href={`/product/${product.slug}`}>{product.name}</Link>
          </h3>

          <p className="text-[11px] sm:text-xs text-charcoal/65 font-light line-clamp-1">
            {product.material}
          </p>
        </div>

        <div className="flex items-center justify-between gap-2 pt-2">
          <span className="text-xs sm:text-sm font-medium text-charcoal">
            ₹{displayPrice.toLocaleString('en-IN')}
          </span>

          <div className="flex items-center space-x-2 sm:space-x-3">
            {/* Mobile-only direct Add button */}
            <button
              onClick={handleQuickAdd}
              disabled={isAdding || product.stock === 0}
              className="sm:hidden min-h-[34px] px-2.5 py-1 border border-brown/30 bg-ivory-50 active:bg-brown active:text-ivory-50 text-charcoal text-[10px] uppercase tracking-[0.14em] font-medium inline-flex items-center space-x-1 transition-colors disabled:opacity-45"
            >
              {isAdding ? (
                <>
                  <Check className="w-3 h-3 text-forest" />
                  <span>Added</span>
                </>
              ) : (
                <>
                  <Plus className="w-3 h-3" />
                  <span>{product.stock === 0 ? 'Archive' : 'Add'}</span>
                </>
              )}
            </button>

            <Link
              href={`/product/${product.slug}`}
              className="hidden sm:inline-flex min-h-[36px] items-center text-[10px] uppercase tracking-[0.2em] text-terracotta hover:text-brown font-medium border-b border-transparent hover:border-brown pb-0.5 transition-colors"
            >
              Discover
            </Link>
          </div>
        </div>
      </div>
    </article>
  );
};
