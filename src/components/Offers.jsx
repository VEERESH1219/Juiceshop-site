import { motion } from "framer-motion";
import { OFFERS } from "../data/menu.js";
import { waLink } from "../utils/whatsapp.js";
import { useLanguage } from "../i18n/LanguageContext.jsx";
import SectionBlobs from "./SectionBlobs.jsx";

export default function Offers() {
  const { lang } = useLanguage();
  return (
    <section className="offers">
      <SectionBlobs
        variant="orange"
        fruits={[
          { emoji: "🍉", top: "12%", right: "8%" },
          { emoji: "🍇", top: "65%", left: "6%", size: "1.5rem" },
        ]}
      />
      <div className="section-inner">
        <div className="offers-grid">
          {OFFERS.map((o, i) => (
            <motion.div
              key={o.id}
              className="offer-card"
              style={{ background: `linear-gradient(135deg, ${o.gradient[0]}, ${o.gradient[1]})` }}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.55, delay: 0.08 * i, ease: [0.22, 1, 0.36, 1] }}
              whileHover={{ y: -6, boxShadow: "0 22px 44px rgba(0,0,0,.22)" }}
            >
              {o.badge && <span className="offer-badge">{lang === "te" ? o.badgeTe : o.badge}</span>}
              <h3>{lang === "te" ? o.titleTe : o.title}</h3>
              <p>{lang === "te" ? o.bodyTe : o.body}</p>
              <motion.a
                href={o.href === "#whatsapp" ? waLink("Hi! I have a question about a group order.") : o.href}
                target={o.href === "#whatsapp" ? "_blank" : undefined}
                rel={o.href === "#whatsapp" ? "noreferrer" : undefined}
                className="btn btn-offer"
                whileTap={{ scale: 0.94 }}
              >
                {lang === "te" ? o.ctaTe : o.cta}
              </motion.a>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
