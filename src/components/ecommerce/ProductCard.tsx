'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Heart, Plus, Check, Eye } from 'lucide-react';
import { Product } from '@/types';
import { useCart } from '@/context/CartContext';
import { useWishlist } from '@/context/WishlistContext';

interface ProductCardProps {
  product: Product;
  onQuickView?: (product: Product) => void;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product, onQuickView }) => {
  const { addToCart } = useCart();
  const { toggleWishlist, isInWishlist } = useWishlist();
  const isWishlisted = isInWishlist(product.id);
  const [isHovered, setIsHovered] = useState(false);
  const [isAdding, setIsAdding] = useState(false);

  const primaryImage = product.images[0] || '/media/p/bird-stole-1.jpg';
  const secondaryImage = product.images[1] || primaryImage;

  const handleQuickAdd = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsAdding(true);
    addToCart(product, 1, product.variants[0]);
    setTimeout(() => setIsAdding(false), 600);
  };

  const handleWishlistClick = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    toggleWishlist(product);
  };

  const handleQuickViewClick = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (onQuickView) onQuickView(product);
  };

  return (
    <div
      className="group flex flex-col"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Clean Portrait Frame */}
      <div className="relative aspect-[4/5] w-full overflow-hidden rounded-xl bg-parchment/30 mb-4">
        <Link href={`/product/${product.slug}`} className="block w-full h-full">
          {isHovered && product.videoUrl ? (
            <video
              src={product.videoUrl}
              poster={secondaryImage}
              autoPlay
              loop
              muted
              playsInline
              className="w-full h-full object-cover transition-transform duration-700 ease-out scale-[1.03]"
            />
          ) : (
            <Image
              src={isHovered ? secondaryImage : primaryImage}
              alt={product.name}
              fill
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
              className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
            />
          )}
        </Link>

        {/* Top-Right Action Buttons (Wishlist + Quick View) */}
        <div className="absolute top-3 right-3 z-10 flex flex-col gap-2">
          <button
            onClick={handleWishlistClick}
            className={`w-8 h-8 rounded-full flex items-center justify-center transition-all duration-200 shadow-xs ${
              isWishlisted
                ? 'bg-terracotta text-ivory-50 opacity-100'
                : 'bg-ivory-50/90 text-charcoal opacity-0 group-hover:opacity-100 hover:bg-ivory-50 hover:text-terracotta'
            }`}
            aria-label={isWishlisted ? 'Remove from wishlist' : 'Add to wishlist'}
          >
            <Heart className={`w-3.5 h-3.5 ${isWishlisted ? 'fill-current' : ''}`} />
          </button>

          {onQuickView && (
            <button
              onClick={handleQuickViewClick}
              className="w-8 h-8 rounded-full bg-ivory-50/90 text-charcoal opacity-0 group-hover:opacity-100 hover:bg-brown hover:text-ivory-50 flex items-center justify-center transition-all duration-200 shadow-xs"
              aria-label="Quick view product"
              title="Quick View"
            >
              <Eye className="w-3.5 h-3.5" />
            </button>
          )}
        </div>

        {/* Minimal Quick Add Bar at bottom of image on hover */}
        <button
          onClick={handleQuickAdd}
          disabled={isAdding || product.stock === 0}
          className="absolute bottom-3 left-3 right-3 z-10 py-2.5 rounded-lg bg-ivory-50/95 hover:bg-brown hover:text-ivory-50 text-charcoal text-[11px] uppercase tracking-[0.2em] font-medium opacity-0 translate-y-1 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-200 flex items-center justify-center space-x-1.5 shadow-sm"
        >
          {isAdding ? (
            <>
              <Check className="w-3.5 h-3.5" />
              <span>Added to Bag</span>
            </>
          ) : (
            <>
              <Plus className="w-3.5 h-3.5" />
              <span>{product.stock === 0 ? 'Sold Out' : 'Add to Bag'}</span>
            </>
          )}
        </button>
      </div>

      {/* Minimalist Typography & Action Link Underneath */}
      <div className="space-y-1">
        <span className="text-[10px] uppercase tracking-[0.2em] text-charcoal/55 block">
          {product.categoryName}
        </span>

        <h3 className="font-serif text-base font-normal text-charcoal group-hover:text-terracotta transition-colors line-clamp-1">
          <Link href={`/product/${product.slug}`}>{product.name}</Link>
        </h3>

        <div className="flex items-center justify-between pt-0.5">
          <div className="flex items-baseline space-x-2">
            <span className="text-sm font-medium text-charcoal">
              ₹{(product.salePrice ?? product.price).toLocaleString('en-IN')}
            </span>
            {product.salePrice && (
              <span className="text-xs text-charcoal/40 line-through">
                ₹{product.price.toLocaleString('en-IN')}
              </span>
            )}
          </div>

          <Link
            href={`/product/${product.slug}`}
            className="text-[10px] uppercase tracking-[0.18em] text-terracotta hover:text-brown font-medium transition-colors"
          >
            View &rarr;
          </Link>
        </div>
      </div>
    </div>
  );
};
