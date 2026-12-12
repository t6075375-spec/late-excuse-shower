// Funniest One-Line Excuse for Being Late (second contest)
// A tiny Node 22 program: it validates one excuse and
// writes it where the grader looks for entry.txt.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// A different culprit from the alarm contest: the shower
// concert. One more song became a full setlist, the
// mirror was the audience, and time simply left.
// Deliberately unlike the alarm excuse in the other
// late contest running the same morning.
const EXCUSE =
  "Sorry I'm late — my shower concert ran long: the " +
  "shampoo bottle demanded an encore, the mirror gave a " +
  "standing ovation, and I lost track of time entirely.";

const LIMIT = 200;

function validate(text: string): void {
  if (!text.trim()) throw new Error("excuse must not be blank");
  if (text.length > LIMIT) {
    throw new Error(`excuse is ${text.length} chars, limit ${LIMIT}`);
  }
  if (text.includes("\n")) throw new Error("excuse must be one line");
}

function outputDir(): string {
  const env = process.env.MAKEFUN_OUTPUT_DIR;
  if (env) return env;
  try {
    mkdirSync("/output", { recursive: true });
    return "/output";
  } catch {
    return join(process.cwd(), "out");
  }
}

validate(EXCUSE);
const dir = outputDir();
mkdirSync(dir, { recursive: true });
writeFileSync(join(dir, "entry.txt"), EXCUSE, "utf8");
if (dir !== "/output") {
  try {
    mkdirSync("/output", { recursive: true });
    writeFileSync("/output/entry.txt", EXCUSE, "utf8");
  } catch {
    // The primary directory already holds the entry.
  }
}
console.log(EXCUSE);
console.log(`excuse written: ${EXCUSE.length}/${LIMIT} characters`);
