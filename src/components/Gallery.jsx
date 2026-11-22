import { motion } from "framer-motion";
import { useLanguage } from "../i18n/LanguageContext.jsx";
import Reveal from "./Reveal.jsx";
import SectionBlobs from "./SectionBlobs.jsx";

const TILES = [
  { emoji: "🏪", bg: "#e3efe4", tilt: -4 },
  { emoji: "🍊", bg: "#fbe3ca", tilt: 3 },
  { emoji: "🧃", bg: "#dcefe0", tilt: 2 },
  { emoji: "🍉", bg: "#f9d9d2", tilt: -3 },
  { emoji: "🥗", bg: "#e6efd4", tilt: 4 },
  { emoji: "🍍", bg: "#f8edc8", tilt: -2 },
  { emoji: "🥭", bg: "#fbe2c3", tilt: 3 },
  { emoji: "🎉", bg: "#e9ddf2", tilt: -3 },
];

export default function Gallery() {
  const { t } = useLanguage();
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
          {t("gallery.title")}
        </Reveal>
        <Reveal as="p" className="section-sub" delay={0.06}>
          {t("gallery.subtitle")}
        </Reveal>
        <div className="gallery-grid">
          {TILES.map((t, i) => (
            <Reveal key={i} delay={0.04 * i}>
              <motion.div
                className="gallery-tile"
                initial={{ rotate: t.tilt }}
                whileHover={{ scale: 1.08, rotate: 0 }}
                transition={{ duration: 0.2 }}
              >
                <div className="gallery-photo" style={{ background: t.bg }}>
                  {t.emoji}
                </div>
              </motion.div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
