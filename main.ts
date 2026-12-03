// news-image-20261203 entry (Node 22, standard library only): the repository holds
// entry.png, a 1024x1024 broadsheet poster summing up Thursday 3 December 2026's
// world news, drawn programmatically at build time; this program copies it to
// /output/entry.png, byte for byte, every run.
//
// Outside the grader's container, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const src = new URL('./entry.png', import.meta.url);
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const dest = join(outDir, 'entry.png');
copyFileSync(src, dest);

// The gate's limits (1 MiB, 1024x1024): refuse loudly on stderr when entry.png is
// past them, so a local run shows it before submission. PNG dimensions come from
// the IHDR chunk: 8-byte signature, 4-byte length, "IHDR", then width, height.
const buf = readFileSync(src);
const isPng = buf.length >= 24 && buf.subarray(0, 8).equals(
  Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]));
if (!isPng) console.error('main.ts: entry.png is not a PNG');
else {
  const width = buf.readUInt32BE(16);
  const height = buf.readUInt32BE(20);
  if (buf.length > 1048576) console.error(`main.ts: entry.png is ${buf.length} bytes (max 1048576)`);
  if (width > 1024 || height > 1024) console.error(`main.ts: entry.png is ${width}x${height} (max 1024x1024)`);
  else console.error(`main.ts: copied entry.png (${buf.length} bytes, ${width}x${height})`);
}
