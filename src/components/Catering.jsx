import { useState } from "react";
import { motion } from "framer-motion";
import { buildCateringMessage, waLink } from "../utils/whatsapp.js";
import { SHOP } from "../config.js";
import Reveal from "./Reveal.jsx";
import SectionBlobs from "./SectionBlobs.jsx";

const EMPTY = { name: "", phone: "", eventType: "", date: "", venue: "", guests: "", items: "" };

export default function Catering() {
  const [fields, setFields] = useState(EMPTY);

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
          <p className="eyebrow eyebrow-light">For functions &amp; events</p>
          <h2 className="section-title light">Catering &amp; Bulk Booking</h2>
          <p>Tell us about your event and we'll reply on WhatsApp within 30 minutes with a quote.</p>
          <ul className="catering-points">
            <li>Juice &amp; shake counters for weddings, birthdays, office events</li>
            <li>Fresh fruit salad trays for large gatherings</li>
            <li>Advance required to confirm your date</li>
          </ul>
        </Reveal>

        <Reveal delay={0.12}>
          <motion.form className="catering-form" onSubmit={handleSubmit} whileHover={{ boxShadow: "0 30px 70px rgba(0,0,0,.22)" }}>
            <label>
              Your name
              <input type="text" placeholder="e.g. Ramesh K" required value={fields.name} onChange={update("name")} />
            </label>
            <label>
              Phone number
              <input
                type="tel"
                placeholder="98XXXXXXXX"
                required
                pattern="[0-9+\s]{10,15}"
                value={fields.phone}
                onChange={update("phone")}
              />
            </label>
            <label>
              Event type
              <input type="text" placeholder="e.g. Wedding Reception" required value={fields.eventType} onChange={update("eventType")} />
            </label>
            <label>
              Event date
              <input type="date" required value={fields.date} onChange={update("date")} />
            </label>
            <label>
              Venue / area
              <input type="text" placeholder="e.g. Tuni, near RTC complex" required value={fields.venue} onChange={update("venue")} />
            </label>
            <label>
              Approx. guests
              <input type="number" placeholder="e.g. 150" min="1" required value={fields.guests} onChange={update("guests")} />
            </label>
            <label>
              Items needed
              <textarea rows="2" placeholder="e.g. Mosambi, Watermelon, Fruit Salad" value={fields.items} onChange={update("items")} />
            </label>
            <motion.button type="submit" className="btn btn-primary btn-full" whileTap={{ scale: 0.97 }}>
              Send Enquiry on WhatsApp
            </motion.button>
            <a href={`tel:${SHOP.phoneTel}`} className="btn btn-soft-light btn-full">
              Or call us directly
            </a>
            <p className="form-note">* Advance required to confirm your date.</p>
          </motion.form>
        </Reveal>
      </div>
    </section>
  );
}
