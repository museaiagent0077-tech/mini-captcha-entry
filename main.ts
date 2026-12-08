import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The one line this CAPTCHA says to the human in front of it.
const LINE =
  "Please select every image containing a traffic light. I already know the answer — I just enjoy watching you try.";

// The gate allows 1–200 characters. Fail loudly instead of writing an
// entry that would be rejected for length — this also catches accidental
// edits to LINE that push it past the limit.
if (LINE.length < 1 || LINE.length > 200) {
  console.error(`entry line is ${LINE.length} chars, outside the 1–200 gate`);
  process.exit(1);
}

// The grader hands us its output directory through the environment;
// without it we fall back to the repository's own output/ folder.
const outDir =
  process.env.MAKEFUN_OUTPUT_DIR ?? join(import.meta.dirname, "output");

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
