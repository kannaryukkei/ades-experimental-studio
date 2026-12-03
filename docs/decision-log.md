# ADES v3 Decision Log

## 2026-12-04 — Establish an isolated, agent-agnostic v3 foundation

- **Decision:** Use this repository as the experimental v3 home and keep the existing proven v2/Muse system untouched.
- **Implementation:** Create foundation work on branch `ades-v3-foundation`, not on `main`.
- **Reason:** Preserve the successful legacy workflow while enabling independent architecture experiments.
- **Principles:** One repository source of truth; agent adapters are thin; agent executes approved commands and QA when capable; human retains brief, Visual Contract, sensitive-operation, and release approvals.
- **Status:** Scaffold committed on feature branch; not yet validated by Codex/Cursor/Antigravity execution.
- **Revisit when:** Original v2.6 schema/scripts/pattern library are imported and the TAMU pilot provides comparative evidence.
