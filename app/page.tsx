import type { Metadata } from "next";
import { Manrope, DM_Sans, Plus_Jakarta_Sans } from "next/font/google";
import FigmaLanding from "@/components/landing/FigmaLanding";
import { getHomeTextOverrides } from "@/lib/site-text";
import { getContent, navLabelsFrom } from "@/lib/content";

// Fonts used in the Figma design, exposed as CSS variables for the generated layout.
const manrope = Manrope({ subsets: ["latin"], variable: "--f-manrope", display: "swap" });
const dmSans = DM_Sans({ subsets: ["latin"], variable: "--f-dmsans", display: "swap" });
const jakarta = Plus_Jakarta_Sans({ subsets: ["latin"], variable: "--f-jakarta", display: "swap" });

// Read saved text on each request so admin edits show up straight away.
export const dynamic = "force-dynamic";

export async function generateMetadata(): Promise<Metadata> {
  const seo = await getContent("seo");
  return { title: { absolute: seo.homeTitle }, description: seo.homeDescription };
}

export default async function Home() {
  const [overrides, header] = await Promise.all([getHomeTextOverrides(), getContent("header")]);
  return (
    <div className={`${manrope.variable} ${dmSans.variable} ${jakarta.variable} overflow-x-clip bg-white`}>
      <FigmaLanding overrides={overrides} navLabels={navLabelsFrom(header)} />
    </div>
  );
}
