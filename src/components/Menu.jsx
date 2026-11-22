import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { MENU, DELIVERY } from "../data/menu.js";
import { useCart } from "../context/CartContext.jsx";
import { waLink } from "../utils/whatsapp.js";
import Reveal from "./Reveal.jsx";
import MenuIcon from "./MenuIcon.jsx";

const VISIBLE_COUNT = 6;

export default function Menu() {
  const [activeCategory, setActiveCategory] = useState("Juices");
  const [showAll, setShowAll] = useState(false);
  const { cart, changeQty } = useCart();

  function selectCategory(cat) {
    setActiveCategory(cat);
    setShowAll(false);
  }

  const items = MENU[activeCategory];
  const visibleItems = showAll ? items : items.slice(0, VISIBLE_COUNT);
  const hiddenCount = items.length - visibleItems.length;

  return (
    <section className="menu" id="menu">
      <div className="section-inner">
        <Reveal as="h2" className="section-title">
          Our Menu
        </Reveal>
        <Reveal as="p" className="section-sub" delay={0.06}>
          Prices match our counter board exactly — no surprises.
        </Reveal>

        <Reveal className="menu-note" delay={0.1}>
          <div className="menu-note-row">
            <span className="menu-note-icon">🛵</span>
            <p>
              Prices above are for walk-in orders at our counter. Ordering ₹1000 or more?{" "}
              <a href={waLink("Hi! I'd like to place a bulk order (Rs 1000+) — is a discount available?")} target="_blank" rel="noreferrer">
                Message us on WhatsApp
              </a>{" "}
              for a bulk discount.
            </p>
          </div>
          <div className="menu-note-row">
            <span className="menu-note-icon">🚚</span>
            <p>
              Free delivery within {DELIVERY.freeRadiusKm}&nbsp;km of Tuni on orders of ₹{DELIVERY.freeMinOrder}+. Below that, or
              beyond {DELIVERY.freeRadiusKm}&nbsp;km, delivery is available with location-based charges.
            </p>
          </div>
        </Reveal>

        <div className="menu-tabs-wrap">
          <div className="menu-tabs">
            {Object.keys(MENU).map((cat) => (
              <button
                key={cat}
                className={`menu-tab ${cat === activeCategory ? "active" : ""}`}
                onClick={() => selectCategory(cat)}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            className="menu-list"
            key={activeCategory}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.25 }}
          >
            {visibleItems.map((item, i) => {
              const qty = cart[item.id] || 0;
              return (
                <motion.div
                  className="menu-item"
                  key={item.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3, delay: i * 0.04 }}
                  whileHover={{ x: 4 }}
                >
                  <div
                    className="menu-item-emoji"
                    style={{ background: `linear-gradient(160deg, ${item.gradient[0]}, ${item.gradient[1]}55)` }}
                  >
                    <MenuIcon id={item.id} size={46} />
                  </div>
                  <div className="menu-item-info">
                    <h4>{item.name}</h4>
                    <div className="menu-item-tag">{item.tag}</div>
                    <div className="menu-item-price">Rs {item.price}</div>
                  </div>
                  <div className="qty-control">
                    {qty === 0 ? (
                      <motion.button className="qty-add" whileTap={{ scale: 0.9 }} onClick={() => changeQty(item.id, 1)}>
                        ADD
                      </motion.button>
                    ) : (
                      <>
                        <motion.button className="qty-btn" whileTap={{ scale: 0.85 }} onClick={() => changeQty(item.id, -1)}>
                          −
                        </motion.button>
                        <motion.span
                          className="qty-val"
                          key={qty}
                          initial={{ scale: 1.3 }}
                          animate={{ scale: 1 }}
                          transition={{ duration: 0.2 }}
                        >
                          {qty}
                        </motion.span>
                        <motion.button className="qty-btn" whileTap={{ scale: 0.85 }} onClick={() => changeQty(item.id, 1)}>
                          +
                        </motion.button>
                      </>
                    )}
                  </div>
                </motion.div>
              );
            })}

            {(hiddenCount > 0 || showAll) && items.length > VISIBLE_COUNT && (
              <motion.button
                className="menu-more"
                whileTap={{ scale: 0.97 }}
                onClick={() => setShowAll((v) => !v)}
              >
                {showAll ? "Show less" : `Show ${hiddenCount} more`}
              </motion.button>
            )}
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
