import { createContext, useContext, useMemo, useState } from "react";
import { findItem } from "../data/menu.js";

const CartContext = createContext(null);

export function CartProvider({ children }) {
  const [cart, setCart] = useState({}); // id -> qty
  const [isOpen, setIsOpen] = useState(false);

  function changeQty(id, delta) {
    setCart((prev) => {
      const next = { ...prev };
      const qty = Math.max(0, (next[id] || 0) + delta);
      if (qty === 0) delete next[id];
      else next[id] = qty;
      return next;
    });
  }

  function clearCart() {
    setCart({});
  }

  const lines = useMemo(
    () =>
      Object.entries(cart).map(([id, qty]) => {
        const item = findItem(id);
        return { item, qty, subtotal: item.price * qty };
      }),
    [cart]
  );

  const total = useMemo(() => lines.reduce((sum, l) => sum + l.subtotal, 0), [lines]);
  const count = useMemo(() => lines.reduce((sum, l) => sum + l.qty, 0), [lines]);

  const value = {
    cart,
    lines,
    total,
    count,
    changeQty,
    clearCart,
    isOpen,
    openCart: () => setIsOpen(true),
    closeCart: () => setIsOpen(false),
  };

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used within a CartProvider");
  return ctx;
}
