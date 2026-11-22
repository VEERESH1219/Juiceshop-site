// Transcribed from the counter board photo (Juices / MilkShake / With Ice Cream / Special Items),
// plus the owner's follow-up pricing & menu corrections.

const FRUITS = [
  // Flat ₹80 across Juice/Shake/Ice Cream per the owner's "Avocado Special" pricing.
  { id: "avocado", name: "Avocado", gradient: ["#e3f3d9", "#5a7d3a"], basePrice: 80, fixedPrice: 80 },
  { id: "pomegranate", name: "Pomegranate", gradient: ["#f3c9e0", "#b83280"], basePrice: 40 },
  { id: "sitaphal", name: "Sitaphal", gradient: ["#eef7e0", "#74c69d"], basePrice: 40 },
  { id: "kharbooja", name: "Kharbooja", gradient: ["#fdf6c9", "#d9e85a"], basePrice: 30 },
  { id: "sapota", name: "Sapota", gradient: ["#e8d7c3", "#b4895a"], basePrice: 30 },
  { id: "pineapple", name: "Pineapple", gradient: ["#fff0b3", "#ffc93c"], basePrice: 30 },
  { id: "grapes", name: "Grapes", gradient: ["#e6d7f3", "#8e5fc7"], basePrice: 30 },
  { id: "apple", name: "Apple", gradient: ["#ffd3d3", "#e24a4a"], basePrice: 30 },
  { id: "orange", name: "Orange", gradient: ["#ffe0b2", "#ff9a3c"], basePrice: 30 },
  { id: "sweet-lime", name: "Sweet Lime", gradient: ["#f3f9c9", "#d7e85a"], basePrice: 30 },
  { id: "carrot", name: "Carrot", gradient: ["#ffe3c2", "#ff8a3d"], basePrice: 30 },
  { id: "beetroot", name: "Beetroot", gradient: ["#f3d3e6", "#9c3587"], basePrice: 30 },
  { id: "banana", name: "Banana", gradient: ["#fdf6c9", "#f3d250"], basePrice: 30 },
  { id: "watermelon", name: "Watermelon", gradient: ["#ffc2cf", "#ff6b81"], basePrice: 30 },
  // price is a placeholder — not on the board photo, confirm with owner
  { id: "papaya", name: "Papaya", gradient: ["#ffd9b3", "#ff8c42"], basePrice: 30 },
  // dairy-based, not topped with ice cream on the board
  { id: "lassi", name: "Lassi", gradient: ["#f7f3e8", "#d8cba8"], basePrice: 30, excludeTiers: ["icecream"] },
];

// Fresh fruit/vegetable blend — only offered as a Juice or Shake (no Ice Cream tier on the board).
const ABC = {
  id: "abc",
  name: "ABC (Apple, Beetroot, Carrot)",
  gradient: ["#ffd9c2", "#c23b22"],
  juicePrice: 50,
  shakePrice: 60,
};

const SPECIALS = [
  { id: "dryfruit-shake", name: "Dryfruit Shake", gradient: ["#f3e3c9", "#c8935a"], price: 50, tag: "Made with real dry fruits" },
  { id: "kiwi-shake", name: "Kiwi Shake", gradient: ["#e3f3c9", "#9ccc3c"], price: 50, tag: "Fresh, original kiwi fruit" },
  { id: "dragon-fruit", name: "Dragon Fruit Shake", gradient: ["#fbdcec", "#e05fa0"], price: 50, tag: "Made with original dragon fruit" },
  { id: "kitkat", name: "Kit Kat Shake", gradient: ["#e8d7c3", "#6b4226"], price: 50, tag: "Made with real Kit Kat" },
  { id: "oreo", name: "Oreo Shake", gradient: ["#e9e9e9", "#555555"], price: 50, tag: "Made with original Oreo biscuits" },
  { id: "almond-shake", name: "Almond Shake", gradient: ["#f3ead9", "#c9a46a"], price: 50, tag: "Real almonds & almond powder" },
  { id: "rose-milk", name: "Rose Milk", gradient: ["#ffe1ea", "#ff8fab"], price: 50, tag: "Rose flavour" },
  { id: "butterscotch", name: "Butterscotch Shake", gradient: ["#ffe9c2", "#d98f2b"], price: 50, tag: "Butterscotch flavour" },
  { id: "pista", name: "Pista Shake", gradient: ["#e3f3d9", "#6fae4a"], price: 50, tag: "Pista flavour" },
  { id: "chocolate", name: "Chocolate Shake", gradient: ["#e3cbb3", "#5a3824"], price: 50, tag: "Chocolate flavour" },
  { id: "strawberry-shake", name: "Strawberry Shake", gradient: ["#ffd6e0", "#e8537b"], price: 50, tag: "Fresh strawberries in season, strawberry flavour off-season" },
  { id: "black-currant", name: "Black Currant Shake", gradient: ["#e3d3f3", "#5b2e8c"], price: 50, tag: "Blackcurrant flavour" },
  { id: "vanilla", name: "Vanilla Shake", gradient: ["#fff6e3", "#e8c97a"], price: 50, tag: "Vanilla flavour" },
  { id: "coconut-shake", name: "Coconut Shake", gradient: ["#fbfbf5", "#8a7550"], price: 60, tag: "Real coconut" },
];

function buildTier(suffix, tag, priceOffset) {
  return FRUITS.filter((f) => !f.excludeTiers?.includes(suffix)).map((f) => ({
    id: `${f.id}-${suffix}`,
    name: f.name,
    tag,
    price: f.fixedPrice ?? f.basePrice + priceOffset,
    gradient: f.gradient,
  }));
}

const juices = [
  ...buildTier("juice", "Fresh pressed", 0),
  { id: "abc-juice", name: ABC.name, tag: "Fresh pressed", price: ABC.juicePrice, gradient: ABC.gradient },
];

const milkshakes = [
  ...buildTier("shake", "Creamy milkshake", 10),
  { id: "abc-shake", name: ABC.name, tag: "Creamy milkshake", price: ABC.shakePrice, gradient: ABC.gradient },
];

const iceCreams = buildTier("icecream", "Topped with ice cream", 20);

// Pure Items: same juices, prepared with no added water — ₹20 over the regular juice price.
// Lassi is dairy-based (not water-diluted), so it has no Pure variant.
const pureItems = juices
  .filter((i) => i.id !== "lassi-juice")
  .map((i) => ({
    ...i,
    id: i.id.replace(/-juice$/, "-pure"),
    tag: "Pure — no water added",
    price: i.price + 20,
  }));

export const MENU = {
  Juices: juices,
  MilkShake: milkshakes,
  "With Ice Cream": iceCreams,
  "Special Items": SPECIALS,
  "Pure Items": pureItems,
};

export const POPULAR_IDS = ["avocado-juice", "dryfruit-shake", "sitaphal-juice"];

export function getAllItems() {
  return Object.values(MENU).flat();
}

export function findItem(id) {
  return getAllItems().find((i) => i.id === id);
}

// Delivery rules for Tuni — free delivery only when BOTH conditions are met.
export const DELIVERY = {
  freeMinOrder: 599,
  freeRadiusKm: 5,
};

export function deliveryNote(total) {
  if (total >= DELIVERY.freeMinOrder) {
    return `Free delivery within ${DELIVERY.freeRadiusKm} km of Tuni. Outside that radius, delivery charges apply based on your location.`;
  }
  return `Delivery charges apply based on your location — free delivery starts at ₹${DELIVERY.freeMinOrder} within ${DELIVERY.freeRadiusKm} km of Tuni.`;
}

// Sample seasonal offers for the promo strip — edit text/discounts to match real offers.
export const OFFERS = [
  {
    id: "catering",
    title: "Booking for Functions?",
    body: "Juice & shake counters for weddings, birthdays and office events across Tuni.",
    cta: "Book Catering",
    href: "#catering",
    gradient: ["#7a1f4b", "#b83280"],
    badge: "Popular",
  },
  {
    id: "specials",
    title: "Try Our Special Shakes",
    body: "Kit Kat, Oreo, Rose Milk, Dragon Fruit and more — ask at the counter or order on WhatsApp.",
    cta: "See Menu",
    href: "#menu",
    gradient: ["#e2772c", "#c75f1c"],
    badge: "New",
  },
  {
    id: "group-orders",
    title: "Group Orders Welcome",
    body: "Ordering for an office or a get-together? Message us the headcount for a quick quote.",
    cta: "Chat on WhatsApp",
    href: "#whatsapp",
    gradient: ["#1d7a3f", "#0f3d24"],
  },
];
