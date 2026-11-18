import { motion } from "framer-motion";
import Reveal from "./Reveal.jsx";
import SectionBlobs from "./SectionBlobs.jsx";

const TILES = [
  { emoji: "🏪", bg: "#e8f3ea" },
  { emoji: "🍊", bg: "#fdebd8" },
  { emoji: "🧃", bg: "#e4f6e9" },
  { emoji: "🍉", bg: "#fde6e6" },
  { emoji: "🥗", bg: "#eef7e0" },
  { emoji: "🍍", bg: "#fdf6d8" },
  { emoji: "🥭", bg: "#fdecd0" },
  { emoji: "🎉", bg: "#eae6fb" },
];

export default function Gallery() {
  return (
    <section className="gallery" id="gallery">
      <SectionBlobs
        variant="orange"
        fruits={[
          { emoji: "🍇", top: "10%", right: "6%" },
          { emoji: "🍓", top: "72%", left: "5%", size: "1.5rem" },
        ]}
      />
      <div className="section-inner">
        <Reveal as="h2" className="section-title">
          A Glimpse of Our Stall
        </Reveal>
        <Reveal as="p" className="section-sub" delay={0.06}>
          Placeholder tiles — swap these for your own shop photos.
        </Reveal>
        <div className="gallery-grid">
          {TILES.map((t, i) => (
            <Reveal key={i} delay={0.04 * i}>
              <motion.div
                className="gallery-tile"
                style={{ background: t.bg }}
                whileHover={{ scale: 1.06, rotate: i % 2 === 0 ? -2 : 2 }}
                transition={{ duration: 0.2 }}
              >
                {t.emoji}
              </motion.div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
