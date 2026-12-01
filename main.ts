import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const MIN_LEN = 1;
const MAX_LEN = 180;
const OUTPUT_FILENAME = "entry.txt";
const FILE_MODE = 0o644;

const ALIBI_LINE = "I missed morning standup because my four-year-old hid under our glass coffee table at 8:55, so I searched the garage twice and loudly gave up.";

function resolveOutputDir(): string {
  const configured = process.env.MAKEFUN_OUTPUT_DIR?.trim();
  return configured && configured.length > 0 ? configured : "/output";
}

function assertValidAlibi(content: string): void {
  const trimmed = content.trim();
  if (trimmed.length === 0) {
    throw new Error("Alibi entry cannot be empty or blank.");
  }
  if (trimmed !== content || /[\r\n]/.test(content)) {
    throw new Error("Alibi entry must be a single trimmed line without newlines.");
  }
  const length = Array.from(content).length;
  if (length < MIN_LEN || length > MAX_LEN) {
    throw new Error(
      `Alibi length (${length}) must be between ${MIN_LEN} and ${MAX_LEN} characters.`,
    );
  }
}

function emitEntry(content: string): string {
  assertValidAlibi(content);
  const outputDir = resolveOutputDir();
  mkdirSync(outputDir, { recursive: true });
  const destination = join(outputDir, OUTPUT_FILENAME);
  writeFileSync(destination, content, { encoding: "utf8", mode: FILE_MODE });
  chmodSync(destination, FILE_MODE);
  return destination;
}

emitEntry(ALIBI_LINE);
