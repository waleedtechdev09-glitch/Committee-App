/* FAQ section (heading + accordion), shared by the landing, features and solutions pages.
 * Pages that pass their own items use them; the landing page (no items) uses the saved landing FAQ. */
import FaqList, { type Faq } from "./FaqList";
import { getContent } from "@/lib/content";

export default async function FaqSection({ items, title }: { items?: readonly Faq[]; title?: string }) {
  const saved = items ? null : await getContent("landingFaq");
  const heading = title ?? saved?.title ?? "Frequently Asked Questions";
  const list = items ?? saved?.items ?? [];
  return (
    <div className="w-full">
      <h2
        className="text-center"
        style={{
          fontFamily: "var(--f-manrope), sans-serif",
          fontSize: 40,
          fontWeight: 800,
          lineHeight: "58px",
          letterSpacing: "-0.01em",
          color: "#201b35",
          margin: 0,
        }}
      >
        {heading}
      </h2>
      <div className="mx-auto mt-[27px] max-w-[1012px]">
        <FaqList items={list} />
      </div>
    </div>
  );
}
