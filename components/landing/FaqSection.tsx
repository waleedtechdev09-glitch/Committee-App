/* FAQ section (heading + accordion), shared by the landing page and the features page. */
import FaqList, { type Faq } from "./FaqList";

export default function FaqSection({ items }: { items?: readonly Faq[] }) {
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
        Frequently Asked Questions
      </h2>
      <div className="mx-auto mt-[27px] max-w-[1012px]">
        <FaqList items={items} />
      </div>
    </div>
  );
}
