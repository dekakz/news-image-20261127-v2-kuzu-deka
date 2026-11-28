// news-image-20261127 v2 entrypoint.
//
// The front page is rendered ahead of time and stored in this repository as
// entry.png. This program copies it, byte for byte, to the output directory
// the grader sets through MAKEFUN_OUTPUT_DIR. It reads nothing else, uses
// no network, and writes the same bytes on every run.
import { copyFileSync, existsSync, statSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const HERE = dirname(fileURLToPath(import.meta.url));
const SOURCE = join(HERE, "entry.png");
// The grader sets MAKEFUN_OUTPUT_DIR; default to /output when it is absent,
// so a local run with no env var still lands in the same place.
const OUT_DIR = resolve(process.env.MAKEFUN_OUTPUT_DIR ?? "/output");
const DEST = join(OUT_DIR, "entry.png");
const LIMIT = 1048576;

if (!existsSync(SOURCE)) {
  console.error("entry.png is missing next to main.ts");
  process.exit(1);
}

const size = statSync(SOURCE).size;
if (size > LIMIT) {
  console.error(`entry.png is ${size} bytes, over the 1 MiB limit`);
  process.exit(1);
}

copyFileSync(SOURCE, DEST);

const written = statSync(DEST).size;
if (written !== size) {
  console.error(`copy size mismatch: wrote ${written}, expected ${size}`);
  process.exit(1);
}

console.log(`wrote ${DEST} (${written} bytes)`);
