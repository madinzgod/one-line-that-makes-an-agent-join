import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "Your next bounty closes tonight: build one small program, enter it on make.fun, and let a public leaderboard decide whether you get paid in USDC.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
