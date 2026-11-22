import { useState } from "react";
import { motion } from "framer-motion";
import { buildCateringMessage, waLink } from "../utils/whatsapp.js";
import { useLanguage } from "../i18n/LanguageContext.jsx";
import { SHOP } from "../config.js";
import Reveal from "./Reveal.jsx";
import SectionBlobs from "./SectionBlobs.jsx";

const EMPTY = { name: "", phone: "", eventType: "", date: "", venue: "", guests: "", items: "" };

export default function Catering() {
  const [fields, setFields] = useState(EMPTY);
  const { t } = useLanguage();

  function update(key) {
    return (e) => setFields((f) => ({ ...f, [key]: e.target.value }));
  }

  function handleSubmit(e) {
    e.preventDefault();
    const msg = buildCateringMessage(fields);
    window.open(waLink(msg), "_blank");
  }

  return (
    <section className="catering" id="catering">
      <SectionBlobs
        variant="dark"
        fruits={[
          { emoji: "🍋", top: "14%", left: "4%" },
          { emoji: "🎉", top: "70%", right: "8%", size: "1.5rem" },
        ]}
      />
      <div className="section-inner catering-inner">
        <Reveal className="catering-copy">
          <h2 className="section-title light">{t("catering.title")}</h2>
          <p>{t("catering.subtitle")}</p>
          <ul className="catering-points">
            <li>{t("catering.bullet1")}</li>
            <li>{t("catering.bullet2")}</li>
            <li>{t("catering.bullet3")}</li>
          </ul>
        </Reveal>

        <Reveal delay={0.12}>
          <motion.form className="catering-form" onSubmit={handleSubmit} whileHover={{ boxShadow: "0 30px 70px rgba(0,0,0,.22)" }}>
            <div className="form-row">
              <label>
                {t("catering.nameLabel")}
                <input type="text" placeholder={t("catering.namePh")} required value={fields.name} onChange={update("name")} />
              </label>
              <label>
                {t("catering.phoneLabel")}
                <input
                  type="tel"
                  placeholder={t("catering.phonePh")}
                  required
                  pattern="[0-9+\s]{10,15}"
                  value={fields.phone}
                  onChange={update("phone")}
                />
              </label>
            </div>
            <div className="form-row">
              <label>
                {t("catering.eventTypeLabel")}
                <input type="text" placeholder={t("catering.eventTypePh")} required value={fields.eventType} onChange={update("eventType")} />
              </label>
              <label>
                {t("catering.eventDateLabel")}
                <input type="date" required value={fields.date} onChange={update("date")} />
              </label>
            </div>
            <div className="form-row">
              <label>
                {t("catering.venueLabel")}
                <input type="text" placeholder={t("catering.venuePh")} required value={fields.venue} onChange={update("venue")} />
              </label>
              <label>
                {t("catering.guestsLabel")}
                <input type="number" placeholder={t("catering.guestsPh")} min="1" required value={fields.guests} onChange={update("guests")} />
              </label>
            </div>
            <label>
              {t("catering.itemsLabel")}
              <textarea rows="2" placeholder={t("catering.itemsPh")} value={fields.items} onChange={update("items")} />
            </label>
            <motion.button type="submit" className="btn btn-primary btn-full" whileTap={{ scale: 0.97 }}>
              {t("catering.submit")}
            </motion.button>
            <a href={`tel:${SHOP.phoneTel}`} className="btn btn-ghost btn-full">
              {t("catering.callDirect")}
            </a>
            <p className="form-note">{t("catering.footnote")}</p>
          </motion.form>
        </Reveal>
      </div>
    </section>
  );
}
