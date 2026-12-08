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
  // FAQ plus icon: smaller, kept centred.
  "/landing/2396-934.svg": { transform: "scale(0.6)" },
  // Background lines: shifted right so they sit around the phones and show behind the navbar.
  "/landing/2376-1281.svg": { transform: "translate(150px, 150px) scaleX(0.85)" },
};

// Box overrides keyed by "width|height" (from the Figma layout).
// The "Contact us" button is 154x48 and is scaled down around its centre.
export const boxOverrides: Record<string, Record<string, string>> = {
  "154px|48px": { transform: "scale(0.85)" },
  // Hero text column (heading, description, store badges): moved up together, 40px.
  "694px|455px": { top: "164px" },
  // Navbar row (logo, links, Contact us): centred in the 70px bar.
  "1330px|50px": { top: "10px" },
  // Contact us text and arrow row: moved so the visible content is centred in the button.
  "108px|21px": { left: "34px" },
  // Wrappers around hover/float cards: let the cards move past their edges without being clipped.
  "1340px|168px": { overflow: "visible" },
  "320px|174px": { overflow: "visible" },
  // Hero phone group (phones and floating cards): moved up 40px.
  "580px|512px": { top: "135px" },
};
