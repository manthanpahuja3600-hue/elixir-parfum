"use client";

import React, { createContext, useContext, useState, useCallback, useMemo } from "react";
import { FragranceId, FragranceSpec, FRAGRANCES } from "@/data/fragrances";

export type BottleSize = "50ml" | "100ml";

export interface CartItem {
  fragrance: FragranceSpec;
  size: BottleSize;
  quantity: number;
}

interface CartContextValue {
  items: CartItem[];
  isBagOpen: boolean;
  isCheckoutOpen: boolean;
  activeProduct: FragranceSpec | null;
  totalItems: number;
  subtotal: number;
  openBag: () => void;
  closeBag: () => void;
  openCheckout: () => void;
  closeCheckout: () => void;
  openProduct: (id: FragranceId) => void;
  closeProduct: () => void;
  addToBag: (id: FragranceId, size?: BottleSize, qty?: number) => void;
  updateQty: (id: FragranceId, size: BottleSize, delta: number) => void;
  removeItem: (id: FragranceId, size: BottleSize) => void;
  clearCart: () => void;
}

const CartContext = createContext<CartContextValue | null>(null);

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);
  const [isBagOpen, setIsBagOpen] = useState(false);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [activeProduct, setActiveProduct] = useState<FragranceSpec | null>(null);

  const openBag = useCallback(() => setIsBagOpen(true), []);
  const closeBag = useCallback(() => setIsBagOpen(false), []);
  const openCheckout = useCallback(() => {
    setIsBagOpen(false);
    setIsCheckoutOpen(true);
  }, []);
  const closeCheckout = useCallback(() => setIsCheckoutOpen(false), []);

  const openProduct = useCallback((id: FragranceId) => {
    const found = FRAGRANCES.find((f) => f.id === id) ?? null;
    setActiveProduct(found);
  }, []);
  const closeProduct = useCallback(() => setActiveProduct(null), []);

  const addToBag = useCallback((id: FragranceId, size: BottleSize = "100ml", qty = 1) => {
    const fragrance = FRAGRANCES.find((f) => f.id === id);
    if (!fragrance) return;
    setItems((prev) => {
      const idx = prev.findIndex((item) => item.fragrance.id === id && item.size === size);
      if (idx >= 0) {
        const next = [...prev];
        next[idx] = { ...next[idx], quantity: next[idx].quantity + qty };
        return next;
      }
      return [...prev, { fragrance, size, quantity: qty }];
    });
    setActiveProduct(null);
    setIsBagOpen(true);
  }, []);

  const updateQty = useCallback((id: FragranceId, size: BottleSize, delta: number) => {
    setItems((prev) =>
      prev
        .map((item) =>
          item.fragrance.id === id && item.size === size
            ? { ...item, quantity: item.quantity + delta }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  }, []);

  const removeItem = useCallback((id: FragranceId, size: BottleSize) => {
    setItems((prev) => prev.filter((item) => !(item.fragrance.id === id && item.size === size)));
  }, []);

  const clearCart = useCallback(() => setItems([]), []);

  const totalItems = useMemo(
    () => items.reduce((sum, item) => sum + item.quantity, 0),
    [items]
  );

  const subtotal = useMemo(
    () => items.reduce((sum, item) => sum + item.fragrance.prices[item.size] * item.quantity, 0),
    [items]
  );

  const value = useMemo(
    () => ({
      items,
      isBagOpen,
      isCheckoutOpen,
      activeProduct,
      totalItems,
      subtotal,
      openBag,
      closeBag,
      openCheckout,
      closeCheckout,
      openProduct,
      closeProduct,
      addToBag,
      updateQty,
      removeItem,
      clearCart,
    }),
    [
      items,
      isBagOpen,
      isCheckoutOpen,
      activeProduct,
      totalItems,
      subtotal,
      openBag,
      closeBag,
      openCheckout,
      closeCheckout,
      openProduct,
      closeProduct,
      addToBag,
      updateQty,
      removeItem,
      clearCart,
    ]
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used within CartProvider");
  return ctx;
}
