import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, resolve } from "node:path";

const MIN_CHARS = 1;
const MAX_CHARS = 180;

const ENTRY_TEXT =
  "I missed morning standup because my four-year-old hid under our glass coffee table at 8:55, so I searched the garage twice and loudly gave up.";

function validateEntry(text) {
  const charCount = [...text].length;
  if (text.trim().length === 0) {
    throw new Error("Entry text must not be empty or whitespace-only.");
  }
  if (charCount < MIN_CHARS || charCount > MAX_CHARS) {
    throw new Error(
      `Entry length ${charCount} outside allowed range ${MIN_CHARS}..${MAX_CHARS}.`,
    );
  }
}

function buildOutputTargets(cwd) {
  const candidates = [
    "/output/entry.txt",
    resolve(cwd, "output", "entry.txt"),
    resolve(cwd, "entry.txt"),
  ];
  return [...new Set(candidates)];
}

function writeEntryFiles(text, cwd) {
  validateEntry(text);
  const targets = buildOutputTargets(cwd);
  for (const target of targets) {
    mkdirSync(dirname(target), { recursive: true });
    writeFileSync(target, text, { encoding: "utf8" });
  }
  return targets;
}

writeEntryFiles(ENTRY_TEXT, process.cwd());

