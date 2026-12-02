// Placard from 3026: explain a 2026 household object to future archaeologists.
// Writes exactly one single-sentence placard (1-280 chars) to /output/entry.txt.
// Round 2: the dishwasher — a steel box whose loading arrangement was disputed
// nightly and settled by secret reloading. Deadpan label voice, one joke,
// landed at the end: the reload after the other owner went to bed.

const placard =
  "Dishwasher, c. 2026, a steel box with racks that washed the dishes nightly while its owners disputed their correct arrangement, a dispute settled by whichever owner reloaded it after the other had gone to bed.";

const outPath = "/output/entry.txt";

async function main(): Promise<void> {
  const fs = await import("node:fs");
  const path = await import("node:path");
  fs.mkdirSync(path.dirname(outPath), { recursive: true });
  fs.writeFileSync(outPath, placard + "\n", "utf8");
}

main();
