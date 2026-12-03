# Antigravity adapter

## Discovery

Antigravity discovers AGENTS.md or GEMINI.md at the workspace/repository root and can also load workspace rules from .agents/rules/*.md. This repository uses AGENTS.md as the single canonical instruction source; no duplicate GEMINI.md or modular rule is needed at this stage.

## This repository

- Canonical instructions: ../../AGENTS.md
- Methodology baseline: ../../core/ADES-MUSE-v2.6.md
- Capability contract: ../../docs/agent-capability-contract.md
- QA commands: npm test; npm run qa:v23; npm run qa:v24; npm run qa:v25; npm run qa:v26; npm run qa:commercial

If a future Antigravity-only rule is required, use .agents/rules/<name>.md with valid YAML frontmatter and keep it limited to tool/UI behavior. Do not redefine or relax the approval gates in AGENTS.md.

## Verification status

**NOT VERIFIED.** GitHub Actions does not prove Antigravity's actual instruction discovery, terminal permission model, browser automation, screenshots, or interaction QA. Complete the shared conformance prompt in adapters/README.md and record the Antigravity product/version/date and evidence before claiming compatibility.
