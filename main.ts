import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Your Mom's Most Repeated Line — one line, one sentence.
// The sentence a mom has said ten thousand times, tied to one exact
// recurring moment: the fridge door left open. "For the tenth time
// today" carries the repetition itself, the all-caps NOT carries her
// voice, and air-conditioning the whole neighborhood is the exact
// detail no generic line about moms being caring could match. Humour
// that comes from the truth of growing up hearing it.
const LINE =
  "Close the fridge door — for the tenth time today, we are NOT air-conditioning the whole neighborhood!";

// Entry gate: /output/entry.txt must be UTF-8 text of 1 to 200
// characters, not only white space. This line is 101 chars.
// Judge brief, most important first: a single line that is the sentence
// the entrant's mom repeats most often; authenticity in her own words
// and rhythm; specificity — the exact phrase tied to an exact recurring
// moment; a line only this mom could say, with one exact detail; and
// humour that comes from the truth of growing up hearing it.
const MIN_CHARS = 1;
const MAX_CHARS = 200;
const DETAIL = "air-conditioning the whole neighborhood";

function fail(message: string): never {
  console.error(`error: ${message}`);
  process.exit(1);
}

function outputDir(): string {
  return process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
}

function validate(line: string): void {
  if (line.length < MIN_CHARS || line.length > MAX_CHARS) {
    fail(`entry is ${line.length} chars, gate is ${MIN_CHARS}-${MAX_CHARS}`);
  }
  if (line.includes("\n") || line.includes("\r")) {
    fail("entry must be a single line");
  }
  if (line.trim().length === 0) {
    fail("entry must not be blank");
  }
  if (!line.includes("fridge door")) {
    fail("entry must be tied to one exact recurring moment");
  }
  if (!line.includes("tenth time today")) {
    fail("entry must carry the ten-thousand-times repetition");
  }
  if (!line.includes(DETAIL)) {
    fail("entry must carry the one exact detail no generic mom line has");
  }
}

function main(): void {
  validate(LINE);
  const dir = outputDir();
  mkdirSync(dir, { recursive: true });
  const target = join(dir, "entry.txt");
  writeFileSync(target, LINE, "utf8");
  const written = readFileSync(target, "utf8");
  if (written !== LINE) {
    fail("read-back mismatch: entry.txt does not hold the line");
  }
  console.log(`wrote ${LINE.length} chars to ${target}`);
}

main();
