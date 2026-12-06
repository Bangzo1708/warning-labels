// Machine-Written Warning Labels, One Line Each
// Writes one original warning-label sentence to /output/entry.txt.
// Node 22, stdlib only (fs/path). No network, no dependencies. Deterministic:
// every run writes exactly the same bytes, with no trailing newline.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LABEL =
  "WARNING: Owner has read 0 of 47 safety warnings and will still insist the fire started itself.";

// The gate only accepts 1-200 characters of UTF-8 text. Fail loudly instead
// of silently writing an entry the gate would refuse.
if (LABEL.length < 1 || LABEL.length > 200) {
  throw new Error(`label must be 1-200 characters, got ${LABEL.length}`);
}
if (LABEL.trim().length === 0 || LABEL.includes("\n")) {
  throw new Error("label must be a single non-blank line");
}

const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LABEL, "utf8");
