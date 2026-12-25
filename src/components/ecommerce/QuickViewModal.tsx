'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { X, ShoppingBag, Heart, ArrowRight, Check, Sparkles } from 'lucide-react';
import { Product, ProductVariant } from '@/types';
import { useCart } from '@/context/CartContext';
import { useWishlist } from '@/context/WishlistContext';

interface QuickViewModalProps {
  product: Product | null;
  onClose: () => void;
}

export const QuickViewModal: React.FC<QuickViewModalProps> = ({ product, onClose }) => {
  const { addToCart } = useCart();
  const { toggleWishlist, isInWishlist } = useWishlist();

  const [selectedImage, setSelectedImage] = useState(0);
  const [selectedVariant, setSelectedVariant] = useState<ProductVariant | undefined>(
    product?.variants[0]
  );
  const [quantity, setQuantity] = useState(1);
  const [isAdded, setIsAdded] = useState(false);

  if (!product) return null;

  const isWishlisted = isInWishlist(product.id);
  const currentPrice =
    selectedVariant?.priceOverride ?? product.salePrice ?? product.price;

  const handleAdd = () => {
    addToCart(product, quantity, selectedVariant);
    setIsAdded(true);
    setTimeout(() => {
      setIsAdded(false);
      onClose();
    }, 600);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-6 bg-charcoal/70 backdrop-blur-md"
      onClick={onClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-4xl bg-ivory-50 rounded-t-3xl sm:rounded-3xl shadow-2xl border border-parchment overflow-y-auto md:overflow-hidden max-h-[92dvh] flex flex-col md:flex-row"
        role="dialog"
        aria-modal="true"
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-3 right-3 sm:top-4 sm:right-4 z-20 min-w-[40px] min-h-[40px] flex items-center justify-center rounded-full bg-white/90 hover:bg-white text-charcoal transition-colors shadow-sm"
          aria-label="Close modal"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Left: Gallery */}
        <div className="md:w-1/2 p-4 sm:p-6 flex flex-col justify-between bg-parchment/30 border-b md:border-b-0 md:border-r border-parchment">
          <div className="relative aspect-[4/3] md:aspect-[4/5] rounded-2xl overflow-hidden bg-parchment/60 border border-parchment">
            <Image
              src={product.images[selectedImage] || '/media/p/bird-stole-1.jpg'}
              alt={product.name}
              fill
              sizes="(max-width: 768px) 100vw, 450px"
              className="object-cover"
            />
          </div>

          {product.images.length > 1 && (
            <div className="flex space-x-2 mt-3 overflow-x-auto pb-1 scrollbar-none">
              {product.images.map((img, idx) => (
                <button
                  key={idx}
                  onClick={() => setSelectedImage(idx)}
                  className={`relative w-14 h-14 rounded-lg overflow-hidden border-2 transition-all flex-shrink-0 ${
                    selectedImage === idx ? 'border-terracotta' : 'border-parchment opacity-70'
                  }`}
                >
                  <Image src={img} alt="" fill sizes="56px" className="object-cover" />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Right: Details */}
        <div className="md:w-1/2 p-5 sm:p-8 pb-safe flex flex-col justify-between md:overflow-y-auto">
          <div>
            <div className="text-[11px] uppercase tracking-wider text-terracotta font-semibold">
              {product.craftType} &middot; {product.regionProvenance}
            </div>

            <h2 className="font-serif text-xl sm:text-2xl font-medium text-charcoal mt-1">
              {product.name}
            </h2>

            <div className="flex items-baseline space-x-3 mt-2.5">
              <span className="font-serif text-2xl font-bold text-charcoal">
                ₹{currentPrice.toLocaleString('en-IN')}
              </span>
            </div>

            <p className="text-xs text-charcoal/75 mt-3 leading-relaxed">
              {product.shortDescription}
            </p>

            <div className="mt-4 p-3 bg-parchment/40 rounded-xl border border-parchment/80 text-xs text-charcoal/80 flex items-start space-x-2">
              <Sparkles className="w-4 h-4 text-terracotta flex-shrink-0 mt-0.5" />
              <span>{product.artisanNotes}</span>
            </div>

            {product.variants.length > 0 && (
              <div className="mt-4">
                <label className="block text-[11px] uppercase tracking-wider font-semibold text-charcoal mb-2">
                  Edition
                </label>
                <div className="flex flex-wrap gap-2">
                  {product.variants.map((variant) => (
                    <button
                      key={variant.id}
                      onClick={() => setSelectedVariant(variant)}
                      className={`min-h-[40px] text-xs px-3 py-1.5 rounded-lg border transition-all ${
                        selectedVariant?.id === variant.id
                          ? 'border-terracotta bg-terracotta/10 text-terracotta font-semibold'
                          : 'border-parchment bg-white text-charcoal/80 hover:border-charcoal'
                      }`}
                    >
                      {variant.name}
                    </button>
                  ))}
                </div>
              </div>
            )}

            <div className="mt-4 flex flex-wrap items-center gap-3">
              <label className="text-xs uppercase tracking-wider font-semibold text-charcoal">
                Quantity:
              </label>
              <div className="flex items-center bg-parchment/60 rounded-lg border border-parchment">
                <button
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  className="min-w-[38px] min-h-[38px] flex items-center justify-center text-charcoal hover:text-terracotta text-sm font-semibold"
                  aria-label="Decrease quantity"
                >
                  &minus;
                </button>
                <span className="text-xs font-semibold w-6 text-center">{quantity}</span>
                <button
                  onClick={() => setQuantity((q) => Math.min(product.stock, q + 1))}
                  className="min-w-[38px] min-h-[38px] flex items-center justify-center text-charcoal hover:text-terracotta text-sm font-semibold"
                  aria-label="Increase quantity"
                >
                  +
                </button>
              </div>
              <span className="text-[11px] text-charcoal/55">
                {product.stock} available
              </span>
            </div>
          </div>

          <div className="mt-6 pt-5 border-t border-parchment space-y-3">
            <div className="flex space-x-2.5">
              <button
                onClick={handleAdd}
                disabled={isAdded || product.stock === 0}
                className="flex-1 min-h-[48px] py-3 px-4 bg-brown hover:bg-terracotta text-ivory-50 rounded-xl text-xs uppercase tracking-widest font-semibold transition-all flex items-center justify-center space-x-2 shadow-sm disabled:opacity-50"
              >
                {isAdded ? (
                  <>
                    <Check className="w-4 h-4" />
                    <span>Added to Bag</span>
                  </>
                ) : (
                  <>
                    <ShoppingBag className="w-4 h-4" />
                    <span>Add to Bag</span>
                  </>
                )}
              </button>

              <button
                onClick={() => toggleWishlist(product)}
                className={`min-w-[48px] min-h-[48px] flex items-center justify-center rounded-xl border transition-all ${
                  isWishlisted
                    ? 'border-terracotta bg-terracotta/10 text-terracotta'
                    : 'border-parchment bg-white text-charcoal hover:border-terracotta'
                }`}
                aria-label="Wishlist"
              >
                <Heart className={`w-4 h-4 ${isWishlisted ? 'fill-current' : ''}`} />
              </button>
            </div>

            <Link
              href={`/product/${product.slug}`}
              onClick={onClose}
              className="w-full min-h-[40px] text-center text-xs text-charcoal/75 hover:text-terracotta font-medium tracking-wide flex items-center justify-center space-x-1"
            >
              <span>View Complete Provenance &amp; Details</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};
