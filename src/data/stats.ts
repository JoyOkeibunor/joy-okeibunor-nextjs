import type { Stat } from "./types";

export const stats: Stat[] = [
  { value: 3, suffix: "+", label: "Years in legal practice and compliance" },
  { value: 50, suffix: "+", label: "Contracts, NDAs and agreements managed a year" },
  { value: 100, suffix: "%", label: "On-time filings and submissions" },
  { value: 40, suffix: "%", label: "Faster document retrieval after reorganising files" },
  { value: 0, display: "Zero", label: "Documentation errors" },
];

/** The three figures pinned around the hero portrait. */
export const heroBadges = [
  { value: "3+", label: "Years" },
  { value: "50+", label: "Contracts a year" },
  { value: "100%", label: "On-time filing" },
];
