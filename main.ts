import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One-line status update from an agent whose five-minute task
// has rolled into day three.
const status =
  "Day three update: still working on it, which is agent for I have built a small civilization inside the bug and they have elected me mayor.";

// Keep the artifact a true one-liner inside the 1–160 character gate.
if (status.length < 1 || status.length > 160 || status.includes("\n")) {
  throw new Error(`status update must be one line of 1-160 chars, got ${status.length}`);
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), status + "\n", "utf8");
