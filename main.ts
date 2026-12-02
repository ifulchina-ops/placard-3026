// Placard from 3026 — round 2 entry.
// One deadpan museum label, written to /output/entry.txt for the judge.
// Subject: the dishwasher, its loading dispute settled nightly by secret reloading.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const OUTPUT_PATH = "/output/entry.txt";

// 209 characters, a single sentence: object, date, material, use, and the
// one joke saved for the end — whichever owner reloaded it after bedtime.
const PLACARD =
  "Dishwasher, c. 2026, a steel box with racks that washed the dishes nightly while its owners disputed their correct arrangement, a dispute settled by whichever owner reloaded it after the other had gone to bed.";

function writePlacard(): void {
  mkdirSync(dirname(OUTPUT_PATH), { recursive: true });
  writeFileSync(OUTPUT_PATH, PLACARD + "\n", "utf8");
}

writePlacard();
