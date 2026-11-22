import { MapPin, Phone, Clock } from "lucide-react";
import { SHOP } from "../config.js";
import { waLink } from "../utils/whatsapp.js";
import { useLanguage } from "../i18n/LanguageContext.jsx";
import { WhatsAppIcon } from "./Hero.jsx";

export default function Footer() {
  const { t } = useLanguage();
  return (
    <footer className="footer">
      <div className="section-inner footer-grid">
        <div>
          <div className="footer-brand">🧃 {SHOP.nameEn}</div>
          <p className="footer-tagline">{t("footer.tagline")}</p>
          <p className="footer-tagline">{t("footer.proprietor")} {SHOP.ownerName}</p>
        </div>
        <div>
          <h5><MapPin size={15} /> {t("footer.visitUs")}</h5>
          <p>{SHOP.address}</p>
        </div>
        <div>
          <h5><Phone size={15} /> {t("footer.contactUs")}</h5>
          <p>
            <a href={`tel:${SHOP.phoneTel}`}>{SHOP.phoneDisplay}</a>
          </p>
        </div>
        <div>
          <h5><Clock size={15} /> {t("footer.openHours")}</h5>
          <p>{SHOP.hours}</p>
        </div>
      </div>
      <div className="section-inner footer-bottom">
        <p>
          &copy; {new Date().getFullYear()} {SHOP.fullName}. {t("footer.rights")}
        </p>
        <a
          href={waLink("Hi! I'd like to place an order.")}
          target="_blank"
          rel="noreferrer"
          className="footer-wa-link"
        >
          <WhatsAppIcon /> {t("footer.chatWithUs")}
        </a>
      </div>
    </footer>
  );
}
