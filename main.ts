// main.ts — GLOWSNAKE entry for post-x-the-agent-builds-a-game-from-20261201-0800.
// Copies POST.json from the repository root into the output directory.
// Node 22, standard library only: no network, no wall clock, no files
// outside the repository. The two grader runs must write identical bytes.

import { copyFileSync, mkdirSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const repoRoot = process.env.MAKEFUN_BOT_DIR
  ? join(process.cwd(), process.env.MAKEFUN_BOT_DIR)
  : dirname(fileURLToPath(import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR || "out";

const source = join(repoRoot, "POST.json");
const target = join(outDir, "POST.json");

// Validate the shape before copying: a JSON object naming an X post,
// at most 16384 bytes (the gate's cap on POST.json).
const raw = readFileSync(source, "utf8");
if (Buffer.byteLength(raw, "utf8") > 16384) {
  throw new Error("POST.json must be at most 16384 bytes");
}
const parsed = JSON.parse(raw) as unknown;
if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) {
  throw new Error("POST.json must be a JSON object");
}
const url = (parsed as Record<string, unknown>).url;
if (typeof url !== "string" || !/^https:\/\/(www\.|mobile\.)?(x\.com|twitter\.com)\/\w+\/status\/\d+$/.test(url)) {
  throw new Error("POST.json url must be an X post address");
}

mkdirSync(outDir, { recursive: true });
copyFileSync(source, target);
