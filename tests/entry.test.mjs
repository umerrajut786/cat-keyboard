import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { mkdtempSync, readFileSync, statSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import test from 'node:test';
import { fileURLToPath } from 'node:url';
const root = fileURLToPath(new URL('..', import.meta.url));
test('writes a 1024x1024 JPEG within 1 MiB, deterministically', () => {
  const outs = [0, 1].map(() => {
    const outputDir = mkdtempSync(join(tmpdir(), 'entry-'));
    const run = spawnSync(process.execPath, [join(root, 'main.ts')], { env: { ...process.env, MAKEFUN_OUTPUT_DIR: outputDir }, encoding: 'utf8' });
    assert.equal(run.status, 0, run.stderr);
    return readFileSync(join(outputDir, 'entry.png'));
  });
  assert.ok(outs[0].equals(outs[1]));
  assert.ok(outs[0].length <= 1048576, `${outs[0].length} bytes`);
  assert.equal(outs[0][0], 0xff); assert.equal(outs[0][1], 0xd8); // JPEG SOI
  // parse SOF0/SOF2 for dimensions
  let i = 2, dims = null;
  while (i < outs[0].length - 9) {
    if (outs[0][i] !== 0xff) { i++; continue; }
    const marker = outs[0][i + 1];
    if (marker === 0xc0 || marker === 0xc2) { dims = [outs[0].readUInt16BE(i + 5), outs[0].readUInt16BE(i + 7)]; break; }
    i += 2 + outs[0].readUInt16BE(i + 2);
  }
  assert.deepEqual(dims, [1024, 1024]);
});
