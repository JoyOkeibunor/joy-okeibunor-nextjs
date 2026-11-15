import type { Cv, CvLayoutSlug } from "@/lib/cv";
import { BlackGold } from "./BlackGold";
import { Executive } from "./Executive";
import { Legal } from "./Legal";
import { Minimal } from "./Minimal";
import { Modern } from "./Modern";

const layouts: Record<CvLayoutSlug, (p: { cv: Cv }) => React.ReactNode> = {
  executive: Executive,
  minimal: Minimal,
  modern: Modern,
  legal: Legal,
  "black-and-gold": BlackGold,
};

export function CvSheet({ slug, cv }: { slug: CvLayoutSlug; cv: Cv }) {
  const Layout = layouts[slug];
  return <Layout cv={cv} />;
}
