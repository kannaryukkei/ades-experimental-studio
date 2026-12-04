#!/usr/bin/env node
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { resolve, dirname } from 'node:path';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const read = (arm) => readFileSync(resolve(root, 'experiments/reference-intelligence-ablation', arm, 'index.html'), 'utf8');

export function evaluate(html) {
  const cards = [...html.matchAll(/<article\b[^>]*data-service-card[^>]*>([\s\S]*?)<\/article>/gi)].map(m => m[1]);
  const contextualCards = cards.filter(card =>
    /Rp[0-9.]+/i.test(card) &&
    /Cocok untuk:/i.test(card) &&
    /(Termasuk:|Belum termasuk:)/i.test(card)
  ).length;
  return {
    taskToServiceMatching: cards.length >= 6 && cards.every(card => /Cocok untuk:/i.test(card)),
    contextualPricing: cards.length >= 6 && contextualCards === cards.length,
    guidedIntake: /<(?:form|fieldset)[^>]*id=["']service-intake["']/i.test(html) &&
      /name=["']problem["']/i.test(html) && /name=["']service["']/i.test(html) &&
      /name=["']bike["']/i.test(html),
    operationalExpectations: /sebelum 10[.:]00/i.test(html) &&
      /hari kerja berikutnya/i.test(html) && /drop-off only/i.test(html),
    visitPlanning: /Jl\. Cihampelas No\. 88/i.test(html) &&
      /Senin[–-]Sabtu,? 08[.:]00[–-]17[.:]00/i.test(html) &&
      /Minggu tutup/i.test(html) && /enam kursi tunggu/i.test(html) &&
      /kopi Rp15[.]000/i.test(html),
    contextPreservingHandoff: /id=["']booking-summary["']/i.test(html) &&
      /aria-live=["']polite["']/i.test(html) &&
      /updateSummary\(\)/i.test(html) &&
      /Tidak ada data yang dikirim/i.test(html)
  };
}

export function compare() {
  const baseline = evaluate(read('baseline'));
  const treatment = evaluate(read('treatment'));
  const score = values => Object.values(values).filter(Boolean).length;
  return {
    benchmark: 'reference-intelligence-ablation-v1',
    dimensions: Object.keys(treatment),
    baseline: { score: score(baseline), outOf: 6, checks: baseline },
    treatment: { score: score(treatment), outOf: 6, checks: treatment },
    delta: score(treatment) - score(baseline),
    interpretation: 'Structural business-task coverage only; not a taste, conversion, or owner-verdict score.'
  };
}

const invoked = process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url);
if (invoked) {
  const result = compare();
  process.stdout.write(JSON.stringify(result, null, 2) + '\n');
  if (result.treatment.score !== 6 || result.delta < 1) process.exitCode = 1;
}
