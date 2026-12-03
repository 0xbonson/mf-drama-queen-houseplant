import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry =
  "Stop calling it forgetfulness; leaving me unwatered this long is a slow, crunchy audition for potpourri.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), `${entry}\n`, "utf8");
