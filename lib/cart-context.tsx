"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { getProduct, type Product } from "@/data/products";

export interface CartLine {
  /** Unique per configuration: slug + dial + strap + size */
  id: string;
  slug: string;
  dial: string;
  strap: string;
  size: number;
  quantity: number;
}

export interface CartLineDetailed extends CartLine {
  product: Product;
}

interface CartContextValue {
  lines: CartLineDetailed[];
  count: number;
  subtotal: number;
  addItem: (item: Omit<CartLine, "id" | "quantity">, quantity?: number) => void;
  updateQuantity: (id: string, quantity: number) => void;
  removeItem: (id: string) => void;
  clear: () => void;
  /** Briefly true after an item is added — used for header badge feedback */
  justAdded: boolean;
}

const CartContext = createContext<CartContextValue | null>(null);

const STORAGE_KEY = "aurelin-cart";

function lineId(item: Omit<CartLine, "id" | "quantity">): string {
  return `${item.slug}__${item.dial}__${item.strap}__${item.size}`;
}

export function CartProvider({ children }: { children: ReactNode }) {
  const [lines, setLines] = useState<CartLine[]>([]);
  const [justAdded, setJustAdded] = useState(false);
  const hydrated = useRef(false);
  const addedTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      // eslint-disable-next-line react-hooks/set-state-in-effect -- one-time localStorage → state sync after hydration
      if (raw) setLines(JSON.parse(raw) as CartLine[]);
    } catch {
      // Corrupt storage — start with an empty bag.
    }
    hydrated.current = true;
  }, []);

  useEffect(() => {
    if (!hydrated.current) return;
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(lines));
    } catch {
      // Storage unavailable (private mode) — cart still works in memory.
    }
  }, [lines]);

  const addItem = useCallback(
    (item: Omit<CartLine, "id" | "quantity">, quantity = 1) => {
      const id = lineId(item);
      setLines((prev) => {
        const existing = prev.find((l) => l.id === id);
        if (existing) {
          return prev.map((l) =>
            l.id === id ? { ...l, quantity: l.quantity + quantity } : l,
          );
        }
        return [...prev, { ...item, id, quantity }];
      });
      setJustAdded(true);
      if (addedTimer.current) clearTimeout(addedTimer.current);
      addedTimer.current = setTimeout(() => setJustAdded(false), 1800);
    },
    [],
  );

  const updateQuantity = useCallback((id: string, quantity: number) => {
    setLines((prev) =>
      quantity <= 0
        ? prev.filter((l) => l.id !== id)
        : prev.map((l) => (l.id === id ? { ...l, quantity } : l)),
    );
  }, []);

  const removeItem = useCallback((id: string) => {
    setLines((prev) => prev.filter((l) => l.id !== id));
  }, []);

  const clear = useCallback(() => setLines([]), []);

  const value = useMemo<CartContextValue>(() => {
    const detailed = lines
      .map((l) => ({ ...l, product: getProduct(l.slug) }))
      .filter((l): l is CartLineDetailed => l.product !== undefined);
    return {
      lines: detailed,
      count: detailed.reduce((n, l) => n + l.quantity, 0),
      subtotal: detailed.reduce((n, l) => n + l.quantity * l.product.price, 0),
      addItem,
      updateQuantity,
      removeItem,
      clear,
      justAdded,
    };
  }, [lines, addItem, updateQuantity, removeItem, clear, justAdded]);

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart(): CartContextValue {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used within CartProvider");
  return ctx;
}
