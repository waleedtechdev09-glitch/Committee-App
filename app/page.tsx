import { Manrope, DM_Sans, Plus_Jakarta_Sans } from "next/font/google";
import FigmaLanding from "@/components/landing/FigmaLanding";

// Fonts used in the Figma design, exposed as CSS variables for the generated layout.
const manrope = Manrope({ subsets: ["latin"], variable: "--f-manrope", display: "swap" });
const dmSans = DM_Sans({ subsets: ["latin"], variable: "--f-dmsans", display: "swap" });
const jakarta = Plus_Jakarta_Sans({ subsets: ["latin"], variable: "--f-jakarta", display: "swap" });

export default function Home() {
  return (
    <div className={`${manrope.variable} ${dmSans.variable} ${jakarta.variable} overflow-x-clip bg-white`}>
      <FigmaLanding />
    </div>
  );
}
