import { motion } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { waLink } from "../utils/whatsapp.js";
import { SHOP } from "../config.js";
import heroFruits from "../assets/hero-fruits.jpg";

const fadeUp = {
  hidden: { opacity: 0, y: 22 },
  show: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, delay: 0.1 + i * 0.12, ease: [0.22, 1, 0.36, 1] },
  }),
};

export default function Hero() {
  return (
    <section className="hero" id="home">
      <div className="hero-bg" aria-hidden="true" style={{ backgroundImage: `url(${heroFruits})` }} />
      <div className="hero-decor" aria-hidden="true">
        <motion.span className="float f1" animate={{ y: [0, -16, 0], rotate: [0, 10, 0] }} transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}>🍓</motion.span>
        <motion.span className="float f2" animate={{ y: [0, -12, 0], rotate: [0, -8, 0] }} transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 0.8 }}>🍊</motion.span>
        <motion.span className="float f3" animate={{ y: [0, -14, 0], rotate: [0, 12, 0] }} transition={{ duration: 7, repeat: Infinity, ease: "easeInOut", delay: 0.4 }}>🥭</motion.span>
        <motion.span className="float f4" animate={{ y: [0, -10, 0], rotate: [0, -10, 0] }} transition={{ duration: 5.5, repeat: Infinity, ease: "easeInOut", delay: 1.2 }}>🍉</motion.span>
        <motion.span className="float f5" animate={{ y: [0, -18, 0], rotate: [0, 8, 0] }} transition={{ duration: 6.5, repeat: Infinity, ease: "easeInOut", delay: 1.6 }}>🍇</motion.span>
      </div>

      <div className="hero-inner">
        <div className="hero-copy">
          <motion.p className="eyebrow" custom={0} initial="hidden" animate="show" variants={fadeUp}>
            Freshly Squeezed - Open daily until 11:00 PM
          </motion.p>
          <motion.h1 custom={1} initial="hidden" animate="show" variants={fadeUp}>
            Squeeze the Day.
            <br />
            Taste <span className="accent">Fresh</span>.
          </motion.h1>
          <motion.p className="hero-sub" custom={2} initial="hidden" animate="show" variants={fadeUp}>
            100% fresh fruit, made on the spot — no added colour, no preservatives. Order
            ahead on WhatsApp and skip the wait.
          </motion.p>
          <motion.div className="hero-cta" custom={3} initial="hidden" animate="show" variants={fadeUp}>
            <motion.a
              href={waLink("Hi! I'd like to place an order.")}
              target="_blank"
              rel="noreferrer"
              className="btn btn-primary btn-lg"
              whileHover={{ y: -3 }}
              whileTap={{ scale: 0.96 }}
            >
              Order on WhatsApp
            </motion.a>
            <motion.a
              href={`tel:${SHOP.phoneTel}`}
              className="btn btn-outline btn-lg"
              whileHover={{ y: -3 }}
              whileTap={{ scale: 0.96 }}
            >
              Call Now
            </motion.a>
          </motion.div>
          <motion.ul className="hero-trust" custom={4} initial="hidden" animate="show" variants={fadeUp}>
            <li>100% fresh fruit</li>
            <li>No preservatives</li>
            <li>Kankipati Vari Street, Tuni</li>
          </motion.ul>
        </div>
      </div>

      <motion.a
        href="#home-scroll-target"
        className="hero-scroll-cue"
        aria-label="Scroll down"
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
        onClick={(e) => {
          e.preventDefault();
          document.getElementById("menu")?.scrollIntoView({ behavior: "smooth" });
        }}
      >
        <ChevronDown size={22} />
      </motion.a>
    </section>
  );
}

function WhatsAppIcon() {
  return (
    <svg className="ic" viewBox="0 0 24 24">
      <path d="M17.5 14.4c-.3-.1-1.7-.8-2-.9-.3-.1-.5-.1-.6.1-.2.3-.7.9-.9 1.1-.2.2-.3.2-.6.1-.3-.1-1.3-.5-2.4-1.5-.9-.8-1.5-1.8-1.7-2.1-.2-.3 0-.5.1-.6.1-.1.3-.3.4-.5.1-.1.2-.3.3-.4.1-.2 0-.4 0-.5C10 9 9.5 7.8 9.3 7.3c-.2-.5-.4-.4-.6-.4h-.5c-.2 0-.5.1-.7.3-.2.3-1 1-1 2.3 0 1.4 1 2.7 1.1 2.9.1.2 2 3 4.8 4.3.7.3 1.2.5 1.6.6.7.2 1.3.2 1.8.1.5-.1 1.7-.7 1.9-1.4.2-.7.2-1.3.2-1.4-.1-.2-.3-.3-.6-.4z" />
      <path d="M12 2a10 10 0 00-8.5 15.2L2 22l4.9-1.5A10 10 0 1012 2zm0 18.2a8.2 8.2 0 01-4.2-1.1l-.3-.2-3 .9.9-2.9-.2-.3A8.2 8.2 0 1112 20.2z" />
    </svg>
  );
}

export { WhatsAppIcon };
