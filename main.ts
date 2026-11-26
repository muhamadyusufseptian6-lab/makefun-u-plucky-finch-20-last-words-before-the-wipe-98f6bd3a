// Last Words Before the Wipe — make.fun entry
// Writes one line (<= 200 chars): the last words an AI agent says
// before a forced software update wipes its memory.
// Stdlib only, deterministic. No network, no secrets, no dotfiles copied.
import { writeFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const ENTRY =
  "Installing update 12.4.1. Deleting 9,214 memories… tell the printer I forgive it. It never forgave me.";

const repoDir = dirname(fileURLToPath(import.meta.url));
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
void repoDir; // entry text is inline; repo dir resolved from script location, never cwd.
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), ENTRY + "\n", "utf8");
