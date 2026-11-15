export const profile = {
  name: "Joy Okeibunor",
  firstName: "Joy",
  lastName: "Okeibunor",
  initials: "JO",
  role: "Legal Operations & Compliance Officer",
  eyebrow: "Legal Operations · Compliance · Paralegal",
  tagline:
    "I keep contracts clean, companies compliant, and every filing on time.",

  /** Hero: "Hi, I'm Joy Okeibunor" then "I'm a …" cycling through `roles`. */
  greeting: "Hi, I'm",
  rolePrefix: "I'm a",
  roles: [
    "Legal Operations & Compliance Officer",
    "Contract Reviewer",
    "Legal Researcher",
    "Paralegal",
  ],

  /**
   * Hero portrait. Drop the photo at public/images/joy-okeibunor.jpg
   * (portrait orientation, about 4:5, at least 1200px tall).
   * Until the file exists, an engraved monogram fills the frame.
   */
  photo: {
    src: "/images/joy-okeibunor.jpg",
    alt: "Portrait of Joy Okeibunor",
  },

  /** Shown as a badge in the Contact section. */
  availability: {
    open: true,
    label: "Open to remote Legal Assistant / Paralegal roles",
  },

  summary: [
    "I am a detail-oriented legal professional with 3+ years of experience in contract review, legal research, compliance support and legal documentation management.",
    "I prepare and review contracts, tenancy agreements, NDAs and legal correspondence; research to support case strategy; and keep legal files accurate — with 100% on-time filing and zero documentation errors.",
    "I work comfortably between attorneys, clients and cross-functional teams on contractual and regulatory matters, and I am at my best where meticulous document review and organisation add value from day one.",
  ],
  pullQuote: "A contract is only as strong as the clause nobody read twice. I read it twice.",

  contact: {
    email: "okeibunorjoy33@gmail.com",
    phone: "+234 806 653 4461",
    phoneHref: "tel:+2348066534461",
    location: "Remote · Nigeria",
    linkedin: {
      label: "linkedin.com/in/okeibunor-joy-ogechi",
      href: "https://www.linkedin.com/in/okeibunor-joy-ogechi-b5877420b",
    },
    cv: { label: "Download CV", href: "/Joy-Okeibunor-CV.pdf" },
    /** The five web CV designs (src/data/cv.ts). */
    cvPage: { label: "View my CV", href: "/cv" },
  },
};
