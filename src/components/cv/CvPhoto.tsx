import Image from "next/image";
import type { Cv } from "@/lib/cv";

/** Her photo when public/images has it, otherwise the monogram in its place. */
export function CvPhoto({ cv, className, monogramClass }: { cv: Cv; className: string; monogramClass: string }) {
  return (
    <div className={`relative shrink-0 overflow-hidden ${className}`}>
      {cv.photo ? (
        <Image src={cv.photo.src} alt={cv.photo.alt} fill sizes="200px" className="object-cover object-top" />
      ) : (
        <span className={`absolute inset-0 grid place-items-center ${monogramClass}`}>{cv.profile.initials}</span>
      )}
    </div>
  );
}
