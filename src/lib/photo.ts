import { existsSync } from "node:fs";
import path from "node:path";

/** True when a file under /public exists, so layouts can fall back to a monogram. */
export function publicFileExists(src: string) {
  return Boolean(src) && existsSync(path.join(process.cwd(), "public", src));
}
