"use client";

import { useLayoutEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";

/* How fast text grows with the screen, relative to the layout (0 = never, 1 = same as layout). */
const TEXT_GROWTH = 0;

/* Runs as soon as the server HTML is parsed, so the first paint already uses the right scale
 * (React's effect runs later, after hydration, and the first paint could otherwise show 1440px).
 * Scale is never below 1, so narrower screens keep the original centred layout. */
function scaleScript(designWidth: number, designHeight: number) {
  return `(function(){
var W=${designWidth},H=${designHeight},G=${TEXT_GROWTH};
var w=document.currentScript.parentElement;
var f=w.querySelector("[data-lp-frame]");
if(!f)return;
function u(){
  var c=w.clientWidth||document.documentElement.clientWidth;
  var k=Math.max(1,c/W), fill=k>1;
  var tk=fill?1+(k-1)*G:1;
  w.style.height=(H*k)+"px";
  w.style.setProperty("--lp-fk",String(tk/k));
  f.style.left=fill?"0px":"calc(50% - "+(W/2)+"px)";
  f.style.transform="scale("+k+")";
}
u();
window.addEventListener("resize",u);
if(window.ResizeObserver){new ResizeObserver(u).observe(w);}
})();`;
}

/* Scales a fixed-width design frame up so it fills wider desktop screens. */
export default function ScaleToWidth({
  designWidth,
  designHeight,
  children,
}: {
  designWidth: number;
  designHeight: number;
  children: ReactNode;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(1);

  useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;
    const update = () => {
      const width = el.clientWidth || document.documentElement.clientWidth;
      setScale(Math.max(1, width / designWidth));
    };
    update();
    const ro = new ResizeObserver(update);
    ro.observe(el);
    window.addEventListener("resize", update);
    return () => {
      ro.disconnect();
      window.removeEventListener("resize", update);
    };
  }, [designWidth]);

  const filling = scale > 1;
  // Text grows only as much as TEXT_GROWTH allows. Text sizes and text box widths are written as
  // calc(Npx * var(--lp-fk)), so this factor cancels part of the frame's scale for text only.
  const textScale = filling ? 1 + (scale - 1) * TEXT_GROWTH : 1;
  const fk = textScale / scale;

  return (
    <div
      ref={ref}
      className="relative w-full"
      style={{ height: designHeight * scale, "--lp-fk": fk } as CSSProperties}
    >
      <div
        data-lp-frame=""
        className="absolute top-0"
        style={{
          left: filling ? 0 : `calc(50% - ${designWidth / 2}px)`,
          width: designWidth,
          height: designHeight,
          transform: `scale(${scale})`,
          transformOrigin: "0 0",
        }}
      >
        {children}
      </div>
      {/* Placed after the frame so the inline script can find it when it runs. */}
      <script dangerouslySetInnerHTML={{ __html: scaleScript(designWidth, designHeight) }} />
    </div>
  );
}
