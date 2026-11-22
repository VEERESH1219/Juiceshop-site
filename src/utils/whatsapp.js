import { SHOP_PHONE } from "../config.js";
import { deliveryNote } from "../data/menu.js";

export function waLink(text) {
  const base = `https://wa.me/${SHOP_PHONE}`;
  return text ? `${base}?text=${encodeURIComponent(text)}` : base;
}

export function buildOrderMessage(lines, total, name) {
  const body = lines.map((l) => `${l.qty}x ${l.item.name} - Rs ${l.subtotal}`).join("\n");
  return `New Order - Website\n${body}\nTotal: Rs ${total}\nName: ${name || "Customer"}\n${deliveryNote(total)}`;
}

export function buildCateringMessage(fields) {
  const { name, phone, eventType, date, venue, guests, items } = fields;
  return [
    "Catering Enquiry",
    `Name: ${name}`,
    `Phone: ${phone}`,
    `Event: ${eventType}`,
    `Date: ${date}`,
    `Venue: ${venue}`,
    `Guests: ${guests}`,
    `Items: ${items || "Not specified"}`,
  ].join("\n");
}
