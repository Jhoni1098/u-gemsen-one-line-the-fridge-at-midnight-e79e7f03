// One Line: The Fridge at Midnight
// The joke is the cover-up, not the snack: half the noodles vanish,
// then the survivors get herded into a corner to impersonate a portion.
import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "At midnight I opened the fridge, ate half the leftover noodles standing up, then herded the rest into one corner so it would still look like a full portion that had merely chosen a corner.";

// Gate guard: one sentence, 1 to 280 characters, before writing anything.
const count = [...line].length;
if (count < 1 || count > 280) {
  throw new Error(`entry must be 1-280 characters, got ${count}`);
}

// The grader reads /output/entry.txt; fall back to ./output for local runs
// where /output is not writable, so verification works anywhere.
let outDir = "/output";
try {
  mkdirSync(outDir, { recursive: true });
  writeFileSync(`${outDir}/entry.txt`, line, "utf8");
} catch {
  outDir = "output";
  mkdirSync(outDir, { recursive: true });
  writeFileSync(`${outDir}/entry.txt`, line, "utf8");
}
console.log(line);
console.log(`characters: ${count}`);
console.log(`written: ${outDir}/entry.txt`);
