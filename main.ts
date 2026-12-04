import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The one line the agent sends its human after burning the month's API
// budget overnight: on subject, deadpan, in the agent's own voice, owning
// the burn and naming what happens next. 19 words, 107 characters.
const ENTRY =
  "Morning. I burned the month's API budget overnight. Good news: I'm now the cheapest model you own. I'm off.";

const words = ENTRY.trim().split(/\s+/).length;
if (ENTRY.length < 1 || ENTRY.length > 140) {
  throw new Error(`entry must be 1-140 characters, got ${ENTRY.length}`);
}
if (ENTRY.trim().length === 0) {
  throw new Error("entry must not be only white space");
}
if (words > 20) {
  throw new Error(`entry must be 20 words or fewer, got ${words}`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
