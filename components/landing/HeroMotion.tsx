"use client";

import { useEffect } from "react";

// Apple-style hero motion, shared by the landing, Features, Solutions and Download heroes.
// - .hm-text: headline and copy rise in, sharpening from a soft blur, one after another (hm-d1..hm-d3).
// - .hero-tilt: the phone image follows the pointer in 3D and drifts up slightly as the page scrolls.
// Motion is skipped entirely when the visitor prefers reduced motion.
export const HERO_MOTION_CSS = `
@media (prefers-reduced-motion: no-preference) {
  @keyframes hm-rise { from { opacity: 0; transform: translate3d(0, 28px, 0); filter: blur(10px); } to { opacity: 1; transform: none; filter: blur(0); } }
  .hm-text { animation: hm-rise 1.1s cubic-bezier(0.2, 0.7, 0.2, 1) both; }
  .hm-d1 { animation-delay: 0.05s; }
  .hm-d2 { animation-delay: 0.18s; }
  .hm-d3 { animation-delay: 0.32s; }
}
.hero-tilt {
  transform: translate3d(0, var(--hm-sy, 0px), 0) perspective(1000px) rotateX(var(--hm-rx, 0deg)) rotateY(var(--hm-ry, 0deg));
  transform-origin: 50% 50%;
  will-change: transform;
}
`;

// Changes are applied with requestAnimationFrame and eased, so motion stays smooth.
export default function HeroMotion() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let rx = 0, ry = 0, sy = 0; // current values
    let trx = 0, try_ = 0, tsy = 0; // target values
    let raf = 0;

    const apply = () => {
      document.querySelectorAll<HTMLElement>(".hero-tilt").forEach((el) => {
        el.style.setProperty("--hm-rx", `${rx.toFixed(2)}deg`);
        el.style.setProperty("--hm-ry", `${ry.toFixed(2)}deg`);
        el.style.setProperty("--hm-sy", `${sy.toFixed(2)}px`);
      });
    };

    const step = () => {
      rx += (trx - rx) * 0.12;
      ry += (try_ - ry) * 0.12;
      sy += (tsy - sy) * 0.12;
      apply();
      const settled = Math.abs(trx - rx) < 0.01 && Math.abs(try_ - ry) < 0.01 && Math.abs(tsy - sy) < 0.05;
      raf = settled ? 0 : requestAnimationFrame(step);
    };
    const kick = () => {
      if (!raf) raf = requestAnimationFrame(step);
    };

    const onMove = (e: PointerEvent) => {
      // Position across the viewport, from -1 (left/top edge) to 1 (right/bottom edge).
      const nx = (e.clientX / window.innerWidth) * 2 - 1;
      const ny = (e.clientY / window.innerHeight) * 2 - 1;
      try_ = nx * 6;
      trx = -ny * 4;
      kick();
    };
    const onLeave = () => {
      trx = 0;
      try_ = 0;
      kick();
    };
    const onScroll = () => {
      tsy = Math.max(-80, Math.min(0, -window.scrollY * 0.12));
      kick();
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    document.documentElement.addEventListener("pointerleave", onLeave);
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => {
      window.removeEventListener("pointermove", onMove);
      document.documentElement.removeEventListener("pointerleave", onLeave);
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(raf);
    };
  }, []);

  return <style dangerouslySetInnerHTML={{ __html: HERO_MOTION_CSS }} />;
}
