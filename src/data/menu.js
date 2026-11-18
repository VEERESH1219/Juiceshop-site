// Transcribed from the counter board photo (Juices / MilkShake / With Ice Cream / Special Items).
// Prices on Special Items were hard to read clearly in the photo — confirm exact numbers with the
// owner before launch. Everything else matches the board's four columns and price tiers.

const FRUITS = [
  { id: "avocado", name: "Avocado", emoji: "🥑", gradient: ["#e3f3d9", "#5a7d3a"], basePrice: 50 }, // price is a placeholder — not on the board photo, confirm with owner
  { id: "pomegranate", name: "Pomegranate", emoji: "🫐", gradient: ["#f3c9e0", "#b83280"], basePrice: 40 },
  { id: "sitaphal", name: "Sitaphal", emoji: "🍐", gradient: ["#eef7e0", "#74c69d"], basePrice: 40 },
  { id: "kharbooja", name: "Kharbooja", emoji: "🍈", gradient: ["#fdf6c9", "#d9e85a"], basePrice: 30 },
  { id: "sapota", name: "Sapota", emoji: "🍠", gradient: ["#e8d7c3", "#b4895a"], basePrice: 30 },
  { id: "pineapple", name: "Pineapple", emoji: "🍍", gradient: ["#fff0b3", "#ffc93c"], basePrice: 30 },
  { id: "grapes", name: "Grapes", emoji: "🍇", gradient: ["#e6d7f3", "#8e5fc7"], basePrice: 30 },
  { id: "apple", name: "Apple", emoji: "🍎", gradient: ["#ffd3d3", "#e24a4a"], basePrice: 30 },
  { id: "orange", name: "Orange", emoji: "🍊", gradient: ["#ffe0b2", "#ff9a3c"], basePrice: 30 },
  { id: "sweet-lime", name: "Sweet Lime", emoji: "🍋", gradient: ["#f3f9c9", "#d7e85a"], basePrice: 30 },
  { id: "carrot", name: "Carrot", emoji: "🥕", gradient: ["#ffe3c2", "#ff8a3d"], basePrice: 30 },
  { id: "beetroot", name: "Beetroot", emoji: "🟣", gradient: ["#f3d3e6", "#9c3587"], basePrice: 30 },
  { id: "banana", name: "Banana", emoji: "🍌", gradient: ["#fdf6c9", "#f3d250"], basePrice: 30 },
  { id: "watermelon", name: "Watermelon", emoji: "🍉", gradient: ["#ffc2cf", "#ff6b81"], basePrice: 30 },
  { id: "lassi", name: "Lassi", emoji: "🥛", gradient: ["#f7f3e8", "#d8cba8"], basePrice: 30 },
];

const SPECIALS = [
  { id: "dryfruit-shake", name: "Dryfruit Shake", emoji: "🥜", gradient: ["#f3e3c9", "#c8935a"] },
  { id: "kiwi-shake", name: "Kiwi Shake", emoji: "🥝", gradient: ["#e3f3c9", "#9ccc3c"] },
  { id: "dragon-fruit", name: "Dragon Fruit Shake", emoji: "🌺", gradient: ["#fbdcec", "#e05fa0"] },
  { id: "kitkat", name: "Kit Kat Shake", emoji: "🍫", gradient: ["#e8d7c3", "#6b4226"] },
  { id: "oreo", name: "Oreo Shake", emoji: "🍪", gradient: ["#e9e9e9", "#555555"] },
  { id: "almond-shake", name: "Almond Shake", emoji: "🌰", gradient: ["#f3ead9", "#c9a46a"] },
  { id: "rose-milk", name: "Rose Milk", emoji: "🌹", gradient: ["#ffe1ea", "#ff8fab"] },
  { id: "butterscotch", name: "Butterscotch Shake", emoji: "🧈", gradient: ["#ffe9c2", "#d98f2b"] },
  { id: "pista", name: "Pista Shake", emoji: "🟢", gradient: ["#e3f3d9", "#6fae4a"] },
  { id: "chocolate", name: "Chocolate Shake", emoji: "🍩", gradient: ["#e3cbb3", "#5a3824"] },
  { id: "strawberry-shake", name: "Strawberry Shake", emoji: "🍓", gradient: ["#ffd6e0", "#e8537b"] },
  { id: "black-currant", name: "Black Currant Shake", emoji: "🫐", gradient: ["#e3d3f3", "#5b2e8c"] },
  { id: "vanilla", name: "Vanilla Shake", emoji: "🍦", gradient: ["#fff6e3", "#e8c97a"] },
];

function buildTier(suffix, tag, priceOffset) {
  return FRUITS.map((f) => ({
    id: `${f.id}-${suffix}`,
    name: f.name,
    tag,
    price: f.basePrice + priceOffset,
    emoji: f.emoji,
    gradient: f.gradient,
  }));
}

export const MENU = {
  Juices: buildTier("juice", "Fresh pressed", 0),
  MilkShake: buildTier("shake", "Creamy milkshake", 10),
  "With Ice Cream": buildTier("icecream", "Topped with ice cream", 20),
  "Special Items": SPECIALS.map((s) => ({ ...s, tag: "Specialty", price: 50 })),
};

export const POPULAR_IDS = ["avocado-juice", "dryfruit-shake", "sitaphal-juice"];

export function getAllItems() {
  return Object.values(MENU).flat();
}

export function findItem(id) {
  return getAllItems().find((i) => i.id === id);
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
