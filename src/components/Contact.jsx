import { motion } from "framer-motion";
import { User, MapPin, Clock, Phone, Navigation } from "lucide-react";
import { SHOP } from "../config.js";
import { waLink } from "../utils/whatsapp.js";
import { useLanguage } from "../i18n/LanguageContext.jsx";
import { WhatsAppIcon } from "./Hero.jsx";
import Reveal from "./Reveal.jsx";
import SectionBlobs from "./SectionBlobs.jsx";

export default function Contact() {
  const { t } = useLanguage();
  return (
    <section className="contact" id="contact">
      <SectionBlobs
        variant="green"
        fruits={[
          { emoji: "🍊", top: "8%", left: "4%" },
          { emoji: "🍓", top: "70%", right: "6%", size: "1.4rem" },
        ]}
      />
      <div className="section-inner contact-inner">
        <Reveal className="contact-card">
          <h2 className="section-title">{t("contact.title")}</h2>
          <p className="contact-line">
            <User size={16} /> {t("contact.proprietor")} {SHOP.ownerName}
          </p>
          <p className="contact-line">
            <MapPin size={16} /> {SHOP.address}
          </p>
          <p className="contact-line">
            <Clock size={16} /> {SHOP.hours}
          </p>
          <p className="contact-line">
            <Phone size={16} /> <a href={`tel:${SHOP.phoneTel}`}>{SHOP.phoneDisplay}</a>
          </p>
          <div className="contact-actions">
            <motion.a
              href={`https://maps.google.com/?q=${encodeURIComponent(SHOP.mapsQuery)}`}
              target="_blank"
              rel="noreferrer"
              className="btn btn-outline"
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.96 }}
            >
              <Navigation size={16} /> {t("contact.directions")}
            </motion.a>
            <motion.a
              href={waLink("Hi! I'd like to place an order.")}
              target="_blank"
              rel="noreferrer"
              className="btn btn-primary"
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.96 }}
            >
              <WhatsAppIcon /> {t("contact.chatWa")}
            </motion.a>
          </div>
        </Reveal>

        <Reveal className="map-embed" delay={0.12}>
          <iframe
            title="Shop location map"
            src="https://maps.google.com/maps?q=Tuni%2C%20Andhra%20Pradesh&t=&z=14&ie=UTF8&iwloc=&output=embed"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </Reveal>
      </div>
    </section>
  );
}
