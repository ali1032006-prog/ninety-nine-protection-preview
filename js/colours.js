// Sample list. Replace these with the shop's real colours: this is the only place they are kept.
// Saved orders hold the id, so keep an id once it is in use.
export const COLOURS = [
  { id: "black", name: { ar: "أسود", en: "Black" }, hex: "#1d2126" },
  { id: "white", name: { ar: "أبيض", en: "White" }, hex: "#f6f6f3" },
  { id: "grey", name: { ar: "رمادي", en: "Grey" }, hex: "#6b7279" },
  { id: "silver", name: { ar: "فضي", en: "Silver" }, hex: "#b7bdc2" },
  { id: "navy", name: { ar: "كحلي", en: "Navy" }, hex: "#1a3358" },
  { id: "red", name: { ar: "أحمر", en: "Red" }, hex: "#a3231f" },
  { id: "green", name: { ar: "أخضر", en: "Green" }, hex: "#2b5b41" },
  { id: "beige", name: { ar: "بيج", en: "Beige" }, hex: "#cfbb95" },
];

export const isColour = (id) => COLOURS.some((c) => c.id === id);

// Orders finished before the list existed hold the customer's own words: show them as they are.
export const colourName = (id, lang) => COLOURS.find((c) => c.id === id)?.name[lang] ?? id;
