# Source Provenance — ADES v2.6 migration

## Source snapshot

- Repository: kannaryukkei/ades-muse (private)
- Branch: main
- Commit: a96676632e8617fcd525e3728c576a0f176d1a59
- Target: kannaryukkei/ades-experimental-studio
- Target branch: ades-v3-foundation
- Migration date: 2026-12-04

## Transfer policy

Text files were copied through the GitHub repository API without intentional content edits, except:
- package.json: package identity and QA command entry points were adapted for the v3 repository.
- package-lock.json: package identity/version metadata aligned with the v3 manifest; dependency versions/integrity entries retained.
- v3 root AGENTS.md, README.md, migration docs, and READMEs are new v3 operating documents.
- test/measure-v24.test.mjs: the browser-rendered column-balance regression now asserts the intended failure threshold (<0.45) rather than a single browser-specific decimal. It still checks that the summary-order regression fails.

The original ADES.md is stored as core/ADES-MUSE-v2.6.md verbatim. The original docs/ades-playbook.md, versioned schemas, validators, measurement scripts, pattern JSON records, test files, and text fixtures are preserved as source snapshots.

## Imported source areas

- Workflow: ADES.md, docs/ades-playbook.md, PROJECT_BRIEF.md
- Knowledge: docs/*.md, data/repo-library.json, data/verdicts.md
- Pattern records: all 28 files under data/patterns/*.json
- Pattern render evidence: 54 of 56 source PNGs, byte-for-byte, under data/patterns/renders/
- Contracts: schemas/visual-contract-v2.3.schema.json through v2.6.schema.json
- Execution/QA: scripts/*.mjs
- Tests: source test/*.test.mjs and text fixtures required by the v2.3–v2.6 test suite
- Motion demo: all 7 source vendor modules under test/fixtures/v25-motion-demo/vendor/, including three.core.js and three.module.js
- Roda Pagi: four original JPEG assets plus text SVG wrappers embedding the unchanged JPEG bytes

## Remaining binary gaps

The following two large screenshots were not transferred because the current repository file transport failed on their multi-megabyte binary payloads:

- data/patterns/renders/no-two-sections-share-layout-1440.png
- data/patterns/renders/no-two-sections-share-layout-390.png

The source screenshot set contains 56 files / 18,211,433 bytes; 54 files have been imported unchanged. All 7 v2.5 motion-demo vendor modules have been imported unchanged. No other large source asset is currently known to be missing from the listed motion-demo fixture.

## Local completion commands

From the v3 repository root, after cloning the source repository beside it:

```bash
git clone git@github.com:kannaryukkei/ades-muse.git ../ades-muse-source
cp ../ades-muse-source/data/patterns/renders/no-two-sections-share-layout-1440.png data/patterns/renders/
cp ../ades-muse-source/data/patterns/renders/no-two-sections-share-layout-390.png data/patterns/renders/
sha256sum data/patterns/renders/no-two-sections-share-layout-*.png
sha256sum ../ades-muse-source/data/patterns/renders/no-two-sections-share-layout-*.png
```

Compare the matching SHA-256 values before committing. Do not copy over any v3 edits without reviewing the diff.

## Validation status

- Static GitHub tree verification: completed.
- Exact content hash comparison for every text file: not yet automated.
- npm ci: passed in GitHub Actions.
- npm test: latest result pending; previous run exposed missing legacy JPEG paths and a browser-sensitive exact measurement assertion, both addressed in the current branch.
- npm run qa:v23–qa:v26: pending successful completion of the test stage.
- Browser-rendered QA in Codex/Cursor/Antigravity: NOT VERIFIED.
