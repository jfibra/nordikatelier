"use client";

import React, { createContext, useContext, useState, useEffect } from "react";
import type { Product } from "@/data/products";

export interface CartItem {
  product: Product;
  finish: string;
  qty: number;
}

interface CartContextValue {
  items: CartItem[];
  drawerOpen: boolean;
  setDrawerOpen: (open: boolean) => void;
  addToCart: (product: Product, finish: string, qty?: number) => void;
  updateQty: (id: string, finish: string, qty: number) => void;
  removeItem: (id: string, finish: string) => void;
  clearCart: () => void;
  totalCount: number;
  subtotal: number;
}

const CartContext = createContext<CartContextValue | null>(null);

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);
  const [drawerOpen, setDrawerOpen] = useState(false);

  useEffect(() => {
    try {
      const saved = localStorage.getItem("nordik_cart");
      if (saved) setItems(JSON.parse(saved));
    } catch {
      // ignore
    }
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem("nordik_cart", JSON.stringify(items));
    } catch {
      // ignore
    }
  }, [items]);

  const addToCart = (product: Product, finish: string, qty = 1) => {
    setItems((prev) => {
      const idx = prev.findIndex((i) => i.product.id === product.id && i.finish === finish);
      if (idx > -1) {
        return prev.map((i, n) => (n === idx ? { ...i, qty: i.qty + qty } : i));
      }
      return [...prev, { product, finish, qty }];
    });
    setDrawerOpen(true);
  };

  const updateQty = (id: string, finish: string, qty: number) => {
    if (qty <= 0) {
      removeItem(id, finish);
      return;
    }
    setItems((prev) =>
      prev.map((i) => (i.product.id === id && i.finish === finish ? { ...i, qty } : i))
    );
  };

  const removeItem = (id: string, finish: string) => {
    setItems((prev) => prev.filter((i) => !(i.product.id === id && i.finish === finish)));
  };

  const clearCart = () => setItems([]);
  const totalCount = items.reduce((sum, i) => sum + i.qty, 0);
  const subtotal = items.reduce((sum, i) => sum + i.product.price * i.qty, 0);

  return (
    <CartContext.Provider
      value={{
        items,
        drawerOpen,
        setDrawerOpen,
        addToCart,
        updateQty,
        removeItem,
        clearCart,
        totalCount,
        subtotal,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used within CartProvider");
  return ctx;
}
