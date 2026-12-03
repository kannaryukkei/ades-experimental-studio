# Migration Map — ADES-Muse v2.6 to ADES v3

**Source repository:** `kannaryukkei/ades-muse`  
**Source branch:** `main`  
**Source commit:** `a96676632e8617fcd525e3728c576a0f176d1a59`  
**Target repository:** `kannaryukkei/ades-experimental-studio`  
**Target branch:** `ades-v3-foundation`  
**Migration status:** Core text methodology, v2.3–v2.6 schemas, v2.6 validator/QA scripts, 28 pattern records, pattern/reference guidance, npm metadata, tests, and text fixtures have been imported. The four Roda Pagi photographs are present as original JPEG files and as UTF-8 SVG wrappers containing the unchanged JPEG bytes. Binary pattern renders and large motion-demo assets remain to be copied and verified. CI exposed legacy contract paths and a browser-sensitive exact measurement assertion; the JPEG paths have been restored and the regression assertion now checks the intended threshold rather than a single browser-specific decimal.

## Preservation promise

The successful Muse.ai v2 workflow remains the quality benchmark. This migration copies source files into a separate repository/branch; it does not modify `ades-muse`.

## Imported source assets

- `core/ADES-MUSE-v2.6.md` — source `ADES.md` copied verbatim.
- `docs/ades-playbook.md`, `docs/pattern-library.md`, `docs/body-patterns.md`, `docs/hero-patterns.md`, `docs/reference-library.md`, `docs/sellable-bar.md`, `docs/what-ten-looks-like.md`.
- `data/repo-library.json`, `data/verdicts.md`, and all 28 JSON records in `data/patterns/` (including four anti-pattern records).
- `schemas/visual-contract-v2.3.schema.json` through `visual-contract-v2.6.schema.json`.
- `scripts/`: v2.3–v2.6 contract validators, site/commercial QA, reference inspector, motion and version-specific measurement utilities, image-quality utility.
- `test/`: source test files and the valid/invalid contract and HTML fixture files required by the imported tests, including v2.3–v2.6 site fixtures and their text vendor stubs.

All copied source text is intended to remain behavior-identical at this stage. Do not refactor validators during migration.

## Rule-by-rule treatment

| v2 source principle | v3 treatment | Rationale / verification |
|---|---|---|
| One AI, one brief, one direction, one build | PRESERVED | Same disciplined unit of work; the execution agent is portable. |
| Agent instructs; operator runs terminal/node | ADAPTED | Agent executes safe, approved commands directly when tools permit and captures actual output. |
| Operator approval at brief and contract gates | PRESERVED | Human authority and creative accountability remain. |
| Stop and wait for Visual Contract approval | PRESERVED | No build before explicit approval. |
| Render references; text-only inspection is retired | PRESERVED | Render evidence remains mandatory. |
| Separate observable evidence, interpretation, implications | PRESERVED | Maintains research traceability. |
| Pick patterns from library; do not invent and call them patterns | PRESERVED | Pattern provenance and source renders remain required. |
| Read four anti-pattern records | PRESERVED | Anti-default protection remains. |
| One direction plus anti-default review | PRESERVED | Distinctiveness remains a core quality gate. |
| v2.6 Visual Contract (32 required fields) | PRESERVED | Exact v2.6 JSON schema imported from source. |
| v2.6 signature, interaction, and pin-continuity gates | PRESERVED | Exact v2.6 validator, measurement scripts, and tests imported. |
| Every external dependency declared with a working fallback | PRESERVED | CDN failure must not break the experience. |
| Proof rules and no fabricated proof | PRESERVED | Missing proof remains NOT VERIFIED, never invented. |
| Responsive/rendered QA and exact viewport set | PRESERVED | Actual rendered evidence remains required. |
| At most two correction rounds | PRESERVED | Prevents unbounded polishing and inflated claims. |
| Fresh-context critique against actual renders | PRESERVED | Evaluate the result, not the code or self-description. |
| Handover and explicit release approval | PRESERVED | Deployment/publication remains separate and permissioned. |
| Static HTML default for speculative landing page | PRESERVED AS DEFAULT | Framework only when brief requires it. |

## Known migration gaps

1. **Binary pattern renders:** `data/patterns/renders/*.png` have not been transferred. Pattern JSON records are present, but screenshots must be copied from the source repository before claiming the visual pattern library is fully portable. Source location: `kannaryukkei/ades-muse:data/patterns/renders/`.
2. **Large binary/demo assets:** the four Roda Pagi source photographs are embedded unchanged in SVG wrappers; the v2.5 motion demo's large Three.js vendor modules and binary pattern screenshots have not been transferred. Text QA fixtures and v2.5/v2.6 local vendor fixtures needed by the main measurement tests have been copied.
3. **Legacy examples:** `examples/roda-pagi` has not been imported in full because its image assets are binary. The npm quality entry point must use the self-contained test fixtures until that example is copied with its original assets.
4. **Validation status:** schemas, scripts, and tests are present but **NOT RUN** in the target branch. No 429/429 v2.6 proof claim is made until the imported suite passes in v3.
5. **Agent compatibility:** Codex/Cursor/Antigravity remain NOT VERIFIED until each environment passes the capability contract, especially rendered browser inspection and interaction QA.

## Next sequence

1. Finish the text-only migration and update the v3 command entry points.
2. Copy binary pattern renders and required example assets from the source repository using a local Git clone in a trusted agent environment; compare checksums and preserve provenance.
3. Run `npm ci`, `npm test`, and `npm run qa:v23` through `qa:v26` in the target repository; record exact outputs.
4. Add a CI workflow so every pull request runs the same checks.
5. Test the same approved project in Muse.ai v2 and v3; compare render quality, factual accuracy, function, QA coverage, operator time, and usage.
6. Only propose changes to quality gates after pilot evidence and explicit operator approval.
