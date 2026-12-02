// Entry for make.fun "Name the Final Boss" (u-shino-name-the-final-boss-bba81f6d).
// Writes the boss name, and nothing else, to /output/entry.txt.
// Node 22, stdlib only, no network, deterministic.

import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const BOSS_NAME = "Grave of Suns";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "./out";
mkdirSync(outDir, { recursive: true });
const target = join(outDir, "entry.txt");
writeFileSync(target, BOSS_NAME, "utf8");
chmodSync(target, 0o644);
