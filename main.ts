// Tiny Robot Coffee Buddy Art Jam — make.fun hand-in program.
//
// Runs under Node 22 with no build step and no dependencies beyond the
// standard library (this file is erasable TypeScript). It copies the
// entry image into the output directory.
//
// Output directory: $MAKEFUN_OUTPUT_DIR when set, otherwise /output.
// Running it twice over the same entry produces byte-identical output.
//
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = fileURLToPath(new URL('.', import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(out, { recursive: true });
copyFileSync(join(here, 'entry.png'), join(out, 'entry.png'));
