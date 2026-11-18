import { SHOP } from "../config.js";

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
          <h5>Visit Us</h5>
          <p>{SHOP.address}</p>
        </div>
        <div>
          <h5>Contact Us</h5>
          <p>
            <a href={`tel:${SHOP.phoneTel}`}>{SHOP.phoneDisplay}</a>
          </p>
        </div>
        <div>
          <h5>Open Hours</h5>
          <p>{SHOP.hours}</p>
        </div>
      </div>
      <div className="section-inner footer-bottom">
        <p>
          &copy; {new Date().getFullYear()} {SHOP.fullName}. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
