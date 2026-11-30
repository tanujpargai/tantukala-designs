'use client';

import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import {
  ShoppingCart,
  Truck,
  Edit2,
  X,
  Plus,
  Trash2,
  Tag,
  Check,
} from 'lucide-react';
import { store } from '@/lib/store';
import { Order, OrderStatus, Coupon, Product } from '@/types';

export default function AdminOrdersPage() {
  const [activeTab, setActiveTab] = useState<'orders' | 'coupons'>('orders');
  const [orders, setOrders] = useState<Order[]>([]);
  const [coupons, setCoupons] = useState<Coupon[]>([]);
  const [products, setProducts] = useState<Product[]>([]);
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null);

  // Tracking edit state
  const [editingOrderId, setEditingOrderId] = useState<string | null>(null);
  const [carrierInput, setCarrierInput] = useState('');
  const [trackingInput, setTrackingInput] = useState('');

  // Manual Order Modal
  const [isManualOrderOpen, setIsManualOrderOpen] = useState(false);
  const [manualForm, setManualForm] = useState({
    customerName: '',
    customerEmail: '',
    customerPhone: '',
    streetAddress: '',
    city: 'New Delhi',
    state: 'Delhi',
    pincode: '110001',
    productId: '',
    quantity: 1,
    paymentMethod: 'Atelier Direct / UPI',
  });

  // Coupon Modal
  const [isCouponModalOpen, setIsCouponModalOpen] = useState(false);
  const [editingCoupon, setEditingCoupon] = useState<Coupon | null>(null);
  const [couponForm, setCouponForm] = useState({
    code: '',
    type: 'percent' as 'percent' | 'fixed',
    value: 10,
    minOrderAmount: 0,
    description: '',
    isActive: true,
  });

  const refreshData = () => {
    setOrders(store.getOrders());
    setCoupons(store.getCoupons());
    const prods = store.getProducts();
    setProducts(prods);
    if (!manualForm.productId && prods[0]) {
      setManualForm((prev) => ({ ...prev, productId: prods[0].id }));
    }
  };

  useEffect(() => {
    refreshData();
    window.addEventListener('tantukala-store-updated', refreshData);
    return () => window.removeEventListener('tantukala-store-updated', refreshData);
  }, []);

  const handleStatusChange = (orderId: string, newStatus: OrderStatus) => {
    store.updateOrderStatus(orderId, newStatus);
    refreshData();
  };

  const handleDeleteOrder = (orderId: string) => {
    if (confirm('Delete this order record from the archive?')) {
      store.deleteOrder(orderId);
      refreshData();
    }
  };

  const handleStartEditTracking = (ord: Order) => {
    setEditingOrderId(ord.id);
    setCarrierInput(ord.carrier || 'DTDC Express Air');
    setTrackingInput(
      ord.trackingNumber || `DTDC-IND-${Math.floor(1000000 + Math.random() * 9000000)}`
    );
  };

  const handleSaveTracking = (orderId: string) => {
    store.updateOrderStatus(orderId, 'shipped', {
      carrier: carrierInput,
      trackingNumber: trackingInput,
    });
    setEditingOrderId(null);
    refreshData();
  };

  const handleCreateManualOrder = (e: React.FormEvent) => {
    e.preventDefault();
    const prod = products.find((p) => p.id === manualForm.productId) || products[0];
    if (!prod) return;
    const unitPrice = prod.salePrice ?? prod.price;
    const qty = Math.max(1, Number(manualForm.quantity));
    const lineTotal = unitPrice * qty;

    store.createOrder({
      customerName: manualForm.customerName,
      customerEmail: manualForm.customerEmail,
      customerPhone: manualForm.customerPhone,
      shippingAddress: {
        fullName: manualForm.customerName,
        phone: manualForm.customerPhone,
        streetAddress: manualForm.streetAddress,
        city: manualForm.city,
        state: manualForm.state,
        pincode: manualForm.pincode,
        country: 'India',
      },
      items: [
        {
          id: `item-${Date.now()}`,
          productId: prod.id,
          productName: prod.name,
          productImage: prod.images[0] || '/media/p/bird-stole-1.jpg',
          price: unitPrice,
          quantity: qty,
          lineTotal,
        },
      ],
      subtotal: lineTotal,
      discountAmount: 0,
      shippingFee: 0,
      taxAmount: 0,
      totalAmount: lineTotal,
      status: 'confirmed',
      paymentStatus: 'captured',
      paymentMethod: manualForm.paymentMethod,
    });

    setIsManualOrderOpen(false);
    refreshData();
  };

  // Coupon handlers
  const handleOpenCreateCoupon = () => {
    setEditingCoupon(null);
    setCouponForm({
      code: '',
      type: 'percent',
      value: 10,
      minOrderAmount: 0,
      description: 'Special Atelier Patronage Discount',
      isActive: true,
    });
    setIsCouponModalOpen(true);
  };

  const handleOpenEditCoupon = (c: Coupon) => {
    setEditingCoupon(c);
    setCouponForm({
      code: c.code,
      type: c.type,
      value: c.value,
      minOrderAmount: c.minOrderAmount,
      description: c.description,
      isActive: c.isActive,
    });
    setIsCouponModalOpen(true);
  };

  const handleSaveCoupon = (e: React.FormEvent) => {
    e.preventDefault();
    const payload = {
      ...couponForm,
      code: couponForm.code.trim().toUpperCase(),
      value: Number(couponForm.value),
      minOrderAmount: Number(couponForm.minOrderAmount),
    };
    if (editingCoupon) {
      store.updateCoupon(editingCoupon.id, payload);
    } else {
      store.createCoupon(payload);
    }
    refreshData();
    setIsCouponModalOpen(false);
  };

  const filteredOrders = orders.filter((o) => {
    if (statusFilter !== 'all' && o.status !== statusFilter) return false;
    return true;
  });

  return (
    <div className="space-y-8">
      {/* Header & Mode Switcher */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <span className="text-xs uppercase tracking-widest text-terracotta font-semibold">
            Commerce, Logistics &amp; Promotions
          </span>
          <h1 className="font-serif text-2xl sm:text-3xl font-medium text-charcoal mt-1">
            Orders &amp; Discount Coupons
          </h1>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div className="flex bg-ivory-50 p-1 rounded-2xl border border-parchment text-xs">
            <button
              onClick={() => setActiveTab('orders')}
              className={`px-4 py-2 rounded-xl font-semibold flex items-center space-x-1.5 transition-all ${
                activeTab === 'orders'
                  ? 'bg-brown text-ivory-50 shadow-xs'
                  : 'text-charcoal/70 hover:text-charcoal'
              }`}
            >
              <ShoppingCart className="w-3.5 h-3.5" />
              <span>Orders ({orders.length})</span>
            </button>
            <button
              onClick={() => setActiveTab('coupons')}
              className={`px-4 py-2 rounded-xl font-semibold flex items-center space-x-1.5 transition-all ${
                activeTab === 'coupons'
                  ? 'bg-brown text-ivory-50 shadow-xs'
                  : 'text-charcoal/70 hover:text-charcoal'
              }`}
            >
              <Tag className="w-3.5 h-3.5" />
              <span>Coupons ({coupons.length})</span>
            </button>
          </div>

          {activeTab === 'orders' ? (
            <button
              onClick={() => setIsManualOrderOpen(true)}
              className="px-4 py-2.5 rounded-xl bg-terracotta text-white font-semibold text-xs uppercase tracking-wider hover:bg-terracotta-dark flex items-center space-x-1.5 shadow-sm"
            >
              <Plus className="w-4 h-4" />
              <span>Create Manual Order</span>
            </button>
          ) : (
            <button
              onClick={handleOpenCreateCoupon}
              className="px-4 py-2.5 rounded-xl bg-terracotta text-white font-semibold text-xs uppercase tracking-wider hover:bg-terracotta-dark flex items-center space-x-1.5 shadow-sm"
            >
              <Plus className="w-4 h-4" />
              <span>Add Coupon Code</span>
            </button>
          )}
        </div>
      </div>

      {/* TAB 1: ORDERS */}
      {activeTab === 'orders' && (
        <div className="space-y-5">
          {/* Status Filter Pills */}
          <div className="flex items-center space-x-1 bg-ivory-50 p-1.5 rounded-2xl border border-parchment overflow-x-auto text-xs w-fit">
            {['all', 'pending', 'confirmed', 'processing', 'shipped', 'delivered', 'cancelled'].map(
              (st) => (
                <button
                  key={st}
                  onClick={() => setStatusFilter(st)}
                  className={`px-3 py-1.5 rounded-xl capitalize font-medium transition-all ${
                    statusFilter === st
                      ? 'bg-charcoal text-white shadow-sm'
                      : 'text-charcoal/60 hover:text-charcoal'
                  }`}
                >
                  {st}
                </button>
              )
            )}
          </div>

          {/* Orders Table */}
          <div className="bg-ivory-50 rounded-3xl border border-parchment shadow-craft overflow-hidden p-6 sm:p-8">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs text-charcoal">
                <thead className="bg-parchment/40 text-charcoal/60 uppercase tracking-wider text-[10px]">
                  <tr>
                    <th className="p-3">Order Ref</th>
                    <th className="p-3">Customer &amp; Phone</th>
                    <th className="p-3">Address</th>
                    <th className="p-3">Items &amp; Amount</th>
                    <th className="p-3">Courier Logistics</th>
                    <th className="p-3">Status</th>
                    <th className="p-3 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-parchment/60">
                  {filteredOrders.map((ord) => (
                    <tr key={ord.id} className="hover:bg-white/60 transition-colors">
                      <td className="p-3">
                        <span className="font-mono font-bold text-charcoal block">
                          {ord.orderNumber}
                        </span>
                        <span className="text-[10px] text-charcoal/50">
                          {new Date(ord.createdAt).toLocaleDateString('en-IN', {
                            day: 'numeric',
                            month: 'short',
                          })}
                        </span>
                      </td>
                      <td className="p-3">
                        <span className="font-medium block">{ord.customerName}</span>
                        <span className="text-[11px] text-charcoal/60">{ord.customerPhone}</span>
                      </td>
                      <td className="p-3 max-w-xs text-charcoal/70">
                        <p className="truncate">{ord.shippingAddress.streetAddress}</p>
                        <p className="text-[10px] text-charcoal/50">
                          {ord.shippingAddress.city}, {ord.shippingAddress.state} -{' '}
                          {ord.shippingAddress.pincode}
                        </p>
                      </td>
                      <td className="p-3">
                        <span className="font-serif font-bold text-charcoal block">
                          ₹{ord.totalAmount.toLocaleString('en-IN')}
                        </span>
                        <span className="text-[10px] text-charcoal/50">
                          {ord.items.length} {ord.items.length === 1 ? 'creation' : 'creations'}
                        </span>
                      </td>
                      <td className="p-3">
                        {editingOrderId === ord.id ? (
                          <div className="space-y-1.5 p-2 bg-white rounded-xl border border-parchment">
                            <input
                              type="text"
                              value={carrierInput}
                              onChange={(e) => setCarrierInput(e.target.value)}
                              placeholder="Carrier"
                              className="w-full text-[10px] px-2 py-1 rounded border border-parchment"
                            />
                            <input
                              type="text"
                              value={trackingInput}
                              onChange={(e) => setTrackingInput(e.target.value)}
                              placeholder="AWB Number"
                              className="w-full text-[10px] px-2 py-1 rounded border border-parchment"
                            />
                            <div className="flex space-x-1">
                              <button
                                onClick={() => handleSaveTracking(ord.id)}
                                className="px-2 py-0.5 rounded bg-forest text-white text-[10px] font-semibold"
                              >
                                Save
                              </button>
                              <button
                                onClick={() => setEditingOrderId(null)}
                                className="px-2 py-0.5 rounded border border-parchment text-[10px]"
                              >
                                Cancel
                              </button>
                            </div>
                          </div>
                        ) : ord.trackingNumber ? (
                          <div className="flex items-center space-x-1.5">
                            <Truck className="w-3.5 h-3.5 text-terracotta" />
                            <div>
                              <span className="font-semibold text-charcoal block text-[11px]">
                                {ord.carrier}
                              </span>
                              <code className="text-[10px] text-charcoal/60">
                                {ord.trackingNumber}
                              </code>
                            </div>
                            <button
                              onClick={() => handleStartEditTracking(ord)}
                              className="text-charcoal/40 hover:text-charcoal ml-1"
                            >
                              <Edit2 className="w-3 h-3" />
                            </button>
                          </div>
                        ) : (
                          <button
                            onClick={() => handleStartEditTracking(ord)}
                            className="text-[11px] text-terracotta hover:underline font-semibold flex items-center space-x-1"
                          >
                            <Truck className="w-3.5 h-3.5" />
                            <span>Assign AWB</span>
                          </button>
                        )}
                      </td>
                      <td className="p-3">
                        <select
                          value={ord.status}
                          onChange={(e) => handleStatusChange(ord.id, e.target.value as OrderStatus)}
                          className={`text-xs px-2.5 py-1 rounded-lg border font-semibold focus:outline-none ${
                            ord.status === 'delivered'
                              ? 'bg-forest/15 border-forest text-forest'
                              : ord.status === 'processing'
                              ? 'bg-turmeric/20 border-turmeric text-brown'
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
                      <td className="p-3 text-right">
                        <div className="flex items-center justify-end space-x-1.5">
                          <button
                            onClick={() => setSelectedOrder(ord)}
                            className="px-2.5 py-1 rounded-lg border border-parchment bg-white hover:bg-parchment/60 text-xs font-medium"
                          >
                            View
                          </button>
                          <button
                            onClick={() => handleDeleteOrder(ord.id)}
                            className="p-1.5 rounded-lg border border-red-200 bg-white hover:bg-red-50 text-red-600"
                            title="Delete Order"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* TAB 2: PROMOTIONAL COUPONS & DISCOUNT CODES */}
      {activeTab === 'coupons' && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {coupons.map((c) => (
            <div
              key={c.id}
              className="bg-ivory-50 rounded-3xl border border-parchment p-6 shadow-craft flex flex-col justify-between space-y-4"
            >
              <div className="space-y-2.5">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-base font-bold text-brown bg-turmeric/20 px-3 py-1 rounded-xl border border-turmeric/40">
                    {c.code}
                  </span>
                  <button
                    onClick={() => {
                      store.updateCoupon(c.id, { isActive: !c.isActive });
                      refreshData();
                    }}
                    className={`px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider ${
                      c.isActive
                        ? 'bg-forest/15 text-forest'
                        : 'bg-charcoal/10 text-charcoal/50'
                    }`}
                  >
                    {c.isActive ? 'Active in Cart' : 'Disabled'}
                  </button>
                </div>

                <div className="font-serif text-xl font-medium text-charcoal">
                  {c.type === 'percent'
                    ? `${c.value}% Off Subtotal`
                    : `₹${c.value.toLocaleString('en-IN')} Flat Discount`}
                </div>

                <p className="text-xs text-charcoal/70 font-light">{c.description}</p>
                <p className="text-[11px] text-terracotta font-semibold">
                  {c.minOrderAmount > 0
                    ? `Min. Order: ₹${c.minOrderAmount.toLocaleString('en-IN')}`
                    : 'No Minimum Order Value'}
                </p>
              </div>

              <div className="pt-3 border-t border-parchment flex items-center justify-between text-xs">
                <button
                  onClick={() => handleOpenEditCoupon(c)}
                  className="px-3 py-1.5 rounded-xl bg-white border border-parchment font-semibold flex items-center space-x-1"
                >
                  <Edit2 className="w-3 h-3" />
                  <span>Edit Code</span>
                </button>
                <button
                  onClick={() => {
                    if (confirm(`Delete coupon ${c.code}?`)) {
                      store.deleteCoupon(c.id);
                      refreshData();
                    }
                  }}
                  className="p-1.5 rounded-xl border border-red-200 text-red-600 hover:bg-red-50"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Order Details Modal */}
      {selectedOrder && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-charcoal/70 backdrop-blur-sm">
          <div className="bg-ivory-50 rounded-3xl border border-parchment shadow-2xl w-full max-w-2xl p-6 sm:p-8 space-y-6 max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between border-b border-parchment pb-4">
              <div>
                <span className="text-xs uppercase tracking-widest text-terracotta font-bold">
                  Order Dossier
                </span>
                <h3 className="font-serif text-2xl text-charcoal font-medium">
                  {selectedOrder.orderNumber}
                </h3>
              </div>
              <button
                onClick={() => setSelectedOrder(null)}
                className="p-1.5 text-charcoal/60 hover:text-charcoal"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="grid grid-cols-2 gap-4 text-xs bg-parchment/40 p-4 rounded-2xl border border-parchment">
              <div>
                <span className="font-semibold block text-charcoal">Customer:</span>
                <p>{selectedOrder.customerName}</p>
                <p>{selectedOrder.customerEmail}</p>
                <p>{selectedOrder.customerPhone}</p>
              </div>
              <div>
                <span className="font-semibold block text-charcoal">Delivery Address:</span>
                <p>{selectedOrder.shippingAddress.streetAddress}</p>
                <p>
                  {selectedOrder.shippingAddress.city}, {selectedOrder.shippingAddress.state} -{' '}
                  {selectedOrder.shippingAddress.pincode}
                </p>
                <p>{selectedOrder.shippingAddress.country}</p>
              </div>
            </div>

            <div>
              <h4 className="font-serif text-sm font-semibold text-charcoal mb-3">Order Items</h4>
              <div className="divide-y divide-parchment text-xs">
                {selectedOrder.items.map((it) => (
                  <div key={it.id} className="py-2.5 flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                      <div className="relative w-10 h-12 rounded bg-parchment border border-parchment overflow-hidden">
                        <Image
                          src={it.productImage}
                          alt={it.productName}
                          fill
                          sizes="40px"
                          className="object-cover"
                        />
                      </div>
                      <div>
                        <span className="font-medium text-charcoal block">{it.productName}</span>
                        {it.variantName && (
                          <span className="text-[10px] text-terracotta block">{it.variantName}</span>
                        )}
                        <span className="text-charcoal/60 text-[11px]">Qty: {it.quantity}</span>
                      </div>
                    </div>
                    <span className="font-serif font-bold text-charcoal">
                      ₹{it.lineTotal.toLocaleString('en-IN')}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div className="pt-4 border-t border-parchment text-xs flex justify-between font-bold text-charcoal">
              <span>Total Amount Paid</span>
              <span>₹{selectedOrder.totalAmount.toLocaleString('en-IN')}</span>
            </div>
          </div>
        </div>
      )}

      {/* MANUAL ORDER CREATION MODAL */}
      {isManualOrderOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-charcoal/70 backdrop-blur-sm">
          <div className="bg-ivory-50 rounded-3xl border border-parchment shadow-2xl w-full max-w-lg p-6 sm:p-8 space-y-4 text-xs">
            <div className="flex items-center justify-between border-b border-parchment pb-3">
              <h3 className="font-serif text-2xl text-charcoal font-medium">
                Create Manual / Studio Order
              </h3>
              <button onClick={() => setIsManualOrderOpen(false)} className="p-1.5 text-charcoal/60">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleCreateManualOrder} className="space-y-3.5">
              <div>
                <label className="block font-semibold mb-1">Customer Full Name *</label>
                <input
                  type="text"
                  required
                  value={manualForm.customerName}
                  onChange={(e) => setManualForm({ ...manualForm, customerName: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl bg-white border border-parchment"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-semibold mb-1">Email *</label>
                  <input
                    type="email"
                    required
                    value={manualForm.customerEmail}
                    onChange={(e) => setManualForm({ ...manualForm, customerEmail: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl bg-white border border-parchment"
                  />
                </div>
                <div>
                  <label className="block font-semibold mb-1">Phone *</label>
                  <input
                    type="text"
                    required
                    value={manualForm.customerPhone}
                    onChange={(e) => setManualForm({ ...manualForm, customerPhone: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl bg-white border border-parchment"
                  />
                </div>
              </div>

              <div>
                <label className="block font-semibold mb-1">Street Address *</label>
                <input
                  type="text"
                  required
                  value={manualForm.streetAddress}
                  onChange={(e) => setManualForm({ ...manualForm, streetAddress: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl bg-white border border-parchment"
                />
              </div>

              <div className="grid grid-cols-3 gap-3">
                <div>
                  <label className="block font-semibold mb-1">City</label>
                  <input
                    type="text"
                    value={manualForm.city}
                    onChange={(e) => setManualForm({ ...manualForm, city: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl bg-white border border-parchment"
                  />
                </div>
                <div>
                  <label className="block font-semibold mb-1">State</label>
                  <input
                    type="text"
                    value={manualForm.state}
                    onChange={(e) => setManualForm({ ...manualForm, state: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl bg-white border border-parchment"
                  />
                </div>
                <div>
                  <label className="block font-semibold mb-1">Pincode</label>
                  <input
                    type="text"
                    value={manualForm.pincode}
                    onChange={(e) => setManualForm({ ...manualForm, pincode: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl bg-white border border-parchment"
                  />
                </div>
              </div>

              <div className="grid grid-cols-3 gap-3">
                <div className="col-span-2">
                  <label className="block font-semibold mb-1">Select Product</label>
                  <select
                    value={manualForm.productId}
                    onChange={(e) => setManualForm({ ...manualForm, productId: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl bg-white border border-parchment"
                  >
                    {products.map((p) => (
                      <option key={p.id} value={p.id}>
                        {p.name} (₹{(p.salePrice ?? p.price).toLocaleString('en-IN')})
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block font-semibold mb-1">Qty</label>
                  <input
                    type="number"
                    min={1}
                    value={manualForm.quantity}
                    onChange={(e) => setManualForm({ ...manualForm, quantity: Number(e.target.value) })}
                    className="w-full px-3 py-2 rounded-xl bg-white border border-parchment"
                  />
                </div>
              </div>

              <div className="flex justify-end space-x-3 pt-3 border-t border-parchment">
                <button
                  type="button"
                  onClick={() => setIsManualOrderOpen(false)}
                  className="px-4 py-2 rounded-xl border border-parchment bg-white font-semibold"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-xl bg-terracotta text-white font-semibold"
                >
                  Record Order
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* COUPON CREATE/EDIT MODAL */}
      {isCouponModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-charcoal/70 backdrop-blur-sm">
          <div className="bg-ivory-50 rounded-3xl border border-parchment shadow-2xl w-full max-w-md p-6 sm:p-8 space-y-4 text-xs">
            <div className="flex items-center justify-between border-b border-parchment pb-3">
              <h3 className="font-serif text-2xl text-charcoal font-medium">
                {editingCoupon ? `Edit ${editingCoupon.code}` : 'Create Promotional Coupon'}
              </h3>
              <button onClick={() => setIsCouponModalOpen(false)} className="p-1.5 text-charcoal/60">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSaveCoupon} className="space-y-4">
              <div>
                <label className="block font-semibold mb-1">Coupon Code (e.g. DIWALI20) *</label>
                <input
                  type="text"
                  required
                  value={couponForm.code}
                  onChange={(e) =>
                    setCouponForm({ ...couponForm, code: e.target.value.toUpperCase() })
                  }
                  className="w-full px-3 py-2 rounded-xl bg-white border border-parchment font-mono uppercase"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-semibold mb-1">Discount Type</label>
                  <select
                    value={couponForm.type}
                    onChange={(e) =>
                      setCouponForm({
                        ...couponForm,
                        type: e.target.value as 'percent' | 'fixed',
                      })
                    }
                    className="w-full px-3 py-2 rounded-xl bg-white border border-parchment"
                  >
                    <option value="percent">Percentage (%)</option>
                    <option value="fixed">Flat Amount (₹)</option>
                  </select>
                </div>
                <div>
                  <label className="block font-semibold mb-1">
                    {couponForm.type === 'percent' ? 'Discount %' : 'Flat Amount (₹)'}
                  </label>
                  <input
                    type="number"
                    required
                    value={couponForm.value}
                    onChange={(e) => setCouponForm({ ...couponForm, value: Number(e.target.value) })}
                    className="w-full px-3 py-2 rounded-xl bg-white border border-parchment"
                  />
                </div>
              </div>

              <div>
                <label className="block font-semibold mb-1">Minimum Cart Subtotal (₹)</label>
                <input
                  type="number"
                  value={couponForm.minOrderAmount}
                  onChange={(e) =>
                    setCouponForm({ ...couponForm, minOrderAmount: Number(e.target.value) })
                  }
                  className="w-full px-3 py-2 rounded-xl bg-white border border-parchment"
                />
              </div>

              <div>
                <label className="block font-semibold mb-1">Description</label>
                <input
                  type="text"
                  value={couponForm.description}
                  onChange={(e) => setCouponForm({ ...couponForm, description: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl bg-white border border-parchment"
                />
              </div>

              <label className="flex items-center space-x-2 cursor-pointer font-semibold">
                <input
                  type="checkbox"
                  checked={couponForm.isActive}
                  onChange={(e) => setCouponForm({ ...couponForm, isActive: e.target.checked })}
                  className="rounded text-terracotta"
                />
                <span>Coupon is Active in Checkout &amp; Cart</span>
              </label>

              <div className="flex justify-end space-x-3 pt-3 border-t border-parchment">
                <button
                  type="button"
                  onClick={() => setIsCouponModalOpen(false)}
                  className="px-4 py-2 rounded-xl border border-parchment bg-white font-semibold"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-xl bg-terracotta text-white font-semibold"
                >
                  Save Coupon
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
