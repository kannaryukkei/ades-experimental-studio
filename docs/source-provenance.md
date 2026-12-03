# Source Provenance — ADES v2.6 migration

## Source snapshot

- Repository: `kannaryukkei/ades-muse` (private)
- Branch: `main`
- Commit: `a96676632e8617fcd525e3728c576a0f176d1a59`
- Target: `kannaryukkei/ades-experimental-studio`
- Target branch: `ades-v3-foundation`
- Migration date: 2026-12-04

## Transfer policy

Text files were copied through the GitHub repository API without intentional content edits, except:
- `package.json`: package identity and QA command entry points were adapted for the v3 repository.
- `package-lock.json`: package identity/version metadata aligned with the v3 manifest; dependency versions/integrity entries retained.
- v3 root `AGENTS.md`, `README.md`, migration docs, and READMEs are new v3 operating documents.

The original `ADES.md` is stored as `core/ADES-MUSE-v2.6.md` verbatim. The original `docs/ades-playbook.md`, versioned schemas, validators, measurement scripts, pattern JSON records, test files, and text fixtures are preserved as source snapshots.

## Imported source areas

- Workflow: `ADES.md`, `docs/ades-playbook.md`, `PROJECT_BRIEF.md`
- Knowledge: `docs/*.md`, `data/repo-library.json`, `data/verdicts.md`
- Pattern records: all 28 files under `data/patterns/*.json`
- Contracts: `schemas/visual-contract-v2.3.schema.json` through `v2.6.schema.json`
- Execution/QA: `scripts/*.mjs`
- Tests: source `test/*.test.mjs` and text fixtures required by the v2.3–v2.6 test suite

## Assets not yet transferred

The GitHub file-writing integration used for this migration accepts UTF-8 text files, not raw binary blobs. Therefore the following remain in the original source repository and must be copied through a local Git clone before the pattern library can be called fully portable:

- `data/patterns/renders/*.png` — measured visual pattern screenshots.
- Large non-text motion-demo media (including Three.js vendor modules) and binary pattern render PNGs.
- `test/fixtures/v25-motion-demo/vendor/three.core.js` and `three.module.js` (large vendor assets), plus any other fixture media not listed as copied.

The Roda Pagi example retains both the original JPEG files (`workshop.jpg`, `tools.jpg`, `oils.jpg`, `atelier.jpg`) and UTF-8 SVG wrappers containing those unchanged JPEG bytes. The live HTML and Visual Contract point to the original JPEG paths so legacy frozen contracts and current commercial QA resolve the same assets. The source pattern records are present, but missing screenshot files must not be represented as locally available evidence.

## Local completion commands

From the v3 repository root, after cloning the source repository beside it:

```bash
git clone git@github.com:kannaryukkei/ades-muse.git ../ades-muse-source
mkdir -p data/patterns/renders
cp -a ../ades-muse-source/data/patterns/renders/. data/patterns/renders/
```

Then compare the source and target render file lists and SHA-256 hashes before committing. Do not copy over any v3 edits without reviewing the diff.

## Validation status

- Static GitHub tree verification: completed.
- Exact content hash comparison for every text file: not yet automated.
- `npm ci`: NOT RUN in this migration session.
- `npm test`: NOT RUN in this migration session.
- `npm run qa:v23`–`qa:v26`: NOT RUN in this migration session.
- Browser-rendered QA in Codex/Cursor/Antigravity: NOT VERIFIED.
