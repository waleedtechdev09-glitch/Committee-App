// Design tweaks applied on top of the generated Figma layout.
// Keys are the exact text of a node; applies only to the top header (top < 100px).
export const headerTextOverrides: Record<string, Record<string, string>> = {
  Features: { fontSize: "14px" },
  Reviews: { fontSize: "14px" },
  FAQs: { fontSize: "14px" },
  "Privacy Policy": { fontSize: "14px" },
  "Contact us": { fontSize: "14px" },
};

// Icon overrides keyed by asset path. The arrow is shrunk to 14px and kept centred
// in its original 20px box (offset 3px on each side).
export const imageOverrides: Record<string, Record<string, string>> = {
  "/landing/2370-89.svg": { width: "14px", height: "14px", left: "3px", top: "3px" },
  // Background lines: shifted right so they sit around the phones and show behind the navbar.
  "/landing/2376-1281.svg": { transform: "translate(150px, 190px) scaleX(0.85)" },
};

// Box overrides keyed by "width|height" (from the Figma layout).
// The "Contact us" button is 154x48 and is scaled down around its centre.
export const boxOverrides: Record<string, Record<string, string>> = {
  "154px|48px": { transform: "scale(0.85)" },
};
