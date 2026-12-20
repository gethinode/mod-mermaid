import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { readFileSync, readdirSync } from 'node:fs';
import path from 'node:path';
import { test } from 'node:test';

execFileSync('pnpm', ['build'], { stdio: 'inherit' });

test('the example site publishes Mermaid assets identical to the distribution', () => {
  const output = path.join('exampleSite', 'public');
  const main = path.join(output, 'js', 'mermaid', 'mermaid.esm.min.mjs');
  assert.deepEqual(readFileSync(main), readFileSync(path.join('dist', 'mermaid.esm.min.mjs')));

  const chunks = path.join(output, 'js', 'mermaid', 'chunks', 'mermaid.esm.min');
  const sourceChunks = path.join('dist', 'chunks', 'mermaid.esm.min');
  const files = readdirSync(chunks).filter(file => file.endsWith('.mjs'));
  assert.ok(files.length > 0);
  for (const file of files) {
    assert.deepEqual(readFileSync(path.join(chunks, file)), readFileSync(path.join(sourceChunks, file)));
  }
});
