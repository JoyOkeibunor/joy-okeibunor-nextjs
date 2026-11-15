import { Cinzel, EB_Garamond, Inter_Tight, Playfair_Display, Space_Grotesk } from "next/font/google";

const playfair = Playfair_Display({ subsets: ["latin"], variable: "--nf-playfair", style: ["normal", "italic"] });
const cinzel = Cinzel({ subsets: ["latin"], variable: "--nf-cinzel" });
const garamond = EB_Garamond({ subsets: ["latin"], variable: "--nf-garamond", style: ["normal", "italic"] });
const interTight = Inter_Tight({ subsets: ["latin"], variable: "--nf-tight" });
const grotesk = Space_Grotesk({ subsets: ["latin"], variable: "--nf-grotesk" });

export const cvFontVars = [playfair, cinzel, garamond, interTight, grotesk].map((f) => f.variable).join(" ");
