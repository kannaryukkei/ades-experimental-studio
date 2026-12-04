import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import { resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');

test('private operator handover is not shipped in the public working tree', () => {
  assert.equal(existsSync(resolve(root, 'docs/source-handover.md')), false);
});
