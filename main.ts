// Too Polite a Reminder — excuse for missing the meeting.
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

// Nineteen words, sayable to a boss: the reminder was so polite it
// read as optional, and confidence arrived after the meeting ended.
const entry =
  'Sorry, boss: my calendar reminded me so politely I assumed it ' +
  'was optional; it ended before my confidence arrived.';

// Gate cap: 150 characters; brief also limits to 20 words.
const cap = 150;
if ([...entry].length > cap) {
  throw new Error(`entry is ${[...entry].length} characters, cap is ${cap}`);
}

// Local runs can redirect output; the grader uses /output.
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, 'entry.txt'), entry, 'utf8');
