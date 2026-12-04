import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const pilot = resolve(root, 'experiments/reference-intelligence-ablation/pilot');
const baseline = readFileSync(resolve(pilot, 'PROMPT-BASELINE.md'), 'utf8');
const treatment = readFileSync(resolve(pilot, 'PROMPT-TREATMENT.md'), 'utf8');

function extractCondition(prompt) {
  const match = prompt.match(/--- BEGIN CONDITION-SPECIFIC INPUT ---([\s\S]*?)--- END CONDITION-SPECIFIC INPUT ---/);
  assert.ok(match, 'each prompt must have exactly one delimited condition block');
  assert.equal((prompt.match(/--- BEGIN CONDITION-SPECIFIC INPUT ---/g) ?? []).length, 1);
  assert.equal((prompt.match(/--- END CONDITION-SPECIFIC INPUT ---/g) ?? []).length, 1);
  return match[1].trim();
}

function normalize(prompt) {
  return prompt.replace(
    /--- BEGIN CONDITION-SPECIFIC INPUT ---[\s\S]*?--- END CONDITION-SPECIFIC INPUT ---/,
    '--- CONDITION PLACEHOLDER ---'
  );
}

test('generation pilot arms are identical outside the single condition block', () => {
  assert.equal(normalize(baseline), normalize(treatment));
});

test('baseline arm explicitly excludes the BIZ knowledge bank', () => {
  const block = extractCondition(baseline);
  assert.match(block, /do NOT open, fetch, search for, summarize or use/i);
  assert.match(block, /brief-only business-intelligence condition/i);
  assert.doesNotMatch(block, /BIZ-|business-pattern-knowledge\.md/i);
});

test('treatment arm uses only the five preselected relevant BIZ rules', () => {
  const block = extractCondition(treatment);
  for (const id of ['BIZ-01', 'BIZ-02', 'BIZ-08', 'BIZ-10', 'BIZ-11']) {
    assert.ok(block.includes(id), `treatment must include ${id}`);
  }
  assert.doesNotMatch(block, /BIZ-03|BIZ-04|BIZ-05|BIZ-06|BIZ-07|BIZ-09|BIZ-12|BIZ-13|BIZ-14/);
  assert.match(block, /business-pattern-knowledge\.md/);
});

test('both arms freeze the same brief, references, model controls and deliverable contract', () => {
  for (const prompt of [baseline, treatment]) {
    assert.match(prompt, /93eded8e8e58a8f1d332359240b9f18e19c8449b/);
    assert.match(prompt, /skipsbikecompany\.com\/book/);
    assert.match(prompt, /spokeproject\.org/);
    assert.match(prompt, /angrycatfishbicycle\.com/);
    assert.match(prompt, /1440×1000/);
    assert.match(prompt, /390×844/);
    assert.match(prompt, /Roda Pagi/);
    assert.match(prompt, /visual-contract\.json/);
    assert.match(prompt, /run-record\.md/);
    assert.match(prompt, /WITHHELD_FOR_BLIND_REVIEW/);
    assert.match(prompt, /Approved — build exactly to this contract/);
    assert.match(prompt, /same ChatGPT model, reasoning setting/);
    assert.match(prompt, /non-transmitting demo/i);
  }
});
