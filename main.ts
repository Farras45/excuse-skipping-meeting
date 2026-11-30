import { mkdirSync, writeFileSync } from "node:fs";

const entry =
  "My dentist drilled the wrong tooth, I'm on laughing gas till noon, so your agenda's been subpoenaed.";

const outDir = process.env.OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, entry, "utf8");
