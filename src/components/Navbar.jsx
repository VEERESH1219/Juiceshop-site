import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Phone, ShoppingCart, Menu as MenuIcon, X } from "lucide-react";
import { useCart } from "../context/CartContext.jsx";
import { SHOP } from "../config.js";

const LINKS = [
  { href: "#menu", label: "Menu" },
  { href: "#catering", label: "Catering" },
  { href: "#gallery", label: "Gallery" },
  { href: "#about", label: "About" },
  { href: "#contact", label: "Contact" },
];

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeHash, setActiveHash] = useState("");
  const { count, openCart } = useCart();

  useEffect(() => {
    const sections = LINKS.map((l) => document.getElementById(l.href.slice(1))).filter(Boolean);
    if (!sections.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((e) => e.isIntersecting);
        if (visible.length) {
          const top = visible.reduce((a, b) => (a.boundingClientRect.top < b.boundingClientRect.top ? a : b));
          setActiveHash(`#${top.target.id}`);
        }
      },
      { rootMargin: "-45% 0px -50% 0px", threshold: 0 }
    );

    sections.forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, []);

  return (
    <header className="nav">
      <div className="nav-inner">
        <a href="#home" className="brand">
          <span className="brand-mark">🧃</span>
          <span className="brand-text">
            <span className="brand-en">{SHOP.nameEn}</span>
            <span className="brand-te">{SHOP.nameTe}</span>
          </span>
        </a>

        <nav className="nav-links">
          {LINKS.map((l) => (
            <a key={l.href} href={l.href} className={activeHash === l.href ? "active" : ""}>
              {l.label}
            </a>
          ))}
        </nav>

        <div className="nav-actions">
          <a href={`tel:${SHOP.phoneTel}`} className="btn btn-ghost btn-sm">
            <Phone size={16} /> Call
          </a>
          <motion.button className="btn btn-primary btn-sm" whileTap={{ scale: 0.94 }} onClick={openCart}>
            <ShoppingCart size={16} /> Cart
            <motion.span className="cart-badge" key={count} initial={{ scale: 1.5 }} animate={{ scale: 1 }} transition={{ type: "spring", stiffness: 400, damping: 15 }}>
              {count}
            </motion.span>
          </motion.button>
        </div>

        <button
          className="nav-toggle"
          aria-label="Menu"
          onClick={() => setMobileOpen((o) => !o)}
        >
          {mobileOpen ? <X size={22} /> : <MenuIcon size={22} />}
        </button>
      </div>

      <nav className={`nav-mobile ${mobileOpen ? "open" : ""}`}>
        {LINKS.map((l) => (
          <a key={l.href} href={l.href} onClick={() => setMobileOpen(false)}>
            {l.label}
          </a>
        ))}
      </nav>
    </header>
  );
}
