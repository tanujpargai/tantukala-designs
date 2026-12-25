'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Trash2, Plus, Minus, ArrowRight, ShoppingBag, Truck, Tag, ShieldCheck } from 'lucide-react';
import { useCart } from '@/context/CartContext';

export default function CartPage() {
  const {
    items,
    removeFromCart,
    updateQuantity,
    clearCart,
    subtotal,
    shippingFee,
    discountAmount,
    total,
    totalItems,
    couponCode,
    applyCoupon,
    removeCoupon,
    amountNeededForFreeShipping,
    freeShippingProgress,
  } = useCart();

  const [inputCoupon, setInputCoupon] = useState('');
  const [couponFeedback, setCouponFeedback] = useState<{ message: string; isError?: boolean } | null>(null);

  const handleApplyCoupon = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputCoupon.trim()) return;
    const res = applyCoupon(inputCoupon);
    setCouponFeedback({ message: res.message, isError: !res.success });
    if (res.success) setInputCoupon('');
  };

  if (items.length === 0) {
    return (
      <div className="py-20 sm:py-32 bg-ivory-100 min-h-[70dvh] flex items-center justify-center px-5">
        <div className="text-center max-w-md mx-auto">
          <div className="w-20 h-20 rounded-full bg-parchment/60 flex items-center justify-center text-charcoal/40 mx-auto mb-6">
            <ShoppingBag className="w-10 h-10" />
          </div>
          <h1 className="font-serif text-3xl font-medium text-charcoal">Your Bag is Empty</h1>
          <p className="text-sm text-charcoal/70 mt-2 mb-8 leading-relaxed">
            Every creation at Tantukala carries centuries of tacit cultural wisdom. Discover our living handlooms.
          </p>
          <Link
            href="/shop"
            className="w-full sm:w-auto min-h-[48px] px-8 py-4 rounded-full bg-terracotta text-white font-semibold text-xs uppercase tracking-widest hover:bg-terracotta-dark transition-all shadow-md inline-flex items-center justify-center space-x-2"
          >
            <span>Explore Curated Collection</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="py-8 sm:py-16 lg:py-20 bg-ivory-100 min-h-screen">
      <div className="max-w-[1360px] mx-auto px-4 sm:px-8 lg:px-16">
        <div className="mb-6 sm:mb-10">
          <span className="text-xs uppercase tracking-[0.24em] text-terracotta font-semibold block mb-1">
            Review Selection
          </span>
          <h1 className="font-serif text-2xl sm:text-4xl font-medium text-charcoal">
            Shopping Bag ({totalItems} {totalItems === 1 ? 'item' : 'items'})
          </h1>
        </div>

        {/* Free Shipping Progress */}
        <div className="bg-ivory-50 rounded-2xl border border-parchment p-4 mb-6 sm:mb-8 max-w-4xl shadow-sm text-xs">
          <div className="flex items-center justify-between gap-2 mb-2 font-medium text-charcoal">
            <span className="flex items-center space-x-1.5 min-w-0">
              <Truck className="w-4 h-4 text-terracotta flex-shrink-0" />
              <span className="leading-snug">
                {amountNeededForFreeShipping > 0
                  ? `Add ₹${amountNeededForFreeShipping.toLocaleString('en-IN')} more for complimentary Pan-India shipping`
                  : 'Complimentary insured shipping unlocked!'}
              </span>
            </span>
            <span className="font-bold text-terracotta flex-shrink-0">{freeShippingProgress}%</span>
          </div>
          <div className="w-full bg-parchment rounded-full h-2 overflow-hidden">
            <div
              className="bg-terracotta h-2 rounded-full transition-all duration-500"
              style={{ width: `${freeShippingProgress}%` }}
            />
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10">
          {/* Items Card (8 Cols) */}
          <div className="lg:col-span-8 bg-ivory-50 rounded-3xl border border-parchment overflow-hidden shadow-craft p-4 sm:p-8">
            <div className="divide-y divide-parchment">
              {items.map((item) => {
                const price =
                  item.variant?.priceOverride ?? item.product.salePrice ?? item.product.price;
                return (
                  <div
                    key={`${item.product.id}-${item.variant?.id}`}
                    className="py-5 first:pt-0 last:pb-0 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4"
                  >
                    <div className="flex items-start space-x-3.5 flex-1 min-w-0">
                      <div className="relative w-20 h-24 rounded-xl overflow-hidden bg-parchment flex-shrink-0 border border-parchment">
                        <Image
                          src={item.product.images[0] || '/media/p/bird-stole-1.jpg'}
                          alt={item.product.name}
                          fill
                          sizes="80px"
                          className="object-cover"
                        />
                      </div>
                      <div className="min-w-0 flex-1">
                        <span className="text-[10px] uppercase tracking-wider text-terracotta font-semibold block">
                          {item.product.craftType}
                        </span>
                        <h3 className="font-serif text-sm sm:text-base font-medium text-charcoal leading-snug">
                          <Link
                            href={`/product/${item.product.slug}`}
                            className="hover:text-terracotta transition-colors"
                          >
                            {item.product.name}
                          </Link>
                        </h3>
                        {item.variant && (
                          <p className="text-xs text-charcoal/60 mt-0.5">
                            Edition: {item.variant.name}
                          </p>
                        )}
                        <p className="text-xs font-semibold text-charcoal mt-1">
                          ₹{price.toLocaleString('en-IN')}
                        </p>
                      </div>
                    </div>

                    {/* Quantity, Line Total & Remove */}
                    <div className="flex items-center justify-between sm:justify-end sm:space-x-6 pt-2 sm:pt-0 border-t sm:border-t-0 border-parchment/40">
                      <div className="flex items-center bg-white rounded-xl border border-parchment shadow-sm">
                        <button
                          onClick={() =>
                            updateQuantity(item.product.id, item.quantity - 1, item.variant?.id)
                          }
                          className="min-w-[40px] min-h-[40px] flex items-center justify-center text-charcoal hover:text-terracotta"
                          aria-label="Decrease quantity"
                        >
                          <Minus className="w-3.5 h-3.5" />
                        </button>
                        <span className="text-xs font-semibold w-6 text-center">
                          {item.quantity}
                        </span>
                        <button
                          onClick={() =>
                            updateQuantity(item.product.id, item.quantity + 1, item.variant?.id)
                          }
                          className="min-w-[40px] min-h-[40px] flex items-center justify-center text-charcoal hover:text-terracotta"
                          aria-label="Increase quantity"
                        >
                          <Plus className="w-3.5 h-3.5" />
                        </button>
                      </div>

                      <div className="flex items-center space-x-3">
                        <span className="text-sm font-serif font-bold text-charcoal">
                          ₹{item.lineTotal.toLocaleString('en-IN')}
                        </span>
                        <button
                          onClick={() => removeFromCart(item.product.id, item.variant?.id)}
                          className="min-w-[40px] min-h-[40px] flex items-center justify-center text-charcoal/45 hover:text-terracotta transition-colors"
                          aria-label="Remove item"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="mt-6 sm:mt-8 pt-5 border-t border-parchment flex flex-wrap justify-between items-center gap-3 text-xs">
              <Link
                href="/shop"
                className="min-h-[40px] inline-flex items-center text-terracotta font-semibold hover:underline"
              >
                &larr; Continue Exploring
              </Link>
              <button
                onClick={clearCart}
                className="min-h-[40px] text-charcoal/55 hover:text-charcoal underline"
              >
                Clear entire bag
              </button>
            </div>
          </div>

          {/* Order Summary & Checkout Box (4 Cols) */}
          <div className="lg:col-span-4 space-y-6">
            <div className="bg-ivory-50 rounded-3xl border border-parchment p-5 sm:p-8 shadow-craft space-y-5">
              <h2 className="font-serif text-xl font-medium text-charcoal">Order Summary</h2>

              {/* Promo Coupon Form */}
              <div className="pt-1">
                {couponCode ? (
                  <div className="flex items-center justify-between p-3 rounded-xl bg-turmeric-50 border border-turmeric/40 text-xs text-charcoal">
                    <span className="flex items-center space-x-1.5 font-medium">
                      <Tag className="w-3.5 h-3.5 text-turmeric-dark" />
                      <span>Code &ldquo;{couponCode}&rdquo; Applied</span>
                    </span>
                    <button
                      onClick={removeCoupon}
                      className="text-xs text-terracotta hover:underline font-semibold px-2 py-1"
                    >
                      Remove
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleApplyCoupon} className="flex space-x-2">
                    <input
                      type="text"
                      value={inputCoupon}
                      onChange={(e) => setInputCoupon(e.target.value)}
                      placeholder="Coupon Code"
                      className="flex-1 min-w-0 min-h-[44px] text-xs px-3 py-2.5 rounded-xl bg-white border border-parchment focus:outline-none focus:border-terracotta"
                    />
                    <button
                      type="submit"
                      className="min-h-[44px] px-4 py-2.5 bg-charcoal text-white rounded-xl text-xs font-semibold hover:bg-terracotta transition-colors flex-shrink-0"
                    >
                      Apply
                    </button>
                  </form>
                )}
                {couponFeedback && (
                  <p
                    className={`text-[11px] mt-1.5 ${
                      couponFeedback.isError ? 'text-red-600' : 'text-forest font-medium'
                    }`}
                  >
                    {couponFeedback.message}
                  </p>
                )}
              </div>

              {/* Cost Breakdown */}
              <div className="space-y-2.5 text-xs text-charcoal/80 pt-3 border-t border-parchment">
                <div className="flex justify-between">
                  <span>Bag Subtotal</span>
                  <span className="font-medium text-charcoal">₹{subtotal.toLocaleString('en-IN')}</span>
                </div>
                {discountAmount > 0 && (
                  <div className="flex justify-between text-forest font-medium">
                    <span>Artisan Concession</span>
                    <span>-₹{discountAmount.toLocaleString('en-IN')}</span>
                  </div>
                )}
                <div className="flex justify-between">
                  <span>Insured Pan-India Transit</span>
                  <span>
                    {shippingFee === 0 ? (
                      <span className="text-forest font-semibold">Complimentary</span>
                    ) : (
                      `₹${shippingFee}`
                    )}
                  </span>
                </div>
                <div className="flex justify-between text-base font-serif font-bold text-charcoal pt-3 border-t border-parchment">
                  <span>Estimated Total</span>
                  <span>₹{total.toLocaleString('en-IN')}</span>
                </div>
              </div>

              {/* Checkout CTA */}
              <div className="pt-2">
                <Link
                  href="/checkout"
                  className="w-full min-h-[50px] py-4 rounded-2xl bg-brown hover:bg-terracotta text-ivory-50 font-medium text-xs uppercase tracking-[0.2em] transition-all duration-300 flex items-center justify-center space-x-2 shadow-md group"
                >
                  <span>Proceed to Checkout</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </Link>
              </div>

              <div className="flex items-center justify-center space-x-2 text-[11px] text-charcoal/60 pt-1">
                <ShieldCheck className="w-4 h-4 text-forest flex-shrink-0" />
                <span>Encrypted 256-bit Razorpay Checkout</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
