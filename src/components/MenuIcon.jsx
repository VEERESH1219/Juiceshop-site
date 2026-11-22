// Real photos for every menu item (sourced from Wikimedia Commons — see
// src/assets/menu/CREDITS.md for license + attribution per image). Replaces
// the old generic/mismatched emoji (e.g. Pomegranate was showing a blueberry
// emoji, Sapota a sweet-potato emoji) so every item is recognizable at a glance.

const SUFFIXES = ["-juice", "-shake", "-icecream", "-pure"];

export function resolveIconKey(id) {
  for (const suffix of SUFFIXES) {
    if (id.endsWith(suffix)) return id.slice(0, -suffix.length);
  }
  return id;
}

const images = import.meta.glob("../assets/menu/*.jpg", { eager: true, import: "default" });

const PHOTOS = Object.fromEntries(
  Object.entries(images).map(([path, src]) => [path.match(/([^/]+)\.jpg$/)[1], src])
);

export function getIconSrc(key) {
  return PHOTOS[key] || null;
}

export default function MenuIcon({ id, size = 34 }) {
  const src = getIconSrc(resolveIconKey(id));
  if (!src) return null;
  return (
    <img
      src={src}
      alt=""
      width={size}
      height={size}
      style={{
        width: size,
        height: size,
        objectFit: "cover",
        borderRadius: "50%",
        boxShadow: "0 0 0 2px rgba(255,255,255,.85)",
      }}
    />
  );
}
