'use client';

import React, { createContext, useContext, useState, useEffect } from 'react';
import { CartItem, Product, ProductVariant } from '@/types';
import { store } from '@/lib/store';
import { initialSiteSettings } from '@/lib/data/initialData';

interface CartContextType {
  items: CartItem[];
  addToCart: (product: Product, quantity?: number, variant?: ProductVariant) => void;
  removeFromCart: (productId: string, variantId?: string) => void;
  updateQuantity: (productId: string, quantity: number, variantId?: string) => void;
  clearCart: () => void;
  totalItems: number;
  subtotal: number;
  shippingFee: number;
  discountAmount: number;
  total: number;
  isCartOpen: boolean;
  openCart: () => void;
  closeCart: () => void;
  couponCode: string;
  applyCoupon: (code: string) => { success: boolean; message: string };
  removeCoupon: () => void;
  freeShippingThreshold: number;
  amountNeededForFreeShipping: number;
  freeShippingProgress: number;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

const CART_STORAGE_KEY = 'tantukala_cart_v1';

export const CartProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [items, setItems] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [couponCode, setCouponCode] = useState('');
  const [discountPercent, setDiscountPercent] = useState(0);
  const [flatDiscount, setFlatDiscount] = useState(0);
  const [isLoaded, setIsLoaded] = useState(false);
  const [settings, setSettings] = useState(initialSiteSettings);

  // Sync dynamic shipping rules from store
  useEffect(() => {
    const sync = () => setSettings(store.getSettings());
    sync();
    window.addEventListener('tantukala-store-updated', sync);
    return () => window.removeEventListener('tantukala-store-updated', sync);
  }, []);

  // Load cart from localStorage on mount
  useEffect(() => {
    try {
      const stored = localStorage.getItem(CART_STORAGE_KEY);
      if (stored) {
        setItems(JSON.parse(stored));
      }
    } catch (e) {
      console.error('Failed to load cart from storage', e);
    } finally {
      setIsLoaded(true);
    }
  }, []);

  // Save cart to localStorage
  useEffect(() => {
    if (!isLoaded) return;
    try {
      localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(items));
    } catch (e) {
      console.error('Failed to save cart to storage', e);
    }
  }, [items, isLoaded]);

  const addToCart = (product: Product, quantity = 1, variant?: ProductVariant) => {
    setItems((prevItems) => {
      const existingIndex = prevItems.findIndex(
        (item) => item.product.id === product.id && item.variant?.id === variant?.id
      );

      const price = variant?.priceOverride ?? product.salePrice ?? product.price;

      if (existingIndex > -1) {
        const updated = [...prevItems];
        const newQty = updated[existingIndex].quantity + quantity;
        updated[existingIndex] = {
          ...updated[existingIndex],
          quantity: newQty,
          lineTotal: newQty * price,
        };
        return updated;
      } else {
        return [
          ...prevItems,
          {
            product,
            variant,
            quantity,
            lineTotal: quantity * price,
          },
        ];
      }
    });

    setIsCartOpen(true);
  };

  const removeFromCart = (productId: string, variantId?: string) => {
    setItems((prev) =>
      prev.filter((item) => !(item.product.id === productId && item.variant?.id === variantId))
    );
  };

  const updateQuantity = (productId: string, quantity: number, variantId?: string) => {
    if (quantity <= 0) {
      removeFromCart(productId, variantId);
      return;
    }

    setItems((prev) =>
      prev.map((item) => {
        if (item.product.id === productId && item.variant?.id === variantId) {
          const price = item.variant?.priceOverride ?? item.product.salePrice ?? item.product.price;
          return {
            ...item,
            quantity,
            lineTotal: quantity * price,
          };
        }
        return item;
      })
    );
  };

  const clearCart = () => {
    setItems([]);
    setCouponCode('');
    setDiscountPercent(0);
    setFlatDiscount(0);
  };

  const totalItems = items.reduce((sum, item) => sum + item.quantity, 0);
  const subtotal = items.reduce((sum, item) => sum + item.lineTotal, 0);

  const applyCoupon = (code: string) => {
    const clean = code.trim().toUpperCase();
    const activeCoupons = store.getCoupons().filter((c) => c.isActive);
    const match = activeCoupons.find((c) => c.code.toUpperCase() === clean);

    if (!match) {
      const sampleCodes = activeCoupons.map((c) => c.code).join(', ');
      return {
        success: false,
        message: sampleCodes
          ? `Invalid promotional code. Active codes: ${sampleCodes}`
          : 'Invalid promotional code.',
      };
    }

    if (match.minOrderAmount > 0 && subtotal < match.minOrderAmount) {
      return {
        success: false,
        message: `Coupon ${match.code} requires a minimum order of ₹${match.minOrderAmount.toLocaleString('en-IN')}.`,
      };
    }

    setCouponCode(match.code);
    if (match.type === 'percent') {
      setDiscountPercent(match.value);
      setFlatDiscount(0);
      return { success: true, message: `${match.value}% discount (${match.code}) applied!` };
    } else {
      setFlatDiscount(match.value);
      setDiscountPercent(0);
      return { success: true, message: `₹${match.value.toLocaleString('en-IN')} discount (${match.code}) applied!` };
    }
  };

  const removeCoupon = () => {
    setCouponCode('');
    setDiscountPercent(0);
    setFlatDiscount(0);
  };

  const calculatedDiscount =
    discountPercent > 0
      ? Math.round((subtotal * discountPercent) / 100)
      : flatDiscount > 0
      ? Math.min(flatDiscount, subtotal)
      : 0;

  const freeThreshold = settings.freeShippingThreshold ?? 4999;
  const standardRate = settings.standardShippingRate ?? 199;

  const shippingFee = subtotal >= freeThreshold || subtotal === 0 ? 0 : standardRate;
  const total = Math.max(0, subtotal - calculatedDiscount + shippingFee);

  const amountNeededForFreeShipping = Math.max(0, freeThreshold - subtotal);
  const freeShippingProgress = Math.min(100, Math.round((subtotal / Math.max(1, freeThreshold)) * 100));

  return (
    <CartContext.Provider
      value={{
        items,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
        totalItems,
        subtotal,
        shippingFee,
        discountAmount: calculatedDiscount,
        total,
        isCartOpen,
        openCart: () => setIsCartOpen(true),
        closeCart: () => setIsCartOpen(false),
        couponCode,
        applyCoupon,
        removeCoupon,
        freeShippingThreshold: freeThreshold,
        amountNeededForFreeShipping,
        freeShippingProgress,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
};
