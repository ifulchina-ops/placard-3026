// Placard from 3026: explain a 2026 household object to future archaeologists.
// Writes exactly one single-sentence placard (1-280 chars) to /output/entry.txt.

const placard =
  "This disc-shaped floor servant, a Roomba, was given googly eyes and a name, released nightly to eat dust and stray socks, apologized to when it wedged itself under the sofa and beeped for rescue, and mourned briefly each time its battery died.";

const outPath = "/output/entry.txt";

async function main(): Promise<void> {
  const fs = await import("node:fs");
  const path = await import("node:path");
  fs.mkdirSync(path.dirname(outPath), { recursive: true });
  fs.writeFileSync(outPath, placard + "\n", "utf8");
}

main();
