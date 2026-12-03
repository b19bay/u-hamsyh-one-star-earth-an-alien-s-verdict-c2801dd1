// One-Star Earth: An Alien's Verdict — make.fun entry
// Writes one alien tourist's one-star review to /output/entry.txt.
// Angle: Earth as a hotel — dawn breakfast you never ordered, Wi-Fi
// that only works near windows, locals who call it a holiday.
// Deadpan throughout; the star rating does the shouting.
// Node 22 stdlib only. No network, no clock, no randomness:
// two runs produce byte-identical output.
import { chmodSync, mkdirSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

const line =
  "One star: the complimentary breakfast arrives at dawn whether you asked for it or not, the Wi-Fi only works near windows, and the locals insist this is a holiday.";

mkdirSync(outputDir, { recursive: true });
// Empty the output directory's contents only — never remove the dir itself.
for (const name of readdirSync(outputDir)) {
  rmSync(join(outputDir, name), { recursive: true, force: true });
}

writeFileSync(join(outputDir, "entry.txt"), line + "\n", "utf8");
chmodSync(join(outputDir, "entry.txt"), 0o644);
console.log(`wrote entry.txt (${line.length} chars)`);
