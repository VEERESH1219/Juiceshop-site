import { motion } from "framer-motion";
import { Star } from "lucide-react";
import Reveal from "./Reveal.jsx";
import SectionBlobs from "./SectionBlobs.jsx";

// Placeholder quotes — swap these for real customer reviews when you have them.
const REVIEWS = [
  {
    name: "Priya R.",
    initial: "P",
    color: "#e8537b",
    text: "Freshest juice in Tuni, hands down. The avocado shake is unreal and they never skimp on fruit.",
  },
  {
    name: "Karthik M.",
    initial: "K",
    color: "#25a34f",
    text: "Ordered for a birthday get-together — showed up on time, tasted exactly like the counter. Will book again.",
  },
  {
    name: "Lakshmi D.",
    initial: "L",
    color: "#ff9a3c",
    text: "No added colour, you can actually taste the difference. My kids ask for the watermelon juice every evening.",
  },
];

export default function Testimonials() {
  return (
    <section className="testimonials" id="testimonials">
      <SectionBlobs
        variant="green"
        fruits={[
          { emoji: "🍇", top: "10%", left: "5%" },
          { emoji: "🍓", top: "72%", right: "6%", size: "1.4rem" },
        ]}
      />
      <div className="section-inner">
        <Reveal as="p" className="eyebrow eyebrow-center">
          Customer Love
        </Reveal>
        <Reveal as="h2" className="section-title" delay={0.08}>
          What Tuni is saying
        </Reveal>

        <div className="testimonial-grid">
          {REVIEWS.map((r, i) => (
            <Reveal key={r.name} delay={0.08 * i} className="testimonial-card-wrap">
              <motion.div className="testimonial-card" whileHover={{ y: -6, boxShadow: "0 20px 40px rgba(27,42,31,.16)" }}>
                <div className="testimonial-stars">
                  {Array.from({ length: 5 }).map((_, s) => (
                    <Star key={s} size={14} fill="#ffb648" stroke="#ffb648" />
                  ))}
                </div>
                <p className="testimonial-text">"{r.text}"</p>
                <div className="testimonial-author">
                  <span className="testimonial-avatar" style={{ background: r.color }}>
                    {r.initial}
                  </span>
                  <span>{r.name}</span>
                </div>
              </motion.div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
