# Source Provenance — ADES v2.6 migration

## Source snapshot

- Repository: kannaryukkei/ades-muse (private)
- Branch: main
- Commit: a96676632e8617fcd525e3728c576a0f176d1a59
- Source commit date: 2026-12-03T10:39:40Z
- Target: kannaryukkei/ades-experimental-studio
- Canonical target branch: main
- Migration baseline commit: 4f6185f6ee2c9c0214d6f71ed3e62722aa1ba54a
- Migration date: 2026-12-04

## Transfer policy and intentional adaptations

Text files were copied through the GitHub repository API without intentional content edits, except:

- `package.json`: package identity and QA command entry points were adapted for the v3 repository.
- `package-lock.json`: package identity/version metadata aligned with the v3 manifest; dependency versions/integrity entries retained.
- v3 root `AGENTS.md`, `README.md`, migration docs, and READMEs are new v3 operating documents.
- `test/measure-v24.test.mjs`: the browser-rendered column-balance regression asserts the intended failure threshold (<0.45) rather than a single browser-specific decimal. It still checks that the summary-order regression fails.

The original `ADES.md` is stored as `core/ADES-MUSE-v2.6.md`. The original `docs/ades-playbook.md`, `data/repo-library.json`, versioned schemas, validators, measurement scripts, pattern JSON records, test files, and text fixtures are preserved as source snapshots.

## Automated Git blob audit

Compared the source tree at the source commit above with the merged Experimental Studio tree at `4f6185f6ee2c9c0214d6f71ed3e62722aa1ba54a`.

- Source repository files: 245
- Target repository files: 236
- Corresponding source/target file paths checked (mapping source `ADES.md` to target `core/ADES-MUSE-v2.6.md`): 210
- Identical Git blob SHA values: 206
- Different blob SHA values: 4 — exactly the four intentional adaptations listed above (`README.md`, `package.json`, `package-lock.json`, `test/measure-v24.test.mjs`)
- Source-only paths: 35. These include original root operator files, legacy GPT prompt pack, dormant source workflows, archived history/QA artifacts, and the two known missing PNGs. They are not all migration omissions; the migration scope is the portable engine and its required evidence/fixtures.
- Direct SHA equality was also confirmed for the live companion playbook (`9e4e3231548a193d2ce9aa7bac5b3f0112d94f9d`) and repository library (`2d31a1843e1424119673a847ac08da595855034a`).

This audit verifies Git blob identity for matching paths; it is not a byte-level audit of the JPEG bytes embedded in the SVG wrappers or a claim that excluded source-only files were migrated.

## Imported source areas

- Workflow: `ADES.md` and `docs/ades-playbook.md`
- Knowledge: `docs/*.md`, `data/repo-library.json`, `data/verdicts.md`
- Pattern records: all 28 files under `data/patterns/*.json`
- Pattern render evidence: 54 of 56 source PNGs, byte-for-byte, under `data/patterns/renders/`
- Contracts: `schemas/visual-contract-v2.3.schema.json` through v2.6
- Execution/QA: source `scripts/*.mjs` within the v2.3–v2.6 migration scope
- Tests: source `test/*.test.mjs` and text fixtures required by the v2.3–v2.6 suite, with the documented v2.4 measurement assertion adaptation
- Motion demo: all 7 source vendor modules under `test/fixtures/v25-motion-demo/vendor/`, including Three.js
- Roda Pagi: four original JPEG assets plus text SVG wrappers embedding the unchanged JPEG bytes

## Remaining binary gaps

The following two large screenshots are present in the source tree but absent from the target tree:

- `data/patterns/renders/no-two-sections-share-layout-1440.png` — source Git blob `00589d63730259d8c793be133f0c030d0d8ba633`, 3,081,534 bytes
- `data/patterns/renders/no-two-sections-share-layout-390.png` — source Git blob `6aee0a192de0680ebad2b739d3700c04cd53f30a`, 2,571,130 bytes

The GitHub connector's file transport in this session accepts UTF-8 text but rejects these PNG blobs as non-UTF-8 binary. This is a transport limitation, not a missing source file. Do not fabricate or regenerate the screenshots; copy the exact source bytes through a binary-capable local Git clone and compare the Git blob SHA values above before committing. No other large source asset is currently known to be missing from the listed motion-demo fixture.

## Validation status

- Static source/target Git tree comparison: VERIFIED at the commits recorded above.
- Matching-path Git blob audit: VERIFIED, 206 identical and 4 intentional differences across 210 corresponding paths.
- Live companion playbook and repository library SHA equality: VERIFIED.
- Missing screenshot source blobs and sizes: VERIFIED; target transfer remains blocked by this session's UTF-8-only connector.
- npm ci: succeeded in GitHub Actions run 47235025790.
- npm test and v2.3–v2.6 QA: run 47235025790 is still in progress as of the latest check; no result claimed yet.
- Browser-rendered QA in Codex/Cursor/Antigravity: NOT VERIFIED.
- Agent-specific runtime conformance: NOT VERIFIED.
