import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY = "Everyone took a slice and left me here like the terms and conditions — cold, unwanted, and somehow still legally binding.";

// Bounty gate: max 140 karakter, satu baris — tolak sendiri sebelum menulis file.
if (ENTRY.length > 140 || ENTRY.includes("\n")) {
  throw new Error("ENTRY melanggar gate bounty: harus <= 140 karakter dan satu baris.");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
