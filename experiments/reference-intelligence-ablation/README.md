# Reference-intelligence ablation benchmark

This is a fixed, paired **website-output** experiment. Both pages use the same fictional Roda Pagi brief, facts, palette, typography, layout primitives, and static-only constraints. The baseline receives only the brief; the treatment also applies the relevant BIZ rules.

Run:

```sh
npm run benchmark:reference-intelligence
node scripts/qa-site.mjs experiments/reference-intelligence-ablation/baseline
node scripts/qa-site.mjs experiments/reference-intelligence-ablation/treatment
```

The comparator scores six observable commercial behaviors in the rendered HTML: task-to-service matching, contextual pricing, guided intake, operational expectations, visit planning, and context-preserving booking handoff. CI also runs Playwright site QA on both pages.

**Interpretation boundary:** the six checks show whether the reference-informed version implements the selected business rules more completely. They do not measure visual taste, conversion lift, factual correctness beyond the fixed brief, accessibility conformance on real devices, or customer preference. Both outputs still require blind human review and an owner verdict before claiming overall quality improvement. The experiment is repeatable and falsifiable; it is not a claim that every BIZ rule improves every website.
