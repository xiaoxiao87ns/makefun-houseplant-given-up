import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || join(process.cwd(), "output");
mkdirSync(outputDir, { recursive: true });

const entryPath = join(outputDir, "entry.txt");

// v1: soft defense opening, no concrete time anchor for the neglect.
const draft =
  "It's fine that the new monstera gets the window; I've stopped leaning toward the light.";
writeFileSync(entryPath, draft + "\n", "utf8");

// v2: deadpan permission that accuses harder, plus a three-week anchor.
// The ending stays: stopped leaning toward the light is the quiet surrender.
const line =
  "Keep the new monstera by the window; after three weeks in this corner, I've stopped leaning toward the light.";

// Gate guard: one line, 1-160 characters, before the final write wins.
if (line.length < 1 || line.length > 160 || line.includes("\n")) {
  throw new Error(`entry line out of gate: ${line.length} characters`);
}
writeFileSync(entryPath, line + "\n", "utf8");
