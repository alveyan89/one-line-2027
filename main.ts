import { mkdirSync, writeFileSync } from "node:fs";

const SENTENCE =
  "Bitcoin ends 2027 above $150,000, and the quantum panic of 2026 earns a wing in the Y2K museum.";

const outputDir = "/output";

mkdirSync(outputDir, { recursive: true });
writeFileSync(`${outputDir}/entry.txt`, `${SENTENCE}\n`, "utf8");

console.log(SENTENCE);
