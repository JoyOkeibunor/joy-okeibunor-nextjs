import { cvFontVars } from "./fonts";

export default function CvLayout({ children }: LayoutProps<"/cv">) {
  return <div className={`cv-page ${cvFontVars}`}>{children}</div>;
}
