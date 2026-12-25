'use client';

import React, { useState, useEffect, Suspense } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useSearchParams } from 'next/navigation';
import {
  Package,
  Heart,
  MapPin,
  User,
  LogOut,
  ShieldCheck,
  ShoppingBag,
  Trash2,
  Truck,
} from 'lucide-react';
import { useAuth } from '@/context/AuthContext';
import { useWishlist } from '@/context/WishlistContext';
import { useCart } from '@/context/CartContext';
import { store } from '@/lib/store';
import { Order } from '@/types';

function AccountContent() {
  const searchParams = useSearchParams();
  const initialTab = searchParams.get('tab') || 'orders';

  const { user, isAdmin, logout, quickCustomerLogin, isLoggedIn } = useAuth();
  const { wishlistProducts, toggleWishlist } = useWishlist();
  const { addToCart } = useCart();

  const [activeTab, setActiveTab] = useState<string>(initialTab);
  const [orders, setOrders] = useState<Order[]>([]);

  useEffect(() => {
    setOrders(store.getOrders());
  }, []);

  useEffect(() => {
    if (searchParams.get('tab')) {
      setActiveTab(searchParams.get('tab') || 'orders');
    }
  }, [searchParams]);

  if (!isLoggedIn) {
    return (
      <div className="py-16 sm:py-32 bg-ivory-100 min-h-[70dvh] flex items-center justify-center px-4">
        <div className="text-center max-w-md w-full mx-auto bg-ivory-50 rounded-3xl border border-parchment p-6 sm:p-10 shadow-craft">
          <div className="w-16 h-16 rounded-full bg-parchment flex items-center justify-center text-charcoal/40 mx-auto mb-4">
            <User className="w-8 h-8" />
          </div>
          <h1 className="font-serif text-2xl font-medium text-charcoal">
            Patron Account Access
          </h1>
          <p className="text-xs text-charcoal/70 mt-2 mb-6">
            Sign in to view your orders, live courier dispatches, and saved wishlists.
          </p>
          <div className="space-y-3">
            <Link
              href="/login"
              className="w-full min-h-[46px] flex items-center justify-center py-3 rounded-xl bg-terracotta text-white font-semibold text-xs uppercase tracking-widest hover:bg-terracotta-dark transition-colors"
            >
              Sign In to Account
            </Link>
            <button
              onClick={quickCustomerLogin}
              className="w-full min-h-[46px] py-3 rounded-xl border border-parchment bg-white text-charcoal font-semibold text-xs uppercase tracking-widest hover:bg-parchment transition-colors"
            >
              Instant Demo Patron Login
            </button>
          </div>
        </div>
      </div>
    );
  }

  const accountTabs = [
    { id: 'orders', label: `Orders (${orders.length})`, fullLabel: `Order History (${orders.length})`, icon: Package },
    { id: 'wishlist', label: `Wishlist (${wishlistProducts.length})`, fullLabel: `Wishlist (${wishlistProducts.length})`, icon: Heart },
    { id: 'addresses', label: 'Addresses', fullLabel: 'Saved Addresses', icon: MapPin },
    { id: 'profile', label: 'Profile', fullLabel: 'Profile Credentials', icon: User },
  ];

  return (
    <div className="py-8 sm:py-16 lg:py-20 bg-ivory-100 min-h-screen">
      <div className="max-w-[1360px] mx-auto px-4 sm:px-8 lg:px-16">
        {/* Header Greeting */}
        <div className="bg-ivory-50 rounded-3xl border border-parchment p-5 sm:p-8 shadow-craft mb-6 sm:mb-10 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-xs uppercase tracking-widest text-terracotta font-semibold">
                Patron Portal
              </span>
              {isAdmin && (
                <span className="px-2 py-0.5 rounded-full bg-brown text-ivory-50 text-[10px] font-bold uppercase tracking-wider">
                  Curator Admin
                </span>
              )}
            </div>
            <h1 className="font-serif text-2xl sm:text-3xl font-medium text-charcoal mt-1">
              Namaste, {user?.fullName}
            </h1>
            <p className="text-xs text-charcoal/60 mt-0.5 break-all">{user?.email}</p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 self-stretch md:self-auto">
            {isAdmin && (
              <Link
                href="/admin"
                className="flex-1 md:flex-none min-h-[44px] px-4 py-2.5 rounded-xl bg-brown text-ivory-50 text-xs uppercase tracking-wider font-semibold hover:bg-terracotta transition-colors flex items-center justify-center space-x-1.5 shadow-sm"
              >
                <ShieldCheck className="w-4 h-4 text-turmeric-light" />
                <span>Admin Panel</span>
              </Link>
            )}
            <button
              onClick={logout}
              className="flex-1 md:flex-none min-h-[44px] px-4 py-2.5 rounded-xl border border-parchment bg-white text-charcoal/75 hover:text-charcoal hover:bg-parchment/60 transition-colors text-xs font-semibold flex items-center justify-center space-x-1.5"
            >
              <LogOut className="w-3.5 h-3.5" />
              <span>Sign Out</span>
            </button>
          </div>
        </div>

        {/* Account Tabs & Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 items-start">
          {/* Mobile Horizontal Scrollable Tab Strip / Desktop Sidebar (3 cols) */}
          <div className="lg:col-span-3 bg-ivory-50 rounded-2xl border border-parchment p-2 sm:p-3 shadow-craft flex lg:flex-col gap-1.5 overflow-x-auto scrollbar-none">
            {accountTabs.map((tab) => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`min-h-[44px] flex-shrink-0 lg:w-full flex items-center space-x-2 px-3.5 sm:px-4 py-2.5 rounded-xl text-xs font-semibold whitespace-nowrap transition-all ${
                    isActive
                      ? 'bg-brown text-ivory-50 shadow-sm'
                      : 'text-charcoal/70 hover:bg-parchment/50 hover:text-charcoal'
                  }`}
                >
                  <Icon className="w-4 h-4 flex-shrink-0" />
                  <span className="lg:hidden">{tab.label}</span>
                  <span className="hidden lg:inline">{tab.fullLabel}</span>
                </button>
              );
            })}
          </div>

          {/* Main Tab Content (9 cols) */}
          <div className="lg:col-span-9 min-w-0">
            {/* 1. ORDERS TAB */}
            {activeTab === 'orders' && (
              <div className="space-y-5 sm:space-y-6">
                <h2 className="font-serif text-xl font-medium text-charcoal">
                  Your Order History
                </h2>

                {orders.length === 0 ? (
                  <div className="py-14 text-center bg-ivory-50 rounded-3xl border border-parchment px-4">
                    <Package className="w-8 h-8 text-charcoal/30 mx-auto mb-2" />
                    <p className="text-sm text-charcoal">No previous orders placed yet.</p>
                    <Link
                      href="/shop"
                      className="mt-4 inline-flex items-center justify-center min-h-[44px] px-6 py-2 rounded-full bg-brown text-ivory-50 text-xs font-semibold"
                    >
                      Explore Collection
                    </Link>
                  </div>
                ) : (
                  orders.map((ord) => (
                    <div
                      key={ord.id}
                      className="bg-ivory-50 rounded-3xl border border-parchment p-5 sm:p-8 shadow-craft space-y-5"
                    >
                      {/* Order top bar — crisp 2x2 grid on mobile, 4-col row on sm+ */}
                      <div className="grid grid-cols-2 sm:grid-cols-4 pb-4 border-b border-parchment gap-3 text-xs">
                        <div>
                          <span className="text-[10px] uppercase text-charcoal/50 font-bold block">
                            Order Number
                          </span>
                          <span className="font-mono font-bold text-sm text-charcoal">
                            {ord.orderNumber}
                          </span>
                        </div>
                        <div>
                          <span className="text-[10px] uppercase text-charcoal/50 font-bold block">
                            Date
                          </span>
                          <span className="text-charcoal">
                            {new Date(ord.createdAt).toLocaleDateString('en-IN', {
                              day: 'numeric',
                              month: 'short',
                              year: 'numeric',
                            })}
                          </span>
                        </div>
                        <div>
                          <span className="text-[10px] uppercase text-charcoal/50 font-bold block">
                            Status
                          </span>
                          <span
                            className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold capitalize mt-0.5 ${
                              ord.status === 'delivered'
                                ? 'bg-forest/15 text-forest'
                                : ord.status === 'processing'
                                ? 'bg-turmeric/20 text-brown'
                                : 'bg-terracotta/15 text-terracotta'
                            }`}
                          >
                            {ord.status}
                          </span>
                        </div>
                        <div className="sm:text-right">
                          <span className="text-[10px] uppercase text-charcoal/50 font-bold block">
                            Total
                          </span>
                          <span className="font-serif font-bold text-sm text-charcoal">
                            ₹{ord.totalAmount.toLocaleString('en-IN')}
                          </span>
                        </div>
                      </div>

                      {/* Items */}
                      <div className="divide-y divide-parchment">
                        {ord.items.map((it) => (
                          <div key={it.id} className="py-3 flex items-start justify-between gap-3 text-xs">
                            <div className="flex items-start space-x-3 min-w-0">
                              <div className="relative w-12 h-14 rounded-lg overflow-hidden bg-parchment border border-parchment flex-shrink-0">
                                <Image src={it.productImage} alt={it.productName} fill sizes="48px" className="object-cover" />
                              </div>
                              <div className="min-w-0">
                                <h4 className="font-serif text-xs sm:text-sm font-medium text-charcoal leading-snug">
                                  {it.productName}
                                </h4>
                                {it.variantName && (
                                  <p className="text-[10px] text-terracotta mt-0.5">{it.variantName}</p>
                                )}
                                <span className="text-[11px] text-charcoal/60 block mt-0.5">
                                  Qty: {it.quantity}
                                </span>
                              </div>
                            </div>
                            <span className="font-semibold text-charcoal flex-shrink-0">
                              ₹{it.lineTotal.toLocaleString('en-IN')}
                            </span>
                          </div>
                        ))}
                      </div>

                      {/* Courier Tracking if available */}
                      {ord.trackingNumber && (
                        <div className="p-3.5 bg-parchment/40 rounded-xl border border-parchment text-xs text-charcoal flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                          <div className="flex items-start sm:items-center space-x-2 min-w-0">
                            <Truck className="w-4 h-4 text-terracotta flex-shrink-0 mt-0.5 sm:mt-0" />
                            <span className="break-words">
                              Carrier: <strong>{ord.carrier || 'Express Courier'}</strong> &bull; AWB:{' '}
                              <code className="font-mono">{ord.trackingNumber}</code>
                            </span>
                          </div>
                          <span className="text-forest font-semibold text-[11px] flex-shrink-0">
                            In Transit
                          </span>
                        </div>
                      )}
                    </div>
                  ))
                )}
              </div>
            )}

            {/* 2. WISHLIST TAB */}
            {activeTab === 'wishlist' && (
              <div className="space-y-6">
                <h2 className="font-serif text-xl font-medium text-charcoal">
                  Your Heirloom Wishlist ({wishlistProducts.length})
                </h2>

                {wishlistProducts.length === 0 ? (
                  <div className="py-14 text-center bg-ivory-50 rounded-3xl border border-parchment px-4">
                    <Heart className="w-8 h-8 text-charcoal/30 mx-auto mb-2" />
                    <p className="text-sm text-charcoal">Your wishlist is currently empty.</p>
                    <Link
                      href="/shop"
                      className="mt-4 inline-flex items-center justify-center min-h-[44px] px-6 py-2 rounded-full bg-brown text-ivory-50 text-xs font-semibold"
                    >
                      Browse Collection
                    </Link>
                  </div>
                ) : (
                  <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-5">
                    {wishlistProducts.map((p) => (
                      <div
                        key={p.id}
                        className="bg-ivory-50 rounded-2xl border border-parchment overflow-hidden p-4 flex flex-col justify-between space-y-3"
                      >
                        <Link
                          href={`/product/${p.slug}`}
                          className="relative aspect-[4/5] rounded-xl overflow-hidden bg-parchment block"
                        >
                          <Image src={p.images[0]} alt={p.name} fill sizes="(max-width: 640px) 100vw, 33vw" className="object-cover" />
                        </Link>
                        <div>
                          <span className="text-[10px] uppercase text-terracotta font-semibold">
                            {p.craftType}
                          </span>
                          <h4 className="font-serif text-sm font-medium text-charcoal line-clamp-2">
                            <Link href={`/product/${p.slug}`}>{p.name}</Link>
                          </h4>
                          <span className="font-serif font-bold text-sm text-charcoal block mt-1">
                            ₹{(p.salePrice ?? p.price).toLocaleString('en-IN')}
                          </span>
                        </div>
                        <div className="flex space-x-2 pt-1">
                          <button
                            onClick={() => addToCart(p, 1, p.variants[0])}
                            className="flex-1 min-h-[42px] py-2 rounded-xl bg-brown text-ivory-50 hover:bg-terracotta text-xs font-semibold transition-colors flex items-center justify-center space-x-1.5"
                          >
                            <ShoppingBag className="w-3.5 h-3.5" />
                            <span>Add to Bag</span>
                          </button>
                          <button
                            onClick={() => toggleWishlist(p)}
                            className="min-w-[42px] min-h-[42px] flex items-center justify-center rounded-xl border border-parchment bg-white text-charcoal/60 hover:text-terracotta transition-colors"
                            aria-label="Remove from wishlist"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}

            {/* 3. ADDRESSES TAB */}
            {activeTab === 'addresses' && (
              <div className="bg-ivory-50 rounded-3xl border border-parchment p-5 sm:p-8 shadow-craft space-y-5">
                <h2 className="font-serif text-xl font-medium text-charcoal">
                  Primary Delivery Address
                </h2>
                <div className="p-5 rounded-2xl bg-white border border-parchment max-w-md space-y-2 text-xs text-charcoal/80">
                  <div className="flex items-center justify-between font-semibold text-charcoal">
                    <span>{user?.fullName}</span>
                    <span className="px-2 py-0.5 rounded-full bg-parchment text-[10px]">Default</span>
                  </div>
                  <p>Flat 402, Samudra Towers, Worli Sea Face</p>
                  <p>Mumbai, Maharashtra - 400018</p>
                  <p>Country: India</p>
                  <p>Phone: {user?.phone || '+91 98201 44552'}</p>
                </div>
              </div>
            )}

            {/* 4. PROFILE TAB */}
            {activeTab === 'profile' && (
              <div className="bg-ivory-50 rounded-3xl border border-parchment p-5 sm:p-8 shadow-craft space-y-5">
                <h2 className="font-serif text-xl font-medium text-charcoal">
                  Profile Credentials
                </h2>
                <div className="max-w-md space-y-4 text-xs">
                  <div>
                    <label className="block text-charcoal font-semibold mb-1">Full Legal Name</label>
                    <input
                      type="text"
                      disabled
                      value={user?.fullName || ''}
                      className="w-full min-h-[44px] px-3.5 py-2.5 rounded-xl bg-white border border-parchment text-charcoal/80"
                    />
                  </div>
                  <div>
                    <label className="block text-charcoal font-semibold mb-1">Email</label>
                    <input
                      type="email"
                      disabled
                      value={user?.email || ''}
                      className="w-full min-h-[44px] px-3.5 py-2.5 rounded-xl bg-white border border-parchment text-charcoal/80"
                    />
                  </div>
                  <div>
                    <label className="block text-charcoal font-semibold mb-1">Account Role</label>
                    <span className="inline-block px-3 py-1 rounded-full bg-parchment text-charcoal font-semibold uppercase tracking-wider text-[10px]">
                      {user?.role}
                    </span>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default function AccountPage() {
  return (
    <Suspense fallback={<div className="py-24 text-center">Loading Account Portal...</div>}>
      <AccountContent />
    </Suspense>
  );
}
