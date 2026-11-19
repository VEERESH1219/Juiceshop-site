import { motion } from "framer-motion";
import JuiceGlass from "./JuiceGlass.jsx";
import Reveal from "./Reveal.jsx";
import SectionBlobs from "./SectionBlobs.jsx";

export default function About() {
  return (
    <section className="about" id="about">
      <SectionBlobs
        variant="pink"
        fruits={[
          { emoji: "🥭", top: "10%", right: "5%" },
          { emoji: "🍈", top: "75%", left: "4%", size: "1.4rem" },
        ]}
      />
      <div className="section-inner about-inner">
        <motion.div
          className="about-media"
          aria-hidden="true"
          initial={{ opacity: 0, scale: 0.85 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        >
          <JuiceGlass gradient={["#e3f3d9", "#5a7d3a"]} emoji="🥭" size={150} />
          <motion.div
            className="about-badge"
            animate={{ scale: [1, 1.04, 1] }}
            transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
          >
            <span className="about-badge-num">4+</span>
            <span className="about-badge-label">Years serving Tuni</span>
          </motion.div>
        </motion.div>

        <Reveal className="about-copy" delay={0.1}>
          <h2 className="section-title">Why customers love us</h2>
          <ul className="about-list">
            {[
              "100% fresh fruit, squeezed and made on the spot",
              "No added colours or preservatives, ever",
              "4+ years trusted on G.N.T Road, Tuni",
              "Catering for weddings, birthdays & office events",
            ].map((text, i) => (
              <motion.li
                key={text}
                initial={{ opacity: 0, x: -16 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: 0.1 + i * 0.1 }}
              >
                <span className="check">✓</span> {text}
              </motion.li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
