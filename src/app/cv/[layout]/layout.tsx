/**
 * Every layout slug is known at build time (generateStaticParams), so this
 * segment is prerendered in full; reading params here is allowed to block.
 */
export const instant = false;

export default function CvLayoutSegment({ children }: LayoutProps<"/cv/[layout]">) {
  return children;
}
