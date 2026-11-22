import { motion } from "framer-motion";
import { Star } from "lucide-react";
import { useLanguage } from "../i18n/LanguageContext.jsx";
import Reveal from "./Reveal.jsx";
import SectionBlobs from "./SectionBlobs.jsx";

// Placeholder quotes — swap these for real customer reviews when you have them.
// textTe is a first-pass machine translation — have a native Telugu speaker proofread it.
const REVIEWS = [
  {
    name: "Priya R.",
    initial: "P",
    color: "#c2321a",
    text: "Freshest juice in Tuni, hands down. The avocado shake is unreal and they never skimp on fruit.",
    textTe: "తునిలో అత్యంత తాజా జ్యూస్, నిస్సందేహంగా. అవకాడో షేక్ అద్భుతం, పండ్ల విషయంలో వారు ఎప్పుడూ తక్కువ చేయరు.",
  },
  {
    name: "Karthik M.",
    initial: "K",
    color: "#2a9148",
    text: "Ordered for a birthday get-together — showed up on time, tasted exactly like the counter. Will book again.",
    textTe: "పుట్టినరోజు గెట్-టుగెదర్ కోసం ఆర్డర్ చేశాను — సమయానికి వచ్చింది, కౌంటర్‌లో లాగే రుచి ఉంది. మళ్ళీ బుక్ చేస్తాను.",
  },
  {
    name: "Lakshmi D.",
    initial: "L",
    color: "#d79b2e",
    text: "No added colour, you can actually taste the difference. My kids ask for the watermelon juice every evening.",
    textTe: "రంగు కలపలేదు, తేడాను నిజంగా రుచి చూడవచ్చు. నా పిల్లలు ప్రతి సాయంత్రం పుచ్చకాయ జ్యూస్ అడుగుతారు.",
  },
];

export default function Testimonials() {
  const { lang, t } = useLanguage();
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
        <Reveal as="h2" className="section-title">
          {t("testimonials.title")}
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
                <p className="testimonial-text">"{lang === "te" ? r.textTe : r.text}"</p>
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
