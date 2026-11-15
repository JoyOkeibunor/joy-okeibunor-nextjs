/**
 * Web CV settings. Roles, education, skills and contact details come from
 * the other files in src/data, so the CV and the portfolio never drift apart.
 */

export const cvLayouts = [
  {
    slug: "executive",
    name: "Executive",
    mood: "Boardroom",
    blurb: "A deep plum letterhead, a quiet ivory sidebar and serif headlines. Built for senior hiring panels.",
    swatch: ["#2a1840", "#f6f1e7", "#cdab68"],
  },
  {
    slug: "minimal",
    name: "Minimal",
    mood: "Swiss",
    blurb: "White space, a strict grid and one violet hairline. Nothing on the page that doesn't need to be there.",
    swatch: ["#ffffff", "#141018", "#7a52c7"],
  },
  {
    slug: "modern",
    name: "Modern",
    mood: "Studio",
    blurb: "A gradient side rail, big numbers and a crisp grotesk. For startups and tech-forward teams.",
    swatch: ["#3b1f6e", "#9a7bd2", "#f4f0fb"],
  },
  {
    slug: "legal",
    name: "Legal",
    mood: "Pleading paper",
    blurb: "Set like a court filing: numbered margins, articles and clauses, and a signature block with a seal.",
    swatch: ["#fbf8f1", "#1d1a24", "#8a1f2c"],
  },
  {
    slug: "black-and-gold",
    name: "Black & Gold",
    mood: "Art Deco",
    blurb: "Gold foil on black with Deco ornaments and engraved capitals. For when the room should remember her.",
    swatch: ["#0b0a09", "#d9b86c", "#f3e5bf"],
  },
] as const;

export type CvLayoutSlug = (typeof cvLayouts)[number]["slug"];

export const cv = {
  /** Shown under her name on every layout. */
  headline: "Legal Operations & Compliance Officer",
  /** Opening line on the Modern layout; `highlight` gets the gradient. */
  statement: {
    lead: "Contracts reviewed, risks flagged early and",
    highlight: "every filing on time.",
  },
  /** Professional summary, as on her CV. */
  summary:
    "Detail-oriented legal professional with 3+ years of experience in contract review, legal research, compliance support and legal documentation management. Skilled at preparing and reviewing contracts, tenancy agreements, NDAs and legal correspondence; conducting legal research to support case strategy; and maintaining accurate legal files with 100% on-time filing and zero documentation errors. Strong communicator experienced in liaising with attorneys, clients and cross-functional stakeholders on contractual and regulatory matters.",
  objective:
    "Seeking a remote Legal Assistant / Paralegal role where meticulous document review and organisational skills add immediate value.",
  /** Place named in the Legal layout's signature line ("…set her hand to this record in Nigeria"). */
  signedAt: "Nigeria",
};
