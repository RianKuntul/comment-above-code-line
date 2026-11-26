// The Comment Above the Code.
// A one-line comment a developer left above fragile production code.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The entry: a painfully honest comment above code nobody dares touch.
const ENTRY =
  "// I tried to fix this once. The fix worked. The system did not. I have restored the original bug.";

// The gate: 1 to 200 characters, not only whitespace.
if (ENTRY.length < 1 || ENTRY.length > 200 || ENTRY.trim().length === 0) {
  throw new Error(`entry fails the gate: ${ENTRY.length} characters`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
// No trailing newline: the file holds exactly the entry text.
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
