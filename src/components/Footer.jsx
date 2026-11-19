import { MapPin, Phone, Clock } from "lucide-react";
import { SHOP } from "../config.js";
import { waLink } from "../utils/whatsapp.js";
import { WhatsAppIcon } from "./Hero.jsx";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="section-inner footer-grid">
        <div>
          <div className="footer-brand">🧃 {SHOP.nameEn}</div>
          <p className="footer-tagline">Fresh Juices &amp; Juice Point</p>
          <p className="footer-tagline">Proprietor: {SHOP.ownerName}</p>
        </div>
        <div>
          <h5><MapPin size={15} /> Visit us</h5>
          <p>{SHOP.address}</p>
        </div>
        <div>
          <h5><Phone size={15} /> Contact us</h5>
          <p>
            <a href={`tel:${SHOP.phoneTel}`}>{SHOP.phoneDisplay}</a>
          </p>
        </div>
        <div>
          <h5><Clock size={15} /> Open hours</h5>
          <p>{SHOP.hours}</p>
        </div>
      </div>
      <div className="section-inner footer-bottom">
        <p>
          &copy; {new Date().getFullYear()} {SHOP.fullName}. All rights reserved.
        </p>
        <a
          href={waLink("Hi! I'd like to place an order.")}
          target="_blank"
          rel="noreferrer"
          className="footer-wa-link"
        >
          <WhatsAppIcon /> Chat with us
        </a>
      </div>
    </footer>
  );
}
