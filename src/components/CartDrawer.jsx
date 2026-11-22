import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useCart } from "../context/CartContext.jsx";
import { buildOrderMessage, waLink } from "../utils/whatsapp.js";
import { deliveryNote } from "../data/menu.js";

export default function CartDrawer() {
  const { lines, total, isOpen, closeCart, clearCart } = useCart();
  const [name, setName] = useState("");

  function handleSend() {
    if (lines.length === 0) {
      alert("Please add at least one item to your order.");
      return;
    }
    const msg = buildOrderMessage(lines, total, name.trim());
    window.open(waLink(msg), "_blank");
  }

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className="cart-overlay open"
          onClick={closeCart}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
        >
          <motion.div
            className="cart-panel"
            onClick={(e) => e.stopPropagation()}
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", stiffness: 320, damping: 32 }}
          >
            <div className="cart-panel-head">
              <h3>Your Order</h3>
              <button className="cart-close" onClick={closeCart}>
                &times;
              </button>
            </div>

            <div className="cart-panel-body">
              {lines.length === 0 ? (
                <p className="cart-empty">
                  Your cart is empty.
                  <br />
                  Add something fresh from the menu!
                </p>
              ) : (
                <AnimatePresence initial={false}>
                  {lines.map((l) => (
                    <motion.div
                      className="cart-row"
                      key={l.item.id}
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: 20, height: 0 }}
                      transition={{ duration: 0.2 }}
                    >
                      <div>
                        <div className="cart-row-name">{l.item.name}</div>
                        <div className="cart-row-sub">
                          {l.qty} × Rs {l.item.price}
                        </div>
                      </div>
                      <strong>Rs {l.subtotal}</strong>
                    </motion.div>
                  ))}
                </AnimatePresence>
              )}
            </div>

            <div className="cart-panel-foot">
              <label className="cart-name-label">
                Your name
                <input
                  type="text"
                  placeholder="e.g. Ramesh"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                />
              </label>
              <div className="cart-panel-total">
                <span>Total</span>
                <motion.strong key={total} initial={{ scale: 1.2 }} animate={{ scale: 1 }}>
                  Rs {total}
                </motion.strong>
              </div>
              {lines.length > 0 && <p className="cart-delivery-note">{deliveryNote(total)}</p>}
              <motion.button className="btn btn-primary btn-full" whileTap={{ scale: 0.97 }} onClick={handleSend}>
                Send Order on WhatsApp
              </motion.button>
              {lines.length > 0 && (
                <button className="cart-clear" onClick={clearCart}>
                  Clear cart
                </button>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
