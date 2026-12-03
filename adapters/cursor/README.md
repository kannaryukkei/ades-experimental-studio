# Cursor adapter

## Discovery

Cursor supports repository AGENTS.md instructions and project rules in .cursor/rules/*.mdc. Project rules are available when more specific Cursor-only behavior is needed; this repository does not add a duplicate rule file because AGENTS.md already contains the canonical methodology and approval policy.

## This repository

- Canonical instructions: ../../AGENTS.md
- Methodology baseline: ../../core/ADES-MUSE-v2.6.md
- Capability contract: ../../docs/agent-capability-contract.md
- QA commands: npm test; npm run qa:v23; npm run qa:v24; npm run qa:v25; npm run qa:v26; npm run qa:commercial

If a future Cursor-specific rule is required, place it under the repository-root .cursor/rules/ directory, keep it limited to tool/UI behavior, and never redefine or relax the approval gates in AGENTS.md.

## Verification status

**NOT VERIFIED.** GitHub Actions does not prove Cursor's actual rule loading, local terminal permissions, browser automation, screenshots, or interaction QA. Complete the shared conformance prompt in adapters/README.md and record the Cursor product/version/date and evidence before claiming compatibility.
