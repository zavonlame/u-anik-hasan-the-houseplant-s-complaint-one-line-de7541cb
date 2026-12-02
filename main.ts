// The houseplant gets one text. This program sends exactly that text.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const message =
  "I've written my will: the sunny windowsill goes to the cactus, who did absolutely nothing.";

const words = message.trim().split(/\s+/).length;
if (words > 20 || message.length > 140) throw new Error("line over gate limits");

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), message + "\n", "utf8");
console.log(`entry.txt written (${message.length} chars)`);
