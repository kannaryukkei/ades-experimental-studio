# Codex adapter

## Discovery

Codex recognizes repository AGENTS.md instructions. Codex CLI enumerates applicable instruction files from the global Codex configuration and repository root through the current working directory; more specific nested instructions can supplement the root file.

## This repository

- Canonical instructions: ../../AGENTS.md
- Methodology baseline: ../../core/ADES-MUSE-v2.6.md
- Capability contract: ../../docs/agent-capability-contract.md
- QA commands: npm test; npm run qa:v23; npm run qa:v24; npm run qa:v25; npm run qa:v26; npm run qa:commercial

No separate Codex instruction file is added to avoid duplicating the root policy. Codex must preserve human approval gates and must not infer deployment or external-write permission from repository access.

## Verification status

**NOT VERIFIED.** This repository's GitHub Actions run proves the project tests on GitHub-hosted Node/Chromium, not Codex-specific instruction discovery, tool permissions, browser interaction, or artifact handling. Complete the shared conformance prompt in adapters/README.md and record the Codex product/version/date and evidence before claiming compatibility.
