import type { Metadata } from "next";
import { Inter, Manrope, DM_Sans } from "next/font/google";
import "./globals.css";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import { site } from "@/lib/site";
import { getContent, navLabelsFrom } from "@/lib/content";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });
// Same fonts as the landing and feature pages, so the shared navbar looks identical on every page.
const manrope = Manrope({ subsets: ["latin"], variable: "--f-manrope", display: "swap" });
const dmSans = DM_Sans({ subsets: ["latin"], variable: "--f-dmsans", display: "swap" });

// The navbar reads saved labels on each request, so admin edits show up straight away.
export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: { default: site.name, template: `%s – ${site.name}` },
  description: `Privacy policy and terms for ${site.name}.`,
};

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const header = await getContent("header");
  const navLabels = navLabelsFrom(header);
  return (
    <html lang="en" className={`${inter.variable} ${manrope.variable} ${dmSans.variable}`}>
      <body>
        <SiteHeader labels={navLabels} />
        <main>{children}</main>
        <SiteFooter />
      </body>
    </html>
  );
}
