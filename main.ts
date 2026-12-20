// Too Polite a Reminder — entry for u-kiencx-the-funniest-excuse-for-missing-a-meeting-eab4cd65
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

// Revised: trimmed to 19 words, inside the 20-word brief.
// One line, written once. The length guard keeps the entry inside the
// gate cap; the output directory honours MAKEFUN_OUTPUT_DIR for local runs.
const entry = 'Sorry, boss: my calendar reminded me so politely I assumed it was optional; it ended before my confidence arrived.';
// Gate cap is 150 characters; the brief also limits to 20 words.
const cap = 150;
if ([...entry].length > cap) throw new Error(`entry over ${cap} characters`);
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, 'entry.txt'), entry, 'utf8');
