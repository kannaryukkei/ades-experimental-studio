# ADES v3 Decision Log

## 2026-12-04 — Establish an isolated, agent-agnostic v3 foundation

- **Decision:** Use this repository as the experimental v3 home and keep the existing proven v2/Muse system untouched.
- **Implementation:** Create foundation work on branch `ades-v3-foundation`, not on `main`.
- **Reason:** Preserve the successful legacy workflow while enabling independent architecture experiments.
- **Principles:** One repository source of truth; agent adapters are thin; agent executes approved commands and QA when capable; human retains brief, Visual Contract, sensitive-operation, and release approvals.
- **Status:** Scaffold committed on feature branch; not yet validated by Codex/Cursor/Antigravity execution.
- **Revisit when:** Original v2.6 schema/scripts/pattern library are imported and the TAMU pilot provides comparative evidence.


## 2026-12-04 — Import ADES-Muse v2.6 engine snapshot

- **Decision:** Use the private `kannaryukkei/ades-muse` main branch at `a96676632e8617fcd525e3728c576a0f176d1a59` as the authoritative migration source.
- **Imported:** canonical workflow and playbook, design/reference guidance, repository library and verdict history, all 28 pattern JSON records, v2.3–v2.6 schemas, validators, QA/reference scripts, test files, and text fixtures.
- **Adapted:** v3 root instructions permit the agent to execute safe approved commands directly; the source's brief, Visual Contract, and release approval gates remain.
- **Deferred:** binary pattern render PNGs and large motion-demo media. The four Roda Pagi example photographs were preserved in SVG wrappers with unchanged embedded JPEG bytes.
- **Validation:** GitHub Actions workflow added. `npm ci` and Chromium installation completed in the first run; test suite was still running at the time of this update. No test pass is claimed yet.
- **Safety:** original `ades-muse` repository and v3 `main` branch remain untouched.


## 2026-12-04 — First CI validation findings

- **Environment:** GitHub Actions, Node 24, npm install and Chromium setup completed successfully.
- **First test run:** failed. It revealed missing shared test-fixture vendor files and missing Roda Pagi example assets; those files/assets have since been added (Roda photos are embedded unchanged in SVG wrappers).
- **Additional finding:** a v2.4 rendered fixture assertion expected a 0.14 column-balance measurement while Chromium measured 0.13; the associated summary-order check also failed. This needs a fresh run and, if it persists, comparison with the source repository baseline before any test or threshold is changed.
- **Current status:** rerun not yet confirmed. Do not describe the suite as passing or the 429-check target as verified.
