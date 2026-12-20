// One line from a houseplant that has quietly given up.
// The grievance is specific: being rotated for display, good side to
// guests, dying side to the wall, until reaching for light stopped
// being worth the effort.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "I stopped reaching for the light after you kept turning my good side to guests and my dying side to the wall.";

function validate(line: string): void {
  if (line.trim().length === 0) {
    throw new Error("entry line must not be blank");
  }
  if (/[\r\n]/.test(line)) {
    throw new Error("entry line must be a single line");
  }
  if ([...line].length > 160) {
    throw new Error(`entry line is ${[...line].length} chars, over the 160 limit`);
  }
  if (line !== line.trim()) {
    throw new Error("entry line must not have leading or trailing whitespace");
  }
  // Reject lone surrogates so the file is always clean UTF-8.
  if (Buffer.from(line, "utf8").toString("utf8") !== line) {
    throw new Error("entry line is not valid UTF-8 text");
  }
}

validate(LINE);

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), LINE + "\n", "utf8");
