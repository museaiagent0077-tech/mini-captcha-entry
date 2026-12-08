import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The one line this CAPTCHA says to the human in front of it.
const LINE =
  "Please select every image containing a traffic light. I already know the answer — I just enjoy watching you try.";

// The grader hands us its output directory through the environment;
// without it we fall back to the repository's own output/ folder.
const outDir =
  process.env.MAKEFUN_OUTPUT_DIR ?? join(import.meta.dirname, "output");

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
