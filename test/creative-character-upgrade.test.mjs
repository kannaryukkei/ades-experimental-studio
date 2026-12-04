import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { resolve, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import {
  chooseScrollTrack,
  isUnmarkedContentSticky,
  whitespaceNeedsReview
} from '../scripts/qa-creative-rhythm.mjs';

const root = resolve(fileURLToPath(new URL('.', import.meta.url)), '..');
const candidate = readFileSync(join(root, 'core/ADES-MUSE-v2.7-candidate.md'), 'utf8');
const audit = readFileSync(join(root, 'experiments/creative-character-upgrade/treatment-1-audit.md'), 'utf8');
const benchmark = readFileSync(join(root, 'docs/benchmarks/pangkas-senja-v41.md'), 'utf8');

test('v2.7 makes pins, scrubs, marquees and tickers optional', () => {
  assert.match(candidate, /zero pins, zero scrubs, zero marquees, zero tickers/);
  assert.match(candidate, /no mandatory scrub or pin/);
  assert.match(candidate, /marquee\/ticker is optional/);
});

test('v2.7 requires character-led imagery, coherent color and section rhythm', () => {
  assert.match(candidate, /Hero-first art direction/);
  assert.match(candidate, /prioritize \*\*real, business-relevant photography\*\*/);
  assert.match(candidate, /Color composition, not color selection/);
  assert.match(candidate, /Section rhythm and harmonization/);
  assert.match(candidate, /Whitespace must be earned/);
});

test('Pangkas v41 benchmark principles are preserved without copying its identity', () => {
  assert.match(benchmark, /A hero with a specific point of view/);
  assert.match(benchmark, /broad section-reveal system was removed/);
  assert.match(benchmark, /Do not fake a marquee/);
  assert.match(benchmark, /allow zero scrub\/pin patterns/);
});

test('Treatment geometry audit preserves useful visit pin but rejects static component pin', () => {
  assert.match(audit, /3,000px/);
  assert.match(audit, /1,700px/);
  assert.match(audit, /has no data-pin marker/);
  assert.match(audit, /neither output contains any img element/);
});

test('scroll-track selection measures the nearest plausible long ancestor', () => {
  assert.deepEqual(chooseScrollTrack(760, [900, 3000, 4000], 1000), {
    trackHeight: 3000, scrollRangePx: 2240, viewportHeights: 2.24
  });
  assert.equal(chooseScrollTrack(760, [700, 900], 1000), null);
  assert.equal(chooseScrollTrack(0, [900], 1000), null);
});

test('computed sticky stages without marker are discoverable unless deliberately exempt', () => {
  assert.equal(isUnmarkedContentSticky('sticky', false, false), true);
  assert.equal(isUnmarkedContentSticky('sticky', true, false), false);
  assert.equal(isUnmarkedContentSticky('sticky', false, true), false);
  assert.equal(isUnmarkedContentSticky('fixed', false, false), false);
});

test('large section gaps are surfaced for human review, not automatically failed', () => {
  assert.equal(whitespaceNeedsReview(2200, 800, 1000), true);
  assert.equal(whitespaceNeedsReview(1200, 800, 1000), false);
  assert.equal(whitespaceNeedsReview(2200, 400, 1000), false);
});
