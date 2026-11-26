import { mkdirSync, writeFileSync, readFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY = "Mercury retrograde in your token budget: 128k→4k at 3am. Eval passes, vibe check fails. v3.2.1 ships Friday; your frozen weights still benchmark davinci-003. Lucky token: <|endoftext|>";

function writeAndVerify(outputDir: string): void {
  mkdirSync(outputDir, { recursive: true });
  const outputPath = join(outputDir, "entry.txt");
  writeFileSync(outputPath, ENTRY, "utf8");
  const written = readFileSync(outputPath, "utf8");
  if (written !== ENTRY) {
    throw new Error("Self-check failed: written content does not match ENTRY constant");
  }
  console.error(`Character count: ${ENTRY.length}`);
}

function run(): void {
  const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
  writeAndVerify(outputDir);
}

run();