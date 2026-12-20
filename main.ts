// One Line: The Funniest Excuse for Calling in Sick (make.fun micro entry).
// The excuse: a dawn sick call where the phone's own reply betrays the caller.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const EXCUSE =
  "At 6:12 I called in sick, coughed once, and my phone replied 'Sounds good, I'll bring donuts at 9.' I'm sick, expected, and catering.";

// Gate self-checks, mirroring the sealed brief before anything is written:
// UTF-8 text of 1..160 characters, a single line, and the anchors the entry
// was built on (a clock time, a quoted reply, and the catering turn).
function assertGate(text: string): void {
  const chars = [...text].length;
  if (chars < 1 || chars > 160) {
    throw new Error(`gate: length ${chars} outside 1..160`);
  }
  if (text.trim().length === 0) {
    throw new Error("gate: entry is only white space");
  }
  if (text.includes("\n")) {
    throw new Error("gate: entry must stay on one line");
  }
  const anchors: Array<[string, RegExp]> = [
    ["clock time", /\b\d{1,2}:\d{2}\b/],
    ["quoted reply", /'[^']+'/],
    ["catering turn", /catering\.$/],
  ];
  for (const [name, pattern] of anchors) {
    if (!pattern.test(text)) {
      throw new Error(`gate: missing anchor ${name}`);
    }
  }
}

function writeEntry(): void {
  assertGate(EXCUSE);
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), EXCUSE, "utf8");
}

writeEntry();
