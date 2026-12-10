"use client";

import { useEffect, useState } from "react";

type Item = { id: string; title: string };

// "On this page" list for the privacy policy. Highlights the section currently in view.
export default function PolicyToc({ items }: { items: Item[] }) {
  const [active, setActive] = useState<string | undefined>(items[0]?.id);

  useEffect(() => {
    const els = items
      .map((i) => document.getElementById(i.id))
      .filter((e): e is HTMLElement => e !== null);
    if (els.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible[0]) setActive(visible[0].target.id);
      },
      { rootMargin: "-100px 0px -60% 0px" },
    );
    els.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [items]);

  return (
    <nav aria-label="On this page" className="flex flex-col text-[15px]">
      {items.map((i) => {
        const isActive = i.id === active;
        return (
          <a
            key={i.id}
            href={`#${i.id}`}
            aria-current={isActive ? "location" : undefined}
            className={`border-l-2 py-2.5 pl-4 transition-colors ${
              isActive
                ? "border-[#5740D7] font-semibold text-[#5740D7]"
                : "border-transparent text-[#84828E] hover:text-[#5740D7]"
            }`}
          >
            {i.title}
          </a>
        );
      })}
    </nav>
  );
}
