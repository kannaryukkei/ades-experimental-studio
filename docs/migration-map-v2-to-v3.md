# Migration Map — ADES-Muse v2.6 to ADES v3

**Source:** User-provided ADES-Muse GPT pack (uploaded 4 December 2026).  
**Target:** ADES v3 experimental framework.  
**Migration status:** Initial operating-model scaffold only; full schema, pattern library, validators, and scripts have not yet been imported or tested.

## Preservation promise

The successful Muse.ai v2 workflow is the quality benchmark. This repository is independent. No v2 source repository or files are modified by this migration.

## Rule-by-rule treatment

| v2 source principle | v3 treatment | Rationale / verification |
|---|---|---|
| One AI, one brief, one direction, one build | PRESERVED | Same disciplined unit of work; the execution agent is portable. |
| Agent instructs; operator runs terminal/node | ADAPTED | Agent runs commands directly when tools permit; report tool limitations rather than creating an avoidable relay. |
| Operator approval at brief and contract gates | PRESERVED | Human authority and creative accountability remain. |
| Stop and wait for Visual Contract approval | PRESERVED | No build before explicit approval. |
| Render references; text-only inspection is retired | PRESERVED | Render evidence remains mandatory. |
| Separate observable evidence, interpretation, implications | PRESERVED | Maintains research traceability. |
| Pick patterns from library; do not invent and call them patterns | PRESERVED | Provenance and measured source renders remain required. |
| Read four anti-pattern records | PRESERVED | Anti-default protection remains. |
| One direction plus anti-default review | PRESERVED | Distinctiveness remains a core quality gate. |
| v2.6 Visual Contract (32 required fields; versioned validation) | DEFERRED — exact schema migration required | The uploaded GPT pack describes extensive fields but does not provide the machine-readable schema or validator source. Do not recreate the schema from memory. Import original source files and verify validator tests. |
| v2.6 motion signature, interaction, pin continuity gates | PRESERVED IN PRINCIPLE; IMPLEMENTATION DEFERRED | Keep real-motion evidence and continuity requirements. Port exact check implementation and fixtures before claiming support. |
| Every external dependency declared with a working fallback | PRESERVED | CDN failure must not break the experience. |
| Proof rules: named people, real gallery, FAQ, process; otherwise NOT VERIFIED | PRESERVED WITH HONEST GAP REPORTING | Do not fabricate proof. Validate whether the brief contains enough eligible assets/facts. |
| Responsive/rendered QA and exact viewport set | PRESERVED | Automated runs must produce evidence; unsupported checks remain NOT VERIFIED. |
| At most two correction rounds | PRESERVED | Prevents unbounded polishing and inflated claims. |
| Fresh-context critique against actual renders | PRESERVED | Evaluate the result, not the code or self-description. |
| Handover and explicit release approval | PRESERVED | Deployment/publication remains separate and permissioned. |
| Static HTML default for speculative landing page | PRESERVED AS DEFAULT | Framework only when brief requires it. |
| No agent roster, jury, conformance theatre | PRESERVED FOR PROJECT EXECUTION | Agent adapters describe compatibility, not a mandatory multi-agent panel. |

## Critical migration gaps

1. The source pack references `docs/pattern-library.md`, `data/patterns/`, validation schemas, scripts, fixtures, and tests that are not included in the uploaded GPT pack.
2. The uploaded pack states v2.6 has 32 required fields and a 429-check valid-contract target, but also explicitly notes the 429 total is calculated and pending a proof run. Preserve this qualification; do not claim independently verified 429/429.
3. No pattern should be represented as available until its actual record and render evidence have been imported.
4. Codex/Cursor/Antigravity compatibility must be tested by actual capabilities; do not claim full parity on terminal access alone.
5. The v3 project lifecycle and v2.6 contract are not yet wired to executable validation. This scaffold is not a completed ADES engine.

## Next migration sequence

1. Import original v2.6 machine-readable contract schema, validator, QA scripts, fixtures, pattern library and anti-pattern records, without rewriting them.
2. Record checksums/source commit and provenance for every imported asset.
3. Run the legacy test suite unchanged in an isolated environment; record exact output.
4. Create v3 wrappers/adapters around existing scripts before refactoring internals.
5. Test the same controlled website task in Muse.ai v2 and v3 using the same brief/assets; compare render quality, facts, functional behavior, QA evidence, elapsed operator time, and model/tool usage.
6. Only propose changes to a quality gate after evidence from the pilot and explicit operator approval.
