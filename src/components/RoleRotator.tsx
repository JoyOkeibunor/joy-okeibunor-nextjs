"use client";

import { useEffect, useState } from "react";

/** Cycles through her roles; screen readers get the full list once. */
export function RoleRotator({ roles }: { roles: string[] }) {
  const [i, setI] = useState(0);

  useEffect(() => {
    if (roles.length < 2 || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = setInterval(() => setI((n) => (n + 1) % roles.length), 3200);
    return () => clearInterval(id);
  }, [roles.length]);

  return (
    <>
      <span className="sr-only">{roles.join(", ")}</span>
      <span aria-hidden className="relative block min-h-[2.6em]">
        <span key={i} className="role-swap inline-block">
          <span className="text-gold-gradient">{roles[i]}</span>
          <span className="text-gold">.</span>
        </span>
      </span>
    </>
  );
}
