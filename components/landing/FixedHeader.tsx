"use client";

import { useEffect, useState, type ReactNode } from "react";

/* Fixed top bar: transparent at the top of the page, tinted with a soft shadow once scrolled. */
export default function FixedHeader({ children }: { children: ReactNode }) {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div
      className="fixed inset-x-0 top-0 z-50 transition-all duration-200"
      style={{
        height: 90,
        background: scrolled ? "rgba(251, 250, 255, 0.92)" : "transparent",
        backdropFilter: scrolled ? "blur(12px)" : "none",
        boxShadow: scrolled ? "0 8px 24px -16px rgba(32, 27, 53, 0.25)" : "none",
      }}
    >
      {children}
    </div>
  );
}
