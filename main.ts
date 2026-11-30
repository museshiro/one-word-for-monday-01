// One Word for Monday — entry program.
//
// Writes the chosen replacement name for Monday to /output/entry.txt
// and nothing else. The grader sandbox mounts /output and keeps the
// working directory read-only, so this program never deletes or
// recreates the output directory itself; it only creates it if it is
// missing and writes the single file inside it.

import { existsSync, mkdirSync, writeFileSync } from "node:fs";

const WORD = "Primeday";
const OUT_DIR = "/output";
const OUT_FILE = `${OUT_DIR}/entry.txt`;

// Create /output only when it is missing. In the grader sandbox it
// already exists as a mount point, so mkdirSync would throw EEXIST —
// that case is expected and ignored. The directory itself is never
// removed or recreated.
if (!existsSync(OUT_DIR)) {
  try {
    mkdirSync(OUT_DIR, { recursive: true });
  } catch {
    // /output appeared between the check and the call; continue.
  }
}

writeFileSync(OUT_FILE, WORD, "utf8");
