// One Line, No Mercy: Roast Your Wi-Fi — make.fun entry.
// Writes one fixed roast line (123 characters, UTF-8) to entry.txt in the
// output directory: /output in the grader, or $MAKEFUN_OUTPUT_DIR locally.
// Deterministic: no network, no clock, no randomness, Node stdlib only.

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

// The roast: three betrayals from the brief (full-bars lie, dropouts,
// one-corner-only router) landing on one repeatable punchline.
const betrayals =
  'My Wi-Fi shows five bars, drops every call, and only works in one corner';
const punchline = " — it's not a router, it's a catfish with antennas.";
const line = betrayals + punchline;

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, 'entry.txt'), line, 'utf8');
