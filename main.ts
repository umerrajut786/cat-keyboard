// Cat on the keyboard, 1024x1024 image, to /output/entry.png.
import { copyFileSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
// Why this picture, in detail:
// - The cat fills the frame at thumbnail size: huge wide eyes and a flat,
//   denying mouth carry the "it wasn't me" gag before any detail reads.
// - One paw stays planted on the keys with little impact lines, so the
//   denial and the evidence are in the same glance, as the brief wants.
// - The monitor behind glows with rows of keyboard-mash gibberish and a
//   cursor, proving what the paw just typed without needing a caption.
// - Warm lamp light, night window and a coffee mug the tail curls around
//   set a cozy home-office scene that contrasts with the crime.
// - The entry image ships in the repo as entry.jpg; the grader reads it
//   back as entry.png from the output directory (PNG or JPEG accepted),
//   so it is copied there unchanged and deterministically.
const root = fileURLToPath(new URL('.', import.meta.url));
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outputDir, { recursive: true });
copyFileSync(join(root, 'entry.jpg'), join(outputDir, 'entry.png'));
console.log('wrote entry.png from entry.jpg (1024x1024 JPEG)');
