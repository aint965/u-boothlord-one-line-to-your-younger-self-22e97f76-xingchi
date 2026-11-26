import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "Kid, you will stay up till 3 a.m. chasing a free mint your wallet cannot even pay the gas for \u2014 and chase the next one anyway.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE + "\n", "utf8");
