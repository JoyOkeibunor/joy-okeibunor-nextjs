import type { NavLink } from "./types";

export const site = {
  title: "Joy Okeibunor — Legal Operations & Compliance",
  description:
    "Joy Okeibunor is a legal operations and compliance professional in Nigeria: contract review and drafting, regulatory compliance, legal research and records management.",
  keywords: [
    "Joy Okeibunor",
    "Legal Assistant",
    "Paralegal",
    "Compliance Officer",
    "Contract Review",
    "Nigeria",
  ],
  /** Set NEXT_PUBLIC_SITE_URL in production; this is only the fallback. */
  url: "http://localhost:3000",
  nav: [
    { label: "About", href: "#about" },
    { label: "Expertise", href: "#expertise" },
    { label: "Experience", href: "#experience" },
    { label: "Education", href: "#education" },
    { label: "CV", href: "/cv" },
    { label: "Contact", href: "#contact" },
  ] satisfies NavLink[],
  copyrightYear: 2026,
  credit: { label: "Fera by MLabs", href: "https://fera.mlabs.ng" },
};
