import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { readFileSync, readdirSync, statSync } from 'node:fs';
import path from 'node:path';
import { test } from 'node:test';

execFileSync('pnpm', ['build'], { stdio: 'inherit', shell: process.platform === 'win32' });

function listFiles(directory) {
  return readdirSync(directory, { recursive: true })
    .filter(file => statSync(path.join(directory, file)).isFile())
    .sort();
}

test('the example site publishes Mermaid assets identical to the distribution', () => {
  const output = path.join('exampleSite', 'public');
  const main = path.join(output, 'js', 'mermaid', 'mermaid.esm.min.mjs');
  assert.deepEqual(readFileSync(main), readFileSync(path.join('dist', 'mermaid.esm.min.mjs')));

  const chunks = path.join(output, 'js', 'mermaid', 'chunks', 'mermaid.esm.min');
  const sourceChunks = path.join('dist', 'chunks', 'mermaid.esm.min');
  const sourceFiles = listFiles(sourceChunks);
  const publishedFiles = listFiles(chunks);
  assert.ok(sourceFiles.some(file => file.endsWith('.mjs')));
  assert.deepEqual(publishedFiles, sourceFiles);
  for (const file of sourceFiles) {
    assert.deepEqual(readFileSync(path.join(chunks, file)), readFileSync(path.join(sourceChunks, file)));
  }
});
