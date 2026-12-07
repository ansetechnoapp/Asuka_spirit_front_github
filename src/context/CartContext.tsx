"use client";

import { createContext, useContext, useMemo, useState } from "react";
import type { ReactNode } from "react";

export type CartItem = {
  id: string;
  name: string;
  subtitle: string;
  unitPrice: number;
  qty: number;
  image: string;
};

export type CatalogProduct = {
  id: string;
  name: string;
  subtitle: string;
  unitPrice: number;
  image: string;
  href: string;
};

export const CATALOG_PRODUCTS: Record<string, CatalogProduct> = {
  "revo-corp-5": {
    id: "revo-corp-5",
    name: "REVO CORP 5",
    subtitle: "Gamme REVO CORP · Ordinateur de bureau",
    unitPrice: 500000,
    image: "/images/products/revo-corp-5-hd.png",
    href: "#moniteurs",
  },
  "as-watch-1": {
    id: "as-watch-1",
    name: "AS WATCH 1",
    subtitle: "Gamme AS WATCH · Montre connectée",
    unitPrice: 70000,
    image: "/images/products/as-watch-1-pink.png",
    href: "#montres",
  },
  "as-watch-3": {
    id: "as-watch-3",
    name: "AS WATCH 3",
    subtitle: "Gamme AS WATCH · Montre connectée",
    unitPrice: 110000,
    image: "/images/products/as-watch-3-orange.png",
    href: "#montres",
  },
  "shaka-x4": {
    id: "shaka-x4",
    name: "SHAKA X4",
    subtitle: "Gamme AS GLASS · Lunettes connectées",
    unitPrice: 200000,
    image: "/images/products/lunettes.png",
    href: "#lunettes",
  },
  "fifa-r": {
    id: "fifa-r",
    name: "FIFA R",
    subtitle: "Gamme REVO Free · Portable",
    unitPrice: 150000,
    image: "/images/products/fifa-r.png",
    href: "#ordinateurs",
  },
  "chango-r": {
    id: "chango-r",
    name: "CHANGO R",
    subtitle: "Gamme REVO Free · Portable pro",
    unitPrice: 260000,
    image: "/images/products/chango-r.png",
    href: "#ordinateurs",
  },
  "shango-r-pro": {
    id: "shango-r-pro",
    name: "SHANGO R PRO",
    subtitle: "Gamme SHANGO · Portable professionnel",
    unitPrice: 350000,
    image: "/images/products/chango-r.png",
    href: "#ordinateurs",
  },
};

const INITIAL_CART: CartItem[] = [
  { ...CATALOG_PRODUCTS["revo-corp-5"], qty: 1 },
  { ...CATALOG_PRODUCTS["as-watch-1"], qty: 2 },
  { ...CATALOG_PRODUCTS["shaka-x4"], qty: 1 },
  { ...CATALOG_PRODUCTS["fifa-r"], qty: 1 },
];

export function formatXOF(amount: number): string {
  return `${amount.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ".")} XOF`;
}

type CartContextValue = {
  items: CartItem[];
  lineCount: number;
  badgeLabel: string;
  totalPrice: number;
  lastAddedName: string | null;
  addItem: (productId: string) => void;
  updateQty: (productId: string, delta: number) => void;
};

const CartContext = createContext<CartContextValue | null>(null);

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartItem[]>(INITIAL_CART);
  const [lastAddedName, setLastAddedName] = useState<string | null>(null);

  function addItem(productId: string) {
    const product = CATALOG_PRODUCTS[productId];
    if (!product) return;
    setItems((prev) => {
      const existing = prev.find((item) => item.id === productId);
      if (existing) {
        return prev.map((item) =>
          item.id === productId ? { ...item, qty: item.qty + 1 } : item
        );
      }
      return [...prev, { ...product, qty: 1 }];
    });
    setLastAddedName(product.name);
    window.setTimeout(() => {
      setLastAddedName((current) => (current === product.name ? null : current));
    }, 2200);
  }

  function updateQty(productId: string, delta: number) {
    setItems((prev) =>
      prev
        .map((item) =>
          item.id === productId ? { ...item, qty: Math.max(0, item.qty + delta) } : item
        )
        .filter((item) => item.qty > 0)
    );
  }

  const value = useMemo<CartContextValue>(() => {
    const lineCount = items.length;
    const totalPrice = items.reduce((sum, item) => sum + item.unitPrice * item.qty, 0);
    return {
      items,
      lineCount,
      badgeLabel: String(lineCount).padStart(2, "0"),
      totalPrice,
      lastAddedName,
      addItem,
      updateQty,
    };
  }, [items, lastAddedName]);

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) {
    throw new Error("useCart must be used within a CartProvider");
  }
  return ctx;
}
