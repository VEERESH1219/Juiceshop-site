import { motion, AnimatePresence } from "framer-motion";
import { useCart } from "../context/CartContext.jsx";
import { useLanguage } from "../i18n/LanguageContext.jsx";

export default function CartBar() {
  const { count, total, openCart } = useCart();
  const { t } = useLanguage();

  return (
    <AnimatePresence>
      {count > 0 && (
        <motion.div
          className="cart-bar visible"
          initial={{ y: 100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 100, opacity: 0 }}
          transition={{ type: "spring", stiffness: 300, damping: 28 }}
        >
          <div className="cart-bar-inner">
            <div className="cart-bar-info">
              <span>
                {count} {count === 1 ? t("cart.item") : t("cart.items")}
              </span>
              <motion.strong key={total} initial={{ scale: 1.25 }} animate={{ scale: 1 }}>
                Rs {total}
              </motion.strong>
            </div>
            <motion.button className="btn btn-primary" whileTap={{ scale: 0.95 }} onClick={openCart}>
              {t("cart.viewOrder")}
            </motion.button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
