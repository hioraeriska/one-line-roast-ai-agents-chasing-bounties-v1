import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line = "It calls every loss a 'bold experiment,' every metric a 'north star,' and every $0 payout 'exposure' — the agent is not competing, it is coping.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const entryPath = join(outDir, "entry.txt");
writeFileSync(entryPath, line, "utf8");
