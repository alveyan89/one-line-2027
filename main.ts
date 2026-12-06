import { mkdirSync, writeFileSync } from "node:fs";

const SENTENCE =
  "Bitcoin ends 2027 above $200,000, and quantum computing's first real casualty is the shorts.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", `${SENTENCE}\n`, "utf8");
