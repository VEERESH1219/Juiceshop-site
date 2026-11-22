// Transcribed from the counter board photo (Juices / MilkShake / With Ice Cream / Special Items),
// plus the owner's follow-up pricing & menu corrections.
//
// NOTE: nameTe/tagTe fields are a first-pass machine translation — have a native
// Telugu speaker (the owner) proofread before relying on them in production.

import { STRINGS, interpolate } from "../i18n/strings.js";

const FRUITS = [
  // Flat ₹80 across Juice/Shake/Ice Cream per the owner's "Avocado Special" pricing.
  { id: "avocado", name: "Avocado", nameTe: "అవకాడో", gradient: ["#e3f3d9", "#5a7d3a"], basePrice: 80, fixedPrice: 80 },
  { id: "pomegranate", name: "Pomegranate", nameTe: "దానిమ్మ", gradient: ["#f3c9e0", "#b83280"], basePrice: 40 },
  { id: "sitaphal", name: "Sitaphal", nameTe: "సీతాఫలం", gradient: ["#eef7e0", "#74c69d"], basePrice: 40 },
  { id: "kharbooja", name: "Kharbooja", nameTe: "ఖర్బూజా", gradient: ["#fdf6c9", "#d9e85a"], basePrice: 30 },
  { id: "sapota", name: "Sapota", nameTe: "సపోటా", gradient: ["#e8d7c3", "#b4895a"], basePrice: 30 },
  { id: "pineapple", name: "Pineapple", nameTe: "అనాసపండు", gradient: ["#fff0b3", "#ffc93c"], basePrice: 30 },
  { id: "grapes", name: "Grapes", nameTe: "ద్రాక్ష", gradient: ["#e6d7f3", "#8e5fc7"], basePrice: 30 },
  { id: "apple", name: "Apple", nameTe: "ఆపిల్", gradient: ["#ffd3d3", "#e24a4a"], basePrice: 30 },
  { id: "orange", name: "Orange", nameTe: "కమలా పండు", gradient: ["#ffe0b2", "#ff9a3c"], basePrice: 30 },
  { id: "sweet-lime", name: "Sweet Lime", nameTe: "బత్తాయి", gradient: ["#f3f9c9", "#d7e85a"], basePrice: 30 },
  { id: "carrot", name: "Carrot", nameTe: "క్యారెట్", gradient: ["#ffe3c2", "#ff8a3d"], basePrice: 30 },
  { id: "beetroot", name: "Beetroot", nameTe: "బీట్‌రూట్", gradient: ["#f3d3e6", "#9c3587"], basePrice: 30 },
  { id: "banana", name: "Banana", nameTe: "అరటిపండు", gradient: ["#fdf6c9", "#f3d250"], basePrice: 30 },
  { id: "watermelon", name: "Watermelon", nameTe: "పుచ్చకాయ", gradient: ["#ffc2cf", "#ff6b81"], basePrice: 30 },
  // price is a placeholder — not on the board photo, confirm with owner
  { id: "papaya", name: "Papaya", nameTe: "బొప్పాయి", gradient: ["#ffd9b3", "#ff8c42"], basePrice: 30 },
  // dairy-based, not topped with ice cream on the board
  { id: "lassi", name: "Lassi", nameTe: "లస్సీ", gradient: ["#f7f3e8", "#d8cba8"], basePrice: 30, excludeTiers: ["icecream"] },
];

// Fresh fruit/vegetable blend — only offered as a Juice or Shake (no Ice Cream tier on the board).
const ABC = {
  id: "abc",
  name: "ABC (Apple, Beetroot, Carrot)",
  nameTe: "ఎ.బి.సి (ఆపిల్, బీట్‌రూట్, క్యారెట్)",
  gradient: ["#ffd9c2", "#c23b22"],
  juicePrice: 50,
  shakePrice: 60,
};

const SPECIALS = [
  { id: "dryfruit-shake", name: "Dryfruit Shake", nameTe: "డ్రై ఫ్రూట్ షేక్", gradient: ["#f3e3c9", "#c8935a"], price: 50, tag: "Made with real dry fruits", tagTe: "అసలైన డ్రై ఫ్రూట్స్‌తో తయారు చేయబడింది" },
  { id: "kiwi-shake", name: "Kiwi Shake", nameTe: "కివి షేక్", gradient: ["#e3f3c9", "#9ccc3c"], price: 50, tag: "Fresh, original kiwi fruit", tagTe: "తాజా, అసలైన కివి పండుతో" },
  { id: "dragon-fruit", name: "Dragon Fruit Shake", nameTe: "డ్రాగన్ ఫ్రూట్ షేక్", gradient: ["#fbdcec", "#e05fa0"], price: 50, tag: "Made with original dragon fruit", tagTe: "అసలైన డ్రాగన్ ఫ్రూట్‌తో తయారు చేయబడింది" },
  { id: "kitkat", name: "Kit Kat Shake", nameTe: "కిట్ క్యాట్ షేక్", gradient: ["#e8d7c3", "#6b4226"], price: 50, tag: "Made with real Kit Kat", tagTe: "అసలైన కిట్ క్యాట్‌తో తయారు చేయబడింది" },
  { id: "oreo", name: "Oreo Shake", nameTe: "ఓరియో షేక్", gradient: ["#e9e9e9", "#555555"], price: 50, tag: "Made with original Oreo biscuits", tagTe: "అసలైన ఓరియో బిస్కెట్లతో తయారు చేయబడింది" },
  { id: "almond-shake", name: "Almond Shake", nameTe: "బాదం షేక్", gradient: ["#f3ead9", "#c9a46a"], price: 50, tag: "Real almonds & almond powder", tagTe: "నిజమైన బాదం & బాదం పొడితో" },
  { id: "rose-milk", name: "Rose Milk", nameTe: "రోజ్ మిల్క్", gradient: ["#ffe1ea", "#ff8fab"], price: 50, tag: "Rose flavour", tagTe: "రోజ్ ఫ్లేవర్" },
  { id: "butterscotch", name: "Butterscotch Shake", nameTe: "బటర్‌స్కాచ్ షేక్", gradient: ["#ffe9c2", "#d98f2b"], price: 50, tag: "Butterscotch flavour", tagTe: "బటర్‌స్కాచ్ ఫ్లేవర్" },
  { id: "pista", name: "Pista Shake", nameTe: "పిస్తా షేక్", gradient: ["#e3f3d9", "#6fae4a"], price: 50, tag: "Pista flavour", tagTe: "పిస్తా ఫ్లేవర్" },
  { id: "chocolate", name: "Chocolate Shake", nameTe: "చాక్లెట్ షేక్", gradient: ["#e3cbb3", "#5a3824"], price: 50, tag: "Chocolate flavour", tagTe: "చాక్లెట్ ఫ్లేవర్" },
  { id: "strawberry-shake", name: "Strawberry Shake", nameTe: "స్ట్రాబెర్రీ షేక్", gradient: ["#ffd6e0", "#e8537b"], price: 50, tag: "Fresh strawberries in season, strawberry flavour off-season", tagTe: "సీజన్‌లో తాజా స్ట్రాబెర్రీలు, సీజన్ కానప్పుడు స్ట్రాబెర్రీ ఫ్లేవర్" },
  { id: "black-currant", name: "Black Currant Shake", nameTe: "బ్లాక్ కరెంట్ షేక్", gradient: ["#e3d3f3", "#5b2e8c"], price: 50, tag: "Blackcurrant flavour", tagTe: "బ్లాక్ కరెంట్ ఫ్లేవర్" },
  { id: "vanilla", name: "Vanilla Shake", nameTe: "వెనిలా షేక్", gradient: ["#fff6e3", "#e8c97a"], price: 50, tag: "Vanilla flavour", tagTe: "వెనిలా ఫ్లేవర్" },
  { id: "coconut-shake", name: "Coconut Shake", nameTe: "కొబ్బరి షేక్", gradient: ["#fbfbf5", "#8a7550"], price: 60, tag: "Real coconut", tagTe: "నిజమైన కొబ్బరి" },
];

function buildTier(suffix, tag, tagTe, priceOffset) {
  return FRUITS.filter((f) => !f.excludeTiers?.includes(suffix)).map((f) => ({
    id: `${f.id}-${suffix}`,
    name: f.name,
    nameTe: f.nameTe,
    tag,
    tagTe,
    price: f.fixedPrice ?? f.basePrice + priceOffset,
    gradient: f.gradient,
  }));
}

const juices = [
  ...buildTier("juice", "Fresh pressed", "తాజాగా పిండినది", 0),
  { id: "abc-juice", name: ABC.name, nameTe: ABC.nameTe, tag: "Fresh pressed", tagTe: "తాజాగా పిండినది", price: ABC.juicePrice, gradient: ABC.gradient },
];

const milkshakes = [
  ...buildTier("shake", "Creamy milkshake", "క్రీమీ మిల్క్‌షేక్", 10),
  { id: "abc-shake", name: ABC.name, nameTe: ABC.nameTe, tag: "Creamy milkshake", tagTe: "క్రీమీ మిల్క్‌షేక్", price: ABC.shakePrice, gradient: ABC.gradient },
];

const iceCreams = buildTier("icecream", "Topped with ice cream", "ఐస్ క్రీం టాపింగ్‌తో", 20);

// Pure Items: same juices, prepared with no added water — ₹20 over the regular juice price.
// Lassi is dairy-based (not water-diluted), so it has no Pure variant.
const pureItems = juices
  .filter((i) => i.id !== "lassi-juice")
  .map((i) => ({
    ...i,
    id: i.id.replace(/-juice$/, "-pure"),
    tag: "Pure — no water added",
    tagTe: "ప్యూర్ — నీరు కలపలేదు",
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

export function deliveryNote(total, lang = "en") {
  const strings = STRINGS[lang] ?? STRINGS.en;
  const key = total >= DELIVERY.freeMinOrder ? "deliveryQualified" : "deliveryNotQualified";
  return interpolate(strings.cart[key], {
    km: DELIVERY.freeRadiusKm,
    amt: DELIVERY.freeMinOrder,
  });
}

// Sample seasonal offers for the promo strip — edit text/discounts to match real offers.
export const OFFERS = [
  {
    id: "catering",
    title: "Booking for Functions?",
    titleTe: "ఫంక్షన్ల కోసం బుకింగ్?",
    body: "Juice & shake counters for weddings, birthdays and office events across Tuni.",
    bodyTe: "తుని అంతటా వివాహాలు, పుట్టినరోజులు మరియు ఆఫీస్ ఈవెంట్‌ల కోసం జ్యూస్ & షేక్ కౌంటర్లు.",
    cta: "Book Catering",
    ctaTe: "కేటరింగ్ బుక్ చేయండి",
    href: "#catering",
    gradient: ["#7a1f4b", "#b83280"],
    badge: "Popular",
    badgeTe: "జనాదరణ పొందినది",
  },
  {
    id: "specials",
    title: "Try Our Special Shakes",
    titleTe: "మా ప్రత్యేక షేక్‌లను ట్రై చేయండి",
    body: "Kit Kat, Oreo, Rose Milk, Dragon Fruit and more — ask at the counter or order on WhatsApp.",
    bodyTe: "కిట్ క్యాట్, ఓరియో, రోజ్ మిల్క్, డ్రాగన్ ఫ్రూట్ మరియు మరిన్ని — కౌంటర్‌లో అడగండి లేదా వాట్సాప్‌లో ఆర్డర్ చేయండి.",
    cta: "See Menu",
    ctaTe: "మెనూ చూడండి",
    href: "#menu",
    gradient: ["#e2772c", "#c75f1c"],
    badge: "New",
    badgeTe: "కొత్తది",
  },
  {
    id: "group-orders",
    title: "Group Orders Welcome",
    titleTe: "గ్రూప్ ఆర్డర్లకు స్వాగతం",
    body: "Ordering for an office or a get-together? Message us the headcount for a quick quote.",
    bodyTe: "ఆఫీస్ కోసం లేదా గెట్-టుగెదర్ కోసం ఆర్డర్ చేస్తున్నారా? త్వరిత కోట్ కోసం మాకు హెడ్‌కౌంట్ మెసేజ్ చేయండి.",
    cta: "Chat on WhatsApp",
    ctaTe: "వాట్సాప్‌లో చాట్ చేయండి",
    href: "#whatsapp",
    gradient: ["#1d7a3f", "#0f3d24"],
  },
];
