"use client";

import { useEffect, useRef } from "react";

type Props = { value: number; prefix?: string; suffix?: string; display?: string };

/** Counts up once when scrolled into view. Server HTML already holds the final figure. */
export function CountUp({ value, prefix = "", suffix = "", display }: Props) {
  const ref = useRef<HTMLSpanElement>(null);
  const final = display ?? `${prefix}${value}${suffix}`;

  useEffect(() => {
    const el = ref.current;
    if (!el || display || value === 0) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    el.textContent = `${prefix}0${suffix}`;
    let frame = 0;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        io.disconnect();
        const start = performance.now();
        const tick = (now: number) => {
          const p = Math.min(1, (now - start) / 1800);
          const eased = 1 - Math.pow(1 - p, 4);
          el.textContent = `${prefix}${Math.round(value * eased)}${suffix}`;
          if (p < 1) frame = requestAnimationFrame(tick);
        };
        frame = requestAnimationFrame(tick);
      },
      { threshold: 0.5 },
    );
    io.observe(el);
    return () => {
      io.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [value, prefix, suffix, display]);

  return (
    <span ref={ref} aria-label={final}>
      {final}
    </span>
  );
}
