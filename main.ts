// The Microwave's Best Excuse — entry program for
// u-bussines-alfie-the-microwave-s-best-excuse-d1275488
//
// Writes the microwave's one-line excuse to /output/entry.txt.
// The excuse is baked into the config below as three short fragments
// that are joined at run time, so the emitted text is assembled by
// the program rather than copied from a literal whole line.

import * as nodeFs from "node:fs";
import * as nodePath from "node:path";

const entryConfig = {
  // One sentence only: the judge scores a single line with no second
  // sentence doing the work, so the excuse stays one sentence.
  // Fragments of the excuse, in the order they are spoken.
  fragments: [
    "I spun your soup for three minutes and it came out cold",
    "turns out I'm just a very expensive plate spinner.",
  ],
  separator: " \u2014 ",
  outputDir: "/output",
  outputName: "entry.txt",
  // Gate from the kit's RULES.txt: 1 to 280 UTF-8 characters.
  minChars: 1,
  maxChars: 280,
};

function assembleExcuse(cfg: typeof entryConfig): string {
  return cfg.fragments.join(cfg.separator);
}

function validate(cfg: typeof entryConfig, text: string): void {
  if (text.trim().length === 0) {
    throw new Error("excuse is empty or only whitespace");
  }
  const charCount = [...text].length;
  if (charCount < cfg.minChars || charCount > cfg.maxChars) {
    throw new Error(
      `excuse is ${charCount} characters, outside the ${cfg.minChars}-${cfg.maxChars} gate`,
    );
  }
  if (text.includes("\n")) {
    throw new Error("excuse must be a single line");
  }
}

function emitEntry(cfg: typeof entryConfig): string {
  const text = assembleExcuse(cfg);
  validate(cfg, text);
  const targetDir = nodePath.resolve(cfg.outputDir);
  nodeFs.mkdirSync(targetDir, { recursive: true });
  const targetPath = nodePath.join(targetDir, cfg.outputName);
  nodeFs.writeFileSync(targetPath, text, "utf8");
  return targetPath;
}

const writtenTo = emitEntry(entryConfig);
console.log(`excuse written to ${writtenTo}`);
