import { motion } from "framer-motion";
import { Star } from "lucide-react";
import { SHOP } from "../config.js";
import Reveal from "./Reveal.jsx";

export default function RateUs() {
  return (
    <Reveal className="rate-us" delay={0.08}>
      <div className="rate-us-stars">
        {Array.from({ length: 5 }).map((_, i) => (
          <motion.span
            key={i}
            initial={{ opacity: 0, scale: 0.4, rotate: -20 }}
            whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 + i * 0.07, type: "spring", stiffness: 300, damping: 14 }}
          >
            <Star size={22} fill="#ffb648" stroke="#ffb648" />
          </motion.span>
        ))}
      </div>
      <h3>Enjoyed your juice?</h3>
      <p>A quick Google review helps other folks in Tuni find us — takes 30 seconds.</p>
      <motion.a
        href={`https://search.google.com/local/writereview?q=${encodeURIComponent(SHOP.mapsQuery)}`}
        target="_blank"
        rel="noreferrer"
        className="btn btn-outline"
        whileHover={{ y: -2 }}
        whileTap={{ scale: 0.96 }}
      >
        Rate us on Google
      </motion.a>
    </Reveal>
  );
}
