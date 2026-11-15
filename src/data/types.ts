export type NavLink = { label: string; href: string };

export type Stat = {
  /** Number to count up to. */
  value: number;
  prefix?: string;
  suffix?: string;
  /** Shown instead of the number when set (e.g. "Zero"). */
  display?: string;
  label: string;
};

/** Path to an illustration in /public/art (see scripts/generate-art.py). */
export type ArtPath = `/art/${string}.svg`;

export type Role = {
  title: string;
  organisation: string;
  sector: string;
  mode: "On-site" | "Remote" | "Hybrid";
  location: string;
  start: string;
  end: string;
  /** Sector emblem shown on the timeline. */
  art: ArtPath;
  /** One-line headline shown beside the role. */
  highlight: string;
  duties: string[];
};

export type ExpertiseArea = {
  art: ArtPath;
  title: string;
  body: string;
};

export type Principle = { word: string; body: string; art: ArtPath };

export type Degree = {
  award: string;
  short: string;
  institution: string;
  location: string;
  start: string;
  end: string;
  coursework: string[];
};
