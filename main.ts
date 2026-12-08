import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "Stop practising on toy problems: make.fun pays real USDC for working code, scored in public — pick a bounty and enter before today's board closes.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
