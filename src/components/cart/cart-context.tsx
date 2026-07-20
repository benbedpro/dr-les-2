"use client";

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  useSyncExternalStore,
} from "react";
import * as store from "@/components/cart/cart-store";
import type { CartLine } from "@/lib/types";

type CartContextValue = {
  lines: CartLine[];
  /** Nombre total d'articles, badge de l'en-tête. */
  count: number;
  subtotalCents: number;
  isOpen: boolean;
  openCart: () => void;
  closeCart: () => void;
  addLine: (line: Omit<CartLine, "lineId">) => void;
  removeLine: (lineId: string) => void;
  setQuantity: (lineId: string, quantity: number) => void;
  clear: () => void;
};

const CartContext = createContext<CartContextValue | null>(null);

export function CartProvider({ children }: { children: React.ReactNode }) {
  const lines = useSyncExternalStore(
    store.subscribe,
    store.getSnapshot,
    store.getServerSnapshot,
  );
  const [isOpen, setIsOpen] = useState(false);

  const openCart = useCallback(() => setIsOpen(true), []);
  const closeCart = useCallback(() => setIsOpen(false), []);

  // Ajouter au panier ouvre le tiroir : le client voit immédiatement le
  // résultat de son action.
  const addLine = useCallback(
    (line: Omit<CartLine, "lineId">) => {
      store.addLine(line);
      setIsOpen(true);
    },
    [],
  );

  const value = useMemo<CartContextValue>(
    () => ({
      lines,
      count: lines.reduce((sum, l) => sum + l.quantity, 0),
      subtotalCents: lines.reduce((sum, l) => sum + l.priceCents * l.quantity, 0),
      isOpen,
      openCart,
      closeCart,
      addLine,
      removeLine: store.removeLine,
      setQuantity: store.setQuantity,
      clear: store.clear,
    }),
    [lines, isOpen, openCart, closeCart, addLine],
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error("useCart doit être utilisé à l'intérieur de <CartProvider>");
  }
  return context;
}
