"use client";

import React, { createContext, useContext, useSyncExternalStore } from "react";
import { PRODUCTS, type Product } from "@/data/boutique";

export interface CartItem {
  productId: string;
  slug: string;
  name: string;
  image: string;
  priceValue: number;
  priceFormatted: string;
  variant: string;
  quantity: number;
  selected: boolean;
}

export interface OrderSummary {
  orderNumber: string;
  customerFirstName: string;
  customerEmail: string;
  addressLabel: string;
  addressDetail: string;
  deliveryLabel: string;
  deliverySchedule: string;
  deliveryFee: number;
  paymentMethodLabel: string;
  transactionRef: string;
  assukAssur: boolean;
  totalAmount: number;
  itemCount: number;
  lineCount: number;
}

const STORAGE_KEY = "asuka_spirit_cart_v2";
const ORDER_STORAGE_KEY = "asuka_spirit_last_order_v1";

// Panier par défaut identique à la maquette Figma (total : 990.000 XOF, 4 lignes / 5 unités)
const DEFAULT_CART: CartItem[] = [
  {
    productId: PRODUCTS[0].id, // REVO CORP 5 - 500.000 XOF
    slug: PRODUCTS[0].slug,
    name: PRODUCTS[0].name,
    image: PRODUCTS[0].image,
    priceValue: PRODUCTS[0].priceValue,
    priceFormatted: PRODUCTS[0].priceFormatted,
    variant: "Standard",
    quantity: 1,
    selected: true,
  },
  {
    productId: PRODUCTS[4].id, // AS WATCH 1 - 70.000 x 2 = 140.000 XOF
    slug: PRODUCTS[4].slug,
    name: PRODUCTS[4].name,
    image: PRODUCTS[4].image,
    priceValue: PRODUCTS[4].priceValue,
    priceFormatted: PRODUCTS[4].priceFormatted,
    variant: "Standard",
    quantity: 2,
    selected: true,
  },
  {
    productId: PRODUCTS[3].id, // SHAKA X4 - 200.000 XOF
    slug: PRODUCTS[3].slug,
    name: PRODUCTS[3].name,
    image: PRODUCTS[3].image,
    priceValue: PRODUCTS[3].priceValue,
    priceFormatted: PRODUCTS[3].priceFormatted,
    variant: "Standard",
    quantity: 1,
    selected: true,
  },
  {
    productId: PRODUCTS[1].id, // FIFA R - 150.000 XOF
    slug: PRODUCTS[1].slug,
    name: PRODUCTS[1].name,
    image: PRODUCTS[1].image,
    priceValue: PRODUCTS[1].priceValue,
    priceFormatted: PRODUCTS[1].priceFormatted,
    variant: "Standard",
    quantity: 1,
    selected: true,
  },
];

export const DEFAULT_ORDER: OrderSummary = {
  orderNumber: "AS-2026-1049",
  customerFirstName: "Kofi",
  customerEmail: "kofi.mensah@gmail.com",
  addressLabel: "Domicile",
  addressDetail: "Domicile, Haie Vive",
  deliveryLabel: "Livraison express",
  deliverySchedule: "Demain, 13 oct., entre 9 h et 12 h au Domicile, Haie Vive.",
  deliveryFee: 0,
  paymentMethodLabel: "MTN MoMo",
  transactionRef: "MP261012.1402.A77",
  assukAssur: true,
  totalAmount: 990000,
  itemCount: 5,
  lineCount: 4,
};

let clientCartCache: CartItem[] | null = null;
let clientOrderCache: OrderSummary | null = null;
const listeners = new Set<() => void>();

function emitChange() {
  listeners.forEach((listener) => listener());
}

function readClientCart(): CartItem[] {
  if (clientCartCache !== null) return clientCartCache;
  if (typeof window === "undefined") return DEFAULT_CART;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as CartItem[];
      if (Array.isArray(parsed)) {
        clientCartCache = parsed.map((item) => ({
          ...item,
          selected: item.selected ?? true,
        }));
        return clientCartCache;
      }
    }
  } catch {
    // Ignorer un localStorage inaccessible
  }
  clientCartCache = DEFAULT_CART;
  return clientCartCache;
}

function writeClientCart(next: CartItem[]) {
  clientCartCache = next;
  if (typeof window !== "undefined") {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    } catch {
      // Ignorer
    }
  }
  emitChange();
}

function readClientOrder(): OrderSummary {
  if (clientOrderCache !== null) return clientOrderCache;
  if (typeof window === "undefined") return DEFAULT_ORDER;
  try {
    const raw = window.localStorage.getItem(ORDER_STORAGE_KEY);
    if (raw) {
      clientOrderCache = JSON.parse(raw) as OrderSummary;
      return clientOrderCache;
    }
  } catch {
    // Ignorer
  }
  clientOrderCache = DEFAULT_ORDER;
  return clientOrderCache;
}

function writeClientOrder(order: OrderSummary) {
  clientOrderCache = order;
  if (typeof window !== "undefined") {
    try {
      window.localStorage.setItem(ORDER_STORAGE_KEY, JSON.stringify(order));
    } catch {
      // Ignorer
    }
  }
  emitChange();
}

function subscribe(callback: () => void) {
  listeners.add(callback);
  return () => {
    listeners.delete(callback);
  };
}

function getServerCartSnapshot(): CartItem[] {
  return DEFAULT_CART;
}

function getServerOrderSnapshot(): OrderSummary {
  return DEFAULT_ORDER;
}

interface CartContextValue {
  items: CartItem[];
  lineCount: number;
  totalCount: number;
  totalAmount: number;
  selectedAmount: number;
  lastOrder: OrderSummary;
  addItem: (product: Product, variant: string, quantity?: number) => void;
  updateQuantity: (productId: string, variant: string, quantity: number) => void;
  toggleSelected: (productId: string, variant: string) => void;
  removeItem: (productId: string, variant: string) => void;
  clearCart: () => void;
  saveOrder: (order: OrderSummary) => void;
}

const CartContext = createContext<CartContextValue | null>(null);

export function CartProvider({ children }: { children: React.ReactNode }) {
  const items = useSyncExternalStore(
    subscribe,
    readClientCart,
    getServerCartSnapshot
  );
  const lastOrder = useSyncExternalStore(
    subscribe,
    readClientOrder,
    getServerOrderSnapshot
  );

  const lineCount = items.length;
  const totalCount = items.reduce((sum, item) => sum + item.quantity, 0);
  const totalAmount = items.reduce(
    (sum, item) => sum + item.priceValue * item.quantity,
    0
  );
  const selectedAmount = items
    .filter((item) => item.selected)
    .reduce((sum, item) => sum + item.priceValue * item.quantity, 0);

  function addItem(product: Product, variant: string, quantity = 1) {
    const current = readClientCart();
    const index = current.findIndex(
      (i) => i.productId === product.id && i.variant === variant
    );
    if (index >= 0) {
      writeClientCart(
        current.map((item, idx) =>
          idx === index
            ? { ...item, quantity: item.quantity + quantity, selected: true }
            : item
        )
      );
    } else {
      writeClientCart([
        ...current,
        {
          productId: product.id,
          slug: product.slug,
          name: product.name,
          image: product.image,
          priceValue: product.priceValue,
          priceFormatted: product.priceFormatted,
          variant,
          quantity,
          selected: true,
        },
      ]);
    }
  }

  function updateQuantity(productId: string, variant: string, quantity: number) {
    const current = readClientCart();
    if (quantity <= 0) {
      writeClientCart(
        current.filter(
          (i) => !(i.productId === productId && i.variant === variant)
        )
      );
      return;
    }
    writeClientCart(
      current.map((i) =>
        i.productId === productId && i.variant === variant
          ? { ...i, quantity }
          : i
      )
    );
  }

  function toggleSelected(productId: string, variant: string) {
    const current = readClientCart();
    writeClientCart(
      current.map((i) =>
        i.productId === productId && i.variant === variant
          ? { ...i, selected: !i.selected }
          : i
      )
    );
  }

  function removeItem(productId: string, variant: string) {
    const current = readClientCart();
    writeClientCart(
      current.filter(
        (i) => !(i.productId === productId && i.variant === variant)
      )
    );
  }

  function clearCart() {
    writeClientCart([]);
  }

  function saveOrder(order: OrderSummary) {
    writeClientOrder(order);
  }

  return (
    <CartContext.Provider
      value={{
        items,
        lineCount,
        totalCount,
        totalAmount,
        selectedAmount,
        lastOrder,
        addItem,
        updateQuantity,
        toggleSelected,
        removeItem,
        clearCart,
        saveOrder,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart(): CartContextValue {
  const ctx = useContext(CartContext);
  if (!ctx) {
    throw new Error("useCart doit être utilisé dans un CartProvider.");
  }
  return ctx;
}
