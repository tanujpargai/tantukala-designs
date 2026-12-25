'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import {
  Package,
  ShoppingCart,
  TrendingUp,
  AlertTriangle,
  Plus,
  Layers,
  FileEdit,
  Tag,
  MessageSquare,
  Users,
  BookOpen,
  Settings,
  ArrowRight,
} from 'lucide-react';
import { store } from '@/lib/store';
import {
  Order,
  Product,
  OrderStatus,
  Collection,
  Category,
  ArtisanStory,
  JournalPost,
  Coupon,
  ContactInquiry,
} from '@/types';

export default function AdminOverviewPage() {
  const [orders, setOrders] = useState<Order[]>([]);
  const [products, setProducts] = useState<Product[]>([]);
  const [collections, setCollections] = useState<Collection[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [artisans, setArtisans] = useState<ArtisanStory[]>([]);
  const [journalPosts, setJournalPosts] = useState<JournalPost[]>([]);
  const [coupons, setCoupons] = useState<Coupon[]>([]);
  const [inquiries, setInquiries] = useState<ContactInquiry[]>([]);
  const [subscribers, setSubscribers] = useState<string[]>([]);

  const syncAll = () => {
    setOrders(store.getOrders());
    setProducts(store.getProducts());
    setCollections(store.getCollections());
    setCategories(store.getCategories());
    setArtisans(store.getArtisans());
    setJournalPosts(store.getJournalPosts());
    setCoupons(store.getCoupons());
    setInquiries(store.getContactInquiries());
    setSubscribers(store.getSubscribers());
  };

  useEffect(() => {
    syncAll();
    window.addEventListener('tantukala-store-updated', syncAll);
    return () => window.removeEventListener('tantukala-store-updated', syncAll);
  }, []);

  const totalRevenue = orders.reduce((sum, o) => sum + o.totalAmount, 0);
  const pendingOrders = orders.filter((o) => o.status === 'pending' || o.status === 'confirmed');
  const lowStockProducts = products.filter((p) => p.stock <= 4);
  const newInquiries = inquiries.filter((i) => i.status === 'new');

  const handleStatusChange = (orderId: string, newStatus: OrderStatus) => {
    store.updateOrderStatus(orderId, newStatus);
    syncAll();
  };

  const controlModules = [
    {
      title: 'Products & Variants',
      count: `${products.length} Pieces`,
      desc: 'Add/edit products, galleries, hover videos, pricing, stock & variants',
      href: '/admin/products',
      icon: Package,
    },
    {
      title: 'Collections & Categories',
      count: `${collections.length} Collections • ${categories.length} Categories`,
      desc: 'Create or edit curated capsules and storefront filter categories',
      href: '/admin/collections',
      icon: Layers,
    },
    {
      title: 'Homepage, Hero & Videos',
      count: 'Live Hero & Spotlight',
      desc: 'Customize hero headlines, interactive study video reels & spotlight cards',
      href: '/admin/content',
      icon: FileEdit,
    },
    {
      title: 'Artisans, Crafts & Patterns',
      count: `${artisans.length} Artisans • ${journalPosts.length} Essays`,
      desc: 'Manage master artisan profiles, craft steps, pattern archive & journal',
      href: '/admin/content?tab=artisans',
      icon: Users,
    },
    {
      title: 'Orders & Discount Coupons',
      count: `${orders.length} Orders • ${coupons.length} Coupons`,
      desc: 'Process orders, assign courier AWB tracking & manage promo codes',
      href: '/admin/orders',
      icon: Tag,
    },
    {
      title: 'Inquiries & Subscribers',
      count: `${inquiries.length} Inquiries • ${subscribers.length} Subscribers`,
      desc: 'Read customer contact messages, custom commissions & newsletter list',
      href: '/admin/wholesale',
      icon: MessageSquare,
    },
  ];

  return (
    <div className="space-y-8">
      {/* Top Greeting & Quick Action */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <span className="text-xs uppercase tracking-widest text-terracotta font-semibold">
            Complete No-Code Site Control
          </span>
          <h1 className="font-serif text-2xl sm:text-3xl font-medium text-charcoal mt-1">
            Atelier Command Center
          </h1>
        </div>

        <div className="flex flex-wrap items-center gap-2.5 sm:gap-3">
          <Link
            href="/admin/products"
            className="min-h-[42px] px-4 py-2.5 rounded-xl bg-terracotta text-white font-semibold text-xs uppercase tracking-wider hover:bg-terracotta-dark transition-colors flex items-center space-x-1.5 shadow-sm"
          >
            <Plus className="w-4 h-4" />
            <span>Manage Products</span>
          </Link>
          <Link
            href="/admin/content"
            className="min-h-[42px] px-4 py-2.5 rounded-xl bg-brown text-ivory-50 font-semibold text-xs uppercase tracking-wider hover:bg-terracotta transition-colors flex items-center space-x-1.5 shadow-sm"
          >
            <FileEdit className="w-4 h-4" />
            <span>Edit Homepage &amp; CMS</span>
          </Link>
          <Link
            href="/admin/settings"
            className="min-h-[42px] px-4 py-2.5 rounded-xl border border-parchment bg-white text-charcoal font-semibold text-xs uppercase tracking-wider hover:bg-parchment/60 transition-colors flex items-center space-x-1.5"
          >
            <Settings className="w-4 h-4" />
            <span>Settings &amp; Backup</span>
          </Link>
        </div>
      </div>

      {/* 4 Primary Metric Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-5">
        <div className="bg-ivory-50 rounded-2xl border border-parchment p-4 sm:p-6 shadow-craft space-y-2">
          <div className="flex items-center justify-between text-charcoal/60 text-[11px] sm:text-xs gap-1">
            <span className="truncate">Gross Revenue</span>
            <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-lg bg-forest/15 text-forest flex items-center justify-center font-bold flex-shrink-0">
              ₹
            </div>
          </div>
          <div className="font-serif text-xl sm:text-3xl font-bold text-charcoal truncate">
            ₹{totalRevenue.toLocaleString('en-IN')}
          </div>
          <span className="text-[10px] sm:text-[11px] text-forest font-semibold flex items-center space-x-1">
            <TrendingUp className="w-3 h-3 flex-shrink-0" />
            <span>{orders.length} orders</span>
          </span>
        </div>

        <div className="bg-ivory-50 rounded-2xl border border-parchment p-4 sm:p-6 shadow-craft space-y-2">
          <div className="flex items-center justify-between text-charcoal/60 text-[11px] sm:text-xs gap-1">
            <span className="truncate">Inventory</span>
            <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-lg bg-terracotta/15 text-terracotta flex items-center justify-center flex-shrink-0">
              <Package className="w-4 h-4" />
            </div>
          </div>
          <div className="font-serif text-xl sm:text-3xl font-bold text-charcoal">
            {products.length} Works
          </div>
          <span className="text-[10px] sm:text-[11px] text-charcoal/65 block">
            {categories.length} categories &bull; {collections.length} chapters
          </span>
        </div>

        <div className="bg-ivory-50 rounded-2xl border border-parchment p-4 sm:p-6 shadow-craft space-y-2">
          <div className="flex items-center justify-between text-charcoal/60 text-[11px] sm:text-xs gap-1">
            <span className="truncate">Promotions</span>
            <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-lg bg-turmeric/20 text-brown flex items-center justify-center flex-shrink-0">
              <Tag className="w-4 h-4" />
            </div>
          </div>
          <div className="font-serif text-xl sm:text-3xl font-bold text-charcoal">
            {coupons.filter((c) => c.isActive).length} Coupons
          </div>
          <span className="text-[10px] sm:text-[11px] text-charcoal/65 block">
            {pendingOrders.length} awaiting dispatch
          </span>
        </div>

        <div className="bg-ivory-50 rounded-2xl border border-parchment p-4 sm:p-6 shadow-craft space-y-2">
          <div className="flex items-center justify-between text-charcoal/60 text-[11px] sm:text-xs gap-1">
            <span className="truncate">Client Inbox</span>
            <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-lg bg-brown/15 text-brown flex items-center justify-center flex-shrink-0">
              <MessageSquare className="w-4 h-4" />
            </div>
          </div>
          <div className="font-serif text-xl sm:text-3xl font-bold text-charcoal">
            {inquiries.length} Notes
          </div>
          <span className="text-[10px] sm:text-[11px] text-terracotta font-semibold block">
            {newInquiries.length} unread &bull; {subscribers.length} subs
          </span>
        </div>
      </div>

      {/* Quick Control Modules Grid */}
      <div>
        <h2 className="font-serif text-lg sm:text-xl font-medium text-charcoal mb-4">
          Site Control Modules (Edit Everything Without Touching Code)
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
          {controlModules.map((mod) => {
            const Icon = mod.icon;
            return (
              <Link
                key={mod.title}
                href={mod.href}
                className="group bg-ivory-50 hover:bg-white rounded-2xl sm:rounded-3xl border border-parchment hover:border-terracotta p-5 sm:p-6 shadow-craft transition-all flex flex-col justify-between space-y-4"
              >
                <div className="space-y-2.5">
                  <div className="flex items-center justify-between gap-2">
                    <span className="w-10 h-10 rounded-2xl bg-brown/10 text-brown group-hover:bg-terracotta group-hover:text-white transition-colors flex items-center justify-center flex-shrink-0">
                      <Icon className="w-5 h-5" />
                    </span>
                    <span className="text-[10px] uppercase tracking-wider font-bold text-terracotta bg-terracotta/10 px-2.5 py-1 rounded-full text-right">
                      {mod.count}
                    </span>
                  </div>
                  <h3 className="font-serif text-lg font-medium text-charcoal group-hover:text-terracotta transition-colors">
                    {mod.title}
                  </h3>
                  <p className="text-xs text-charcoal/65 leading-relaxed font-light">
                    {mod.desc}
                  </p>
                </div>

                <div className="pt-2 border-t border-parchment/60 flex items-center justify-between text-xs font-semibold text-brown group-hover:text-terracotta">
                  <span>Open Manager</span>
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                </div>
              </Link>
            );
          })}
        </div>
      </div>

      {/* Recent Orders Management Table */}
      <div className="bg-ivory-50 rounded-2xl sm:rounded-3xl border border-parchment shadow-craft overflow-hidden p-4 sm:p-8 space-y-5 sm:space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h2 className="font-serif text-lg sm:text-xl font-medium text-charcoal">
              Recent Customer Orders
            </h2>
            <p className="text-xs text-charcoal/60 mt-0.5">
              Live updates directly modify courier dispatch and order history.
            </p>
          </div>
          <Link
            href="/admin/orders"
            className="text-xs text-terracotta font-semibold hover:underline flex items-center space-x-1 min-h-[36px]"
          >
            <span>Open Orders &amp; Coupons &rarr;</span>
          </Link>
        </div>

        <div
          role="region"
          tabIndex={0}
          aria-label="Recent customer orders table"
          className="overflow-x-auto -mx-4 px-4 sm:mx-0 sm:px-0"
        >
          <table className="w-full min-w-[640px] text-left text-xs text-charcoal">
            <thead className="bg-parchment/40 text-charcoal/60 uppercase tracking-wider text-[10px]">
              <tr>
                <th className="p-3">Order Ref</th>
                <th className="p-3">Customer</th>
                <th className="p-3">Items</th>
                <th className="p-3">Total Amount</th>
                <th className="p-3">Fulfillment Status</th>
                <th className="p-3">Date</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-parchment/60">
              {orders.slice(0, 5).map((ord) => (
                <tr key={ord.id} className="hover:bg-white/60 transition-colors">
                  <td className="p-3 font-mono font-bold text-charcoal whitespace-nowrap">
                    {ord.orderNumber}
                  </td>
                  <td className="p-3">
                    <span className="font-medium block">{ord.customerName}</span>
                    <span className="text-[11px] text-charcoal/50">{ord.shippingAddress.city}</span>
                  </td>
                  <td className="p-3 text-charcoal/70 whitespace-nowrap">
                    {ord.items.length} {ord.items.length === 1 ? 'item' : 'items'}
                  </td>
                  <td className="p-3 font-serif font-bold text-charcoal whitespace-nowrap">
                    ₹{ord.totalAmount.toLocaleString('en-IN')}
                  </td>
                  <td className="p-3">
                    <select
                      value={ord.status}
                      onChange={(e) => handleStatusChange(ord.id, e.target.value as OrderStatus)}
                      className={`text-xs px-2.5 py-1.5 rounded-lg border focus:outline-none ${
                        ord.status === 'delivered'
                          ? 'bg-forest/15 border-forest text-forest font-semibold'
                          : ord.status === 'processing'
                          ? 'bg-turmeric/20 border-turmeric text-brown font-semibold'
                          : 'bg-white border-parchment text-charcoal'
                      }`}
                    >
                      <option value="pending">pending</option>
                      <option value="confirmed">confirmed</option>
                      <option value="processing">processing</option>
                      <option value="shipped">shipped</option>
                      <option value="delivered">delivered</option>
                      <option value="cancelled">cancelled</option>
                    </select>
                  </td>
                  <td className="p-3 text-charcoal/50 whitespace-nowrap">
                    {new Date(ord.createdAt).toLocaleDateString('en-IN', {
                      day: 'numeric',
                      month: 'short',
                    })}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Low Stock Atelier Alert */}
      {lowStockProducts.length > 0 && (
        <div className="bg-ivory-50 rounded-2xl sm:rounded-3xl border border-parchment p-4 sm:p-8 shadow-craft space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h3 className="font-serif text-base sm:text-lg font-medium text-charcoal flex items-center space-x-2">
              <AlertTriangle className="w-4 h-4 text-terracotta flex-shrink-0" />
              <span>Low Atelier Stock Alert (&le; 4 units)</span>
            </h3>
            <Link href="/admin/products" className="text-xs text-terracotta font-semibold hover:underline min-h-[36px] inline-flex items-center">
              Replenish Inventory &rarr;
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {lowStockProducts.map((p) => (
              <div
                key={p.id}
                className="p-3.5 rounded-2xl bg-white border border-parchment flex items-center justify-between text-xs"
              >
                <div className="min-w-0 pr-2">
                  <h4 className="font-serif font-medium text-charcoal truncate">{p.name}</h4>
                  <span className="text-[10px] text-terracotta uppercase">{p.sku}</span>
                </div>
                <span className="px-2.5 py-1 rounded-full bg-red-100 text-red-700 font-bold flex-shrink-0">
                  {p.stock} left
                </span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
