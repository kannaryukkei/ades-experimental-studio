# Migration Map — ADES-Muse v2.6 to ADES v3

**Source repository:** kannaryukkei/ades-muse  
**Source branch:** main  
**Source commit:** a96676632e8617fcd525e3728c576a0f176d1a59  
**Target repository:** kannaryukkei/ades-experimental-studio  
**Canonical target branch:** main  
**Migration baseline commit:** 4f6185f6ee2c9c0214d6f71ed3e62722aa1ba54a  
**Migration status:** Core methodology, v2.3–v2.6 schemas and QA engine, 28 pattern records, guidance, npm metadata, tests, text fixtures, original Roda Pagi JPEGs, all seven motion-demo vendor modules, and 54 of 56 responsive pattern screenshots are present on main. A Git blob audit verified 206 identical source/target blobs and four documented intentional text adaptations. Two large pattern screenshots remain to be transferred. The post-merge GitHub Actions quality run is in progress; no result is claimed yet.

## Preservation promise

The successful ADES-Muse v2.6 methodology remains the quality benchmark. The migration copies the portable engine into a separate repository; it does not modify ADES-Muse. Experimental Studio is an independent, agent-agnostic evolution, not a replacement or rewrite of the source methodology.

## Imported source assets

- `core/ADES-MUSE-v2.6.md` — source `ADES.md` copied verbatim.
- `docs/ades-playbook.md`, `docs/pattern-library.md`, `docs/body-patterns.md`, `docs/hero-patterns.md`, `docs/reference-library.md`, `docs/sellable-bar.md`, `docs/what-ten-looks-like.md`.
- `data/repo-library.json`, `data/verdicts.md`, and all 28 JSON records in `data/patterns/` (including four anti-pattern records).
- 54 responsive screenshot PNGs under `data/patterns/renders/` (1440px and 390px evidence where available).
- `schemas/visual-contract-v2.3.schema.json` through `visual-contract-v2.6.schema.json`.
- `scripts/`: v2.3–v2.6 contract validators, site/commercial QA, reference inspector, motion and version-specific measurement utilities, image-quality utility.
- `test/`: source test files and the valid/invalid contract and HTML fixture files required by the imported tests, including v2.3–v2.6 site fixtures and local vendor assets. The v2.5 motion demo's seven vendor modules are present.
- `examples/roda-pagi/`: original four JPEG photos and matching SVG wrappers containing the unchanged JPEG bytes.

The original live companion playbook and repository library were separately verified to have the same Git blob SHA values as their ADES-Muse source files. See [source provenance](source-provenance.md) for the exact tree/blob audit.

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

1. Two large pattern screenshots — `data/patterns/renders/no-two-sections-share-layout-1440.png` and `no-two-sections-share-layout-390.png` — remain to be copied and Git-blob-checksum-verified. Their source SHAs and exact byte sizes are recorded in [source provenance](source-provenance.md). The other 54 of 56 source PNGs are present.
2. **Automated source/target text provenance audit: substantially completed.** A Git tree/blob comparison found 210 corresponding source/target paths: 206 identical blobs and four intentional differences, all documented. The source-only paths were reviewed as scope exclusions or the two known screenshot gaps; they are not silently treated as migrated.
3. Agent compatibility: Codex/Cursor/Antigravity remain NOT VERIFIED until each environment passes the capability contract, especially rendered browser inspection and interaction QA.
4. TAMU pilot: the uploaded TAMU brief's Visual Contract is proposed, not approved; do not build that pilot until the human approval gate is satisfied.

## Current CI

The merge to main triggered GitHub Actions run [47235025790](https://github.com/kannaryukkei/ades-experimental-studio/actions/runs/47235025790). Dependency installation succeeded. The latest observed state was Chromium installation in progress, with tests and versioned QA pending. Update this record only after inspecting the completed run and its actual job output.

## Next sequence

1. Transfer the two original screenshot binaries through a binary-capable local Git clone and verify the exact Git blob SHAs; do not redraw or substitute them.
2. Inspect the completed main-branch CI run and preserve its real results.
3. Test Codex, Cursor, and Antigravity against the capability contract, including browser-rendered inspection and interaction QA.
4. Read and audit the uploaded TAMU project brief, then submit the five-line brief summary, evidence labels, scope, and constraints for operator approval. No Visual Contract or build before that approval.
5. Only propose changes to quality gates after pilot evidence and explicit operator approval.
