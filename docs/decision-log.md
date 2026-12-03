# ADES v3 Decision Log

## 2026-12-04 — Establish an isolated, agent-agnostic v3 foundation

- **Decision:** Use this repository as the experimental v3 home and keep the existing proven v2/Muse system untouched.
- **Implementation:** Create foundation work on branch ades-v3-foundation, not on main.
- **Reason:** Preserve the successful legacy workflow while enabling independent architecture experiments.
- **Principles:** One repository source of truth; agent adapters are thin; agent executes approved commands and QA when capable; human retains brief, Visual Contract, sensitive-operation, and release approvals.
- **Status:** Scaffold committed on feature branch; Codex/Cursor/Antigravity runtime compatibility remains NOT VERIFIED.

## 2026-12-04 — Import ADES-Muse v2.6 engine snapshot

- **Decision:** Use private kannaryukkei/ades-muse main at a96676632e8617fcd525e3728c576a0f176d1a59 as the authoritative migration source.
- **Imported:** canonical workflow and playbook, design/reference guidance, repository library and verdict history, all 28 pattern JSON records, v2.3–v2.6 schemas, validators, QA/reference scripts, test files, and text fixtures.
- **Adapted:** v3 root instructions permit the agent to execute safe approved commands directly; source brief, Visual Contract, and release approval gates remain.
- **Binary progress:** four original Roda Pagi JPEGs and seven v2.5 motion-demo vendor modules imported; 54 of 56 pattern render PNGs imported unchanged. Two large no-two-sections-share-layout PNGs remain outstanding because the current transfer interface fails on their multi-megabyte payloads.
- **Validation:** GitHub Actions run 47228858366 passed at commit 845c8754d8ca9c02097c1672fa62a939d4e6c2fc: npm ci, 199/199 tests, v2.3 322/322, v2.4 361/361, v2.5 400/400, v2.6 429/429, and rendered v2.6 commercial QA 28/28. This passing run predates the later binary-only import; a rerun is in progress.
- **Test adaptation:** test/measure-v24.test.mjs now asserts that the measured column balance remains below the contract threshold of 0.45 instead of hard-coding a browser-specific 0.14 measurement. The test still requires the summary-order regression to fail.
- **Safety:** original ades-muse repository and v3 main branch remain untouched; no PR or merge created.
