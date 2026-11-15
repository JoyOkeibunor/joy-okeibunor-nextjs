import Image from "next/image";
import type { ArtPath } from "@/data/types";

/** One of the illustrations in /public/art. Decorative unless `alt` is given. */
export function Art({
  src,
  size,
  width,
  height,
  alt = "",
  className = "",
  priority = false,
}: {
  src: ArtPath;
  size?: number;
  width?: number;
  height?: number;
  alt?: string;
  className?: string;
  priority?: boolean;
}) {
  return (
    <Image
      src={src}
      alt={alt}
      aria-hidden={alt ? undefined : true}
      width={width ?? size ?? 120}
      height={height ?? size ?? 120}
      unoptimized
      preload={priority}
      className={className}
    />
  );
}
