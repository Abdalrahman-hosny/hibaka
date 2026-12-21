"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import CartDrawer, { type CartData } from "./CartDrawer";

type Ctx = {
  cart: CartData | null;
  count: number;
  open: boolean;
  openCart: () => void;
  closeCart: () => void;
  refresh: () => Promise<void>;
  add: (productId: number, size: string, color: string, qty?: number) => Promise<void>;
  setQty: (lineId: number, qty: number) => Promise<void>;
  busy: boolean;
};

const CartContext = createContext<Ctx | null>(null);

export function useCart(): Ctx {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart outside provider");
  return ctx;
}

export default function CartProvider({ children }: { children: React.ReactNode }) {
  const [cart, setCart] = useState<CartData | null>(null);
  const [open, setOpen] = useState(false);
  const [busy, setBusy] = useState(false);

  const refresh = useCallback(async () => {
    try {
      const res = await fetch("/api/cart", { cache: "no-store" });
      if (res.ok) setCart((await res.json()) as CartData);
    } catch {
      /* keep previous state */
    }
  }, []);

  useEffect(() => {
    refresh();
  }, [refresh]);

  const add = useCallback(async (productId: number, size: string, color: string, qty = 1) => {
    setBusy(true);
    try {
      const res = await fetch("/api/cart", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ productId, size, color, qty }),
      });
      if (res.ok) setCart((await res.json()) as CartData);
      setOpen(true);
    } finally {
      setBusy(false);
    }
  }, []);

  const setQty = useCallback(async (lineId: number, qty: number) => {
    setBusy(true);
    try {
      const res = await fetch("/api/cart", {
        method: "PATCH",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ lineId, qty }),
      });
      if (res.ok) setCart((await res.json()) as CartData);
    } finally {
      setBusy(false);
    }
  }, []);

  const value = useMemo<Ctx>(
    () => ({
      cart,
      count: cart?.count ?? 0,
      open,
      openCart: () => setOpen(true),
      closeCart: () => setOpen(false),
      refresh,
      add,
      setQty,
      busy,
    }),
    [cart, open, refresh, add, setQty, busy]
  );

  return (
    <CartContext.Provider value={value}>
      {children}
      <CartDrawer />
    </CartContext.Provider>
  );
}
