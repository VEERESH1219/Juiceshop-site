import { motion } from "framer-motion";
import { getAllItems, POPULAR_IDS } from "../data/menu.js";
import { useCart } from "../context/CartContext.jsx";
import JuiceGlass from "./JuiceGlass.jsx";
import Reveal from "./Reveal.jsx";
import SectionBlobs from "./SectionBlobs.jsx";

export default function BestJuices() {
  const { changeQty, openCart } = useCart();
  const all = getAllItems();
  const items = POPULAR_IDS.map((id) => all.find((i) => i.id === id)).filter(Boolean);

  return (
    <section className="popular">
      <SectionBlobs
        variant="pink"
        fruits={[
          { emoji: "🍓", top: "8%", left: "4%" },
          { emoji: "🍊", top: "70%", right: "6%" },
          { emoji: "🥝", top: "20%", right: "14%", size: "1.4rem" },
        ]}
      />
      <div className="section-inner">
        <Reveal as="p" className="eyebrow eyebrow-center">
          Customer Favourites
        </Reveal>
        <Reveal as="h2" className="section-title" delay={0.08}>
          Our Best Juices
        </Reveal>
        <Reveal as="p" className="section-sub" delay={0.14}>
          Our most-loved flavours, crafted fresh from real fruit, every day.
        </Reveal>

        <div className="popular-grid">
          {items.map((item, i) => (
            <Reveal key={item.id} delay={0.08 * i} className="popular-card-wrap">
              <motion.div
                className="popular-card"
                whileHover={{ y: -8, boxShadow: "0 20px 40px rgba(27,42,31,.16)" }}
                transition={{ duration: 0.25 }}
              >
                <div
                  className="popular-img"
                  style={{ background: `linear-gradient(160deg, ${item.gradient[0]}, ${item.gradient[1]}33)` }}
                >
                  <JuiceGlass gradient={item.gradient} emoji={item.emoji} size={92} />
                </div>
                <div className="popular-body">
                  <h4>{item.name}</h4>
                  <div className="popular-price">Rs {item.price}</div>
                  <motion.button
                    className="popular-add"
                    whileTap={{ scale: 0.92 }}
                    onClick={() => {
                      changeQty(item.id, 1);
                      openCart();
                    }}
                  >
                    + Add
                  </motion.button>
                </div>
              </motion.div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
