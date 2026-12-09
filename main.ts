import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One line (121 characters, max 200) spoken by a CAPTCHA to the human
// proving they are not a robot. The machine's own voice: polite,
// suspicious, faintly smug. The twist is that the human was TOO fast
// (0.4 seconds), so the CAPTCHA coaches them to act more human by being
// slower. No links, no wallet addresses.
const SENTENCE =
  "You clicked the traffic light in 0.4 seconds \u2014 humans hesitate, robots do not, so please try again slower, like a person.";

const outDir = "/output";
const outFile = join(outDir, "entry.txt");

// Gate self-check: the sealed scorer requires UTF-8 text of 1 to 200
// characters, not only whitespace. Refuse to write an invalid entry.
if (SENTENCE.length < 1 || SENTENCE.length > 200 || SENTENCE.trim().length === 0) {
  throw new Error(`Sentence is ${SENTENCE.length} characters; gate requires 1 to 200.`);
}

mkdirSync(outDir, { recursive: true });
writeFileSync(outFile, SENTENCE, "utf8");
console.log(`Wrote ${SENTENCE.length} characters to ${outFile}`);
