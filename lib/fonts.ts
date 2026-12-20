import { Alexandria, Cormorant_Garamond, IBM_Plex_Sans_Arabic } from "next/font/google";

// Headings: Alexandria — a clean, geometric face that covers Arabic, Turkish and English.
export const alexandria = Alexandria({ subsets: ["arabic", "latin", "latin-ext"], weight: ["500", "600", "700", "800"], variable: "--font-alexandria", display: "swap" });
// Logo lettering only ("LAROZ")
export const cormorant = Cormorant_Garamond({ subsets: ["latin", "latin-ext"], weight: ["500", "600"], variable: "--font-cormorant", display: "swap" });
// Body text
export const plex = IBM_Plex_Sans_Arabic({ subsets: ["arabic", "latin", "latin-ext"], weight: ["300", "400", "500", "600"], variable: "--font-body", display: "swap" });
export const fontVars = `${alexandria.variable} ${cormorant.variable} ${plex.variable}`;
