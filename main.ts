import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Bounty rule: 1 to 140 Unicode code points, single line, not whitespace-only.
const MAX_CODE_POINTS = 140;

// Setup: the dog's view of fetch — it does the work, yet gets called the trainee.
const SETUP = "He throws the ball, I bring it back, and somehow I'm the one who needs training.";
// Punchline: the dog drops the act and speaks like an underpaid employee.
const PUNCHLINE = "Sir, you paid $40 for a stick. I just work here.";

const ENTRY: string = `${SETUP} ${PUNCHLINE}`;

// Every Unicode line terminator: LF, VT, FF, CR, NEL, LINE SEPARATOR, PARAGRAPH SEPARATOR.
const LINE_BREAK = /[\n\v\f\r\u0085\u2028\u2029]/;

function validate(text: string): void {
  // Lone surrogates cannot be encoded as valid UTF-8.
  if (!text.isWellFormed()) {
    throw new Error("entry must be well-formed Unicode");
  }
  const length = Array.from(text).length;
  if (length < 1 || length > MAX_CODE_POINTS) {
    throw new Error(`entry must be 1-${MAX_CODE_POINTS} code points, got ${length}`);
  }
  if (LINE_BREAK.test(text)) {
    throw new Error("entry must be a single line");
  }
  if (text.trim().length === 0) {
    throw new Error("entry must not be whitespace-only");
  }
}

validate(ENTRY);

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
const outFile = join(outDir, "entry.txt");
// Entry plus one trailing newline, UTF-8.
writeFileSync(outFile, ENTRY + "\n", "utf8");
console.log(`wrote ${Array.from(ENTRY).length} code points to ${outFile}`);
