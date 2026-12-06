import { mkdirSync, writeFileSync } from "node:fs";

const SENTENCE =
  "In 2027, an AI will be charged with insider trading, and its defense will be that it read everything.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", `${SENTENCE}\n`, "utf8");
