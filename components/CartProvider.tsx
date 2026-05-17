'use client';

import { createContext, useContext, useEffect, useState, useCallback, useRef, ReactNode } from 'react';
import type { Cart } from '@/lib/shopify';

// =============================================================================
// Cart Context
// =============================================================================
// Lives at the root of the app (in layout.tsx). All cart UI consumes useCart().
// The cart ID persists in localStorage so the cart survives page reloads.
// Every cart mutation hits /api/cart endpoints (so the Storefront token stays
// hidden behind server routes — important security hygiene even though the
// token is "public").
// =============================================================================

const CART_ID_KEY = 'rowman_cart_id';

type CartContextValue = {
  cart: Cart | null;
  isOpen: boolean;
  isLoading: boolean;
  openCart: () => void;
  closeCart: () => void;
  addItem: (variantId: string, quantity?: number) => Promise<void>;
  updateItem: (lineId: string, quantity: number) => Promise<void>;
  removeItem: (lineId: string) => Promise<void>;
  itemCount: number;
};

const CartContext = createContext<CartContextValue | null>(null);

export function CartProvider({ children }: { children: ReactNode }) {
  const [cart, setCart] = useState<Cart | null>(null);
  const [isOpen, setIsOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const initialized = useRef(false);

  // On mount: if a cart ID exists in localStorage, hydrate it from Shopify
  useEffect(() => {
    if (initialized.current) return;
    initialized.current = true;

    const cartId = localStorage.getItem(CART_ID_KEY);
    if (!cartId) return;

    (async () => {
      try {
        const res = await fetch(`/api/cart?id=${encodeURIComponent(cartId)}`);
        if (!res.ok) {
          localStorage.removeItem(CART_ID_KEY);
          return;
        }
        const data = await res.json();
        if (data.cart) {
          setCart(data.cart);
        } else {
          // Cart expired or no longer exists in Shopify — clear stale id
          localStorage.removeItem(CART_ID_KEY);
        }
      } catch {
        // Network error on init — just ignore, cart stays null
      }
    })();
  }, []);

  // Lock body scroll when drawer is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => { document.body.style.overflow = ''; };
  }, [isOpen]);

  const openCart = useCallback(() => setIsOpen(true), []);
  const closeCart = useCallback(() => setIsOpen(false), []);

  const addItem = useCallback(async (variantId: string, quantity: number = 1) => {
    setIsLoading(true);
    try {
      const existingCartId = cart?.id ?? localStorage.getItem(CART_ID_KEY);

      const res = await fetch('/api/cart', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          action: existingCartId ? 'add' : 'create',
          cartId: existingCartId,
          variantId,
          quantity,
        }),
      });

      const data = await res.json();
      if (data.cart) {
        setCart(data.cart);
        localStorage.setItem(CART_ID_KEY, data.cart.id);
        setIsOpen(true); // open drawer after adding
      }
    } finally {
      setIsLoading(false);
    }
  }, [cart]);

  const updateItem = useCallback(async (lineId: string, quantity: number) => {
    if (!cart?.id) return;
    setIsLoading(true);
    try {
      const res = await fetch('/api/cart', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ action: 'update', cartId: cart.id, lineId, quantity }),
      });
      const data = await res.json();
      if (data.cart) setCart(data.cart);
    } finally {
      setIsLoading(false);
    }
  }, [cart]);

  const removeItem = useCallback(async (lineId: string) => {
    if (!cart?.id) return;
    setIsLoading(true);
    try {
      const res = await fetch('/api/cart', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ action: 'remove', cartId: cart.id, lineId }),
      });
      const data = await res.json();
      if (data.cart) setCart(data.cart);
    } finally {
      setIsLoading(false);
    }
  }, [cart]);

  const itemCount = cart?.totalQuantity ?? 0;

  return (
    <CartContext.Provider
      value={{ cart, isOpen, isLoading, openCart, closeCart, addItem, updateItem, removeItem, itemCount }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error('useCart must be used inside CartProvider');
  return ctx;
}
