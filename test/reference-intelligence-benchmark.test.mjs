import test from 'node:test';
import assert from 'node:assert/strict';
import { compare, evaluate } from '../scripts/benchmark-reference-intelligence.mjs';

test('reference-intelligence paired benchmark exposes the expected measurable delta', () => {
  const result = compare();
  assert.equal(result.baseline.outOf, 6);
  assert.equal(result.treatment.outOf, 6);
  assert.equal(result.baseline.score, 0, 'brief-only baseline should not accidentally inherit treatment rules');
  assert.equal(result.treatment.score, 6, 'reference-informed treatment should satisfy all six selected business rules');
  assert.equal(result.delta, 6);
});

test('benchmark checks are independently measurable, not inferred from a declared score', () => {
  const treatment = evaluate('<fieldset id="service-intake"><select name="problem"></select><select name="service"></select><input name="bike"></fieldset><output id="booking-summary" aria-live="polite">Tidak ada data yang dikirim</output><script>function updateSummary() {}</script>');
  assert.equal(treatment.guidedIntake, true);
  assert.equal(treatment.contextPreservingHandoff, true);
  assert.equal(treatment.contextualPricing, false);
  assert.equal(treatment.operationalExpectations, false);
  assert.equal(treatment.visitPlanning, false);
  assert.equal(treatment.taskToServiceMatching, false);
});
