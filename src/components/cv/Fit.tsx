"use client";

import { useEffect, useRef } from "react";

const SHEET = 794;

/**
 * Scales an A4 sheet down to its container's width (never up).
 * `clip` crops the height to one A4 page, for thumbnails.
 */
export function Fit({ children, clip = false }: { children: React.ReactNode; clip?: boolean }) {
  const outer = useRef<HTMLDivElement>(null);
  const inner = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const o = outer.current;
    const i = inner.current;
    if (!o || !i) return;
    const apply = () => {
      const scale = Math.min(1, o.clientWidth / SHEET);
      i.style.transform = `scale(${scale})`;
      o.style.height = `${(clip ? 1123 : i.offsetHeight) * scale}px`;
    };
    apply();
    const ro = new ResizeObserver(apply);
    ro.observe(o);
    ro.observe(i);
    return () => ro.disconnect();
  }, [clip]);

  return (
    <div ref={outer} className="cv-fit relative w-full overflow-hidden">
      <div ref={inner} className="mx-auto w-[794px] origin-top-left">
        {children}
      </div>
    </div>
  );
}
