import { Amiri, Cormorant_Garamond, IBM_Plex_Sans_Arabic } from "next/font/google";

export const amiri = Amiri({ subsets: ["arabic", "latin"], weight: ["400", "700"], variable: "--font-amiri", display: "swap" });
export const cormorant = Cormorant_Garamond({ subsets: ["latin", "latin-ext"], weight: ["500", "600"], variable: "--font-cormorant", display: "swap" });
export const plex = IBM_Plex_Sans_Arabic({ subsets: ["arabic", "latin", "latin-ext"], weight: ["300", "400", "500", "600"], variable: "--font-body", display: "swap" });
export const fontVars = `${amiri.variable} ${cormorant.variable} ${plex.variable}`;
