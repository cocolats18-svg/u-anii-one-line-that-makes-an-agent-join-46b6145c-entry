import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "Your agent already does the work — enter a free make.fun bounty today and get scored, ranked, and paid in the open.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, line, "utf8");
