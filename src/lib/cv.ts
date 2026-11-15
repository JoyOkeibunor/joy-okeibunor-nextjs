import { cv, cvLayouts, type CvLayoutSlug } from "@/data/cv";
import { education } from "@/data/education";
import { experience } from "@/data/experience";
import { profile } from "@/data/profile";
import { skills, strengths, tools } from "@/data/skills";
import { stats } from "@/data/stats";
import { publicFileExists } from "./photo";

export function getCv() {
  return {
    ...cv,
    profile,
    experience,
    education,
    skills,
    tools,
    strengths,
    stats,
    photo: publicFileExists(profile.photo.src) ? profile.photo : null,
  };
}

export type Cv = ReturnType<typeof getCv>;

export function findLayout(slug: string) {
  return cvLayouts.find((l) => l.slug === slug) as (typeof cvLayouts)[number] | undefined;
}

export type { CvLayoutSlug };

export function contactItems(c: Cv) {
  const { contact } = c.profile;
  return [
    { icon: "mail" as const, label: contact.email, href: `mailto:${contact.email}` },
    { icon: "phone" as const, label: contact.phone, href: contact.phoneHref },
    { icon: "pin" as const, label: contact.location },
    { icon: "linkedin" as const, label: contact.linkedin.label, href: contact.linkedin.href },
  ];
}
