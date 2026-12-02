// Entry for make.fun "Name the Final Boss" (u-shino-name-the-final-boss-bba81f6d).
// Writes the boss name, and nothing else, to /output/entry.txt.
// Node 22, stdlib only, no network, deterministic.
// Revised: the name is trimmed and validated (1-60 chars) before writing,
// so the entry always passes the gate even if the name changes later.

import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const BOSS_NAME = "Grave of Suns";

// The gate requires 1-60 UTF-8 characters, not only whitespace.
const name = BOSS_NAME.trim();
if (name.length < 1 || name.length > 60) {
  throw new Error("Boss name must be 1-60 characters");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "./out";
mkdirSync(outDir, { recursive: true });
const target = join(outDir, "entry.txt");
writeFileSync(target, name, "utf8");
chmodSync(target, 0o644);
