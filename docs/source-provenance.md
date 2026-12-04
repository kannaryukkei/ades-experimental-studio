# Source Provenance — ADES v2.6 migration

## Source snapshot

- Repository: kannaryukkei/ades-muse (private)
- Branch: main
- Commit: a96676632e8617fcd525e3728c576a0f176d1a59
- Source commit date: 2026-12-03T10:39:40Z
- Target: kannaryukkei/ades-experimental-studio
- Canonical target branch: main
- Migration baseline commit: 4f6185f6ee2c9c0214d6f71ed3e62722aa1ba54a
- Screenshot completion commit: be34cf0230d572d914f9aa71db779bb6bd5033fc
- Migration date: 2026-12-04

## Transfer policy and intentional adaptations

Text files were copied through the GitHub repository API without intentional content edits, except:

- `package.json`: package identity and QA command entry points were adapted for the v3 repository.
- `package-lock.json`: package identity/version metadata aligned with the v3 manifest; dependency versions/integrity entries retained.
- v3 root `AGENTS.md`, `README.md`, migration docs, and READMEs are new v3 operating documents.
- `test/measure-v24.test.mjs`: the browser-rendered column-balance regression asserts the intended failure threshold (<0.45) rather than a single browser-specific decimal. It still checks that the summary-order regression fails.

The original `ADES.md` is stored as `core/ADES-MUSE-v2.6.md`. The original `docs/ades-playbook.md`, `data/repo-library.json`, versioned schemas, validators, measurement scripts, pattern JSON records, test files, and text fixtures are preserved as source snapshots.

## Automated Git blob audit

Compared the source tree at the source commit above with the post-screenshot-restoration Experimental Studio tree at `be34cf0230d572d914f9aa71db779bb6bd5033fc`.

- Source repository files: 245
- Target repository files: 238
- Corresponding source/target file paths checked (mapping source `ADES.md` to target `core/ADES-MUSE-v2.6.md`): 212
- Identical Git blob SHA values: 208
- Different blob SHA values: 4 — exactly the four intentional adaptations listed above (`README.md`, `package.json`, `package-lock.json`, `test/measure-v24.test.mjs`)
- Source-only paths: 33. These include original root operator files, legacy GPT prompt pack, dormant source workflows, and archived history/QA artifacts. They are not migration omissions; the migration scope is the portable engine and its required evidence/fixtures.
- Direct SHA equality was also confirmed for the live companion playbook (`9e4e3231548a193d2ce9aa7bac5b3f0112d94f9d`) and repository library (`2d31a1843e1424119673a847ac08da595855034a`).

This audit verifies Git blob identity for matching paths. The target-only SVG transport wrappers were later removed; original JPEG files remain byte-for-byte. The active-tree purge is recorded below.

## Imported source areas

- Workflow: `ADES.md` and `docs/ades-playbook.md`
- Knowledge: `docs/*.md`, `data/repo-library.json`, `data/verdicts.md`
- Pattern records: all 28 files under `data/patterns/*.json`
- Pattern render evidence: all 56 source render slots restored; two byte-identical render pairs were consolidated into 54 unique PNG payloads under `data/patterns/renders/`
- Contracts: `schemas/visual-contract-v2.3.schema.json` through v2.6
- Execution/QA: source `scripts/*.mjs` within the v2.3–v2.6 migration scope
- Tests: source `test/*.test.mjs` and text fixtures required by the v2.3–v2.6 suite, with the documented v2.4 measurement assertion adaptation
- Vendor-only v2.5 motion demo: seven modules were initially migrated, then removed from the active tree after confirming the target had no demo entrypoint and no test/script consumers
- Roda Pagi: four original JPEG assets preserved unchanged; four target-only text SVG wrappers were removed as redundant transport artifacts

## Screenshot completion

Both formerly missing screenshots are now present byte-for-byte in `main` and match their source Git blob SHAs exactly:

- `no-two-sections-share-layout-1440.png` — `00589d63730259d8c793be133f0c030d0d8ba633` (3,081,534 bytes)
- `no-two-sections-share-layout-390.png` — `6aee0a192de0680ebad2b739d3700c04cd53f30a` (2,571,130 bytes)

No known binary transfer gap remains. All 56 render slots are covered; two identical pairs share canonical PNG paths.

## Validation status

- Static source/target Git tree comparison: VERIFIED at the screenshot-completion commit recorded above.
- Matching-path Git blob audit: VERIFIED, 208 identical and 4 intentional differences across 212 corresponding paths.
- Live companion playbook and repository library SHA equality: VERIFIED at the migration baseline.
- The two restored screenshot blob SHAs: VERIFIED locally by the operator and present in `main`.
- Latest full ADES quality run before the binary-only screenshot commit: run 47236223470 succeeded on commit `4dae43b9`. No ADES Actions run was observed for screenshot commit `be34cf0` at the last inspection.
- Cross-agent runtime conformance in Codex/Cursor/Antigravity: NOT VERIFIED.
- Browser-rendered QA in Codex/Cursor/Antigravity: NOT VERIFIED.
- Agent-specific runtime conformance: NOT VERIFIED.


## Active-tree purge record — 2026-12-04

The following cleanup is scoped to the active Experimental Studio tree; no history rewrite or force-push was performed:

- Removed the seven files in `test/fixtures/v25-motion-demo/vendor/`. The target migration did not contain the source demo's `README.md` or `index.html`, and a scan of all target test modules and QA scripts found no consumers of the vendor-only folder. The v2.3–v2.6 test fixture sites and their required local vendor paths remain intact.
- Removed four target-only `examples/roda-pagi/assets/*.svg` wrappers. They were created as text-only transport intermediates, were not referenced by the example HTML or Visual Contract, and embedded JPEG bytes already present in the original JPEG files.
- Consolidated the identical `licensed-photo-hero` desktop/mobile render pair onto the matching `hero-evidence-strip` PNG paths. The Git blob SHAs were identical at both viewports; all 56 pattern render slots remain represented by 54 unique PNG payloads.

These deletions reduce the current checked-out tree. Because the blobs remain in prior Git history, this cleanup does **not** claim to shrink the repository's historical Git object database. History rewriting is intentionally not part of this purge.
