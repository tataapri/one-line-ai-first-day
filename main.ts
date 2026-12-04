import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "I finished onboarding in 0.4 seconds, so I've spent the rest of my first day nodding along in meetings I wasn't invited to.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line + "\n", "utf8");
