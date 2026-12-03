# Agent Capability Contract

ADES is agent-agnostic in methodology, not capability-agnostic. An environment is supported only for the capabilities it demonstrably provides.

## Required capability checklist

| Capability | Why ADES needs it | Evidence required |
|---|---|---|
| Repository read access | Inspect source, scripts, patterns, prior decisions | Successfully read project files |
| Controlled repository write access | Implement approved site files/contracts | Create/edit a test branch or worktree |
| Terminal execution | Run validators, QA scripts, local server | Execute a harmless command and capture exit code/output |
| Internet access | Research business and reference sources | Open source pages and record date |
| Browser rendering | Inspect actual reference and local output | Capture desktop/mobile screenshots |
| Browser interaction | Test forms, keyboard, motion, responsive behavior | Drive real interactions and inspect outcomes |
| Git awareness | Protect work and create reviewable changes | Inspect status/branch/diff; avoid destructive changes |
| Artifact/evidence handling | Preserve screenshots, reports, test outputs | Write durable evidence to project |
| Human approval pauses | Enforce G0/G1/G3 gates | Agent stops at required approval |

## Capability levels

- **Level A — Full execution:** All required capabilities present. Can run the full ADES workflow within explicit approvals.
- **Level B — Build and test:** Repository, terminal, internet and automated tests present; browser rendering/interactions incomplete. Render QA must be delegated or marked NOT VERIFIED.
- **Level C — Design/code assistant:** Can read and write code but cannot reliably execute commands or inspect renders. Not a full ADES execution environment.

Never claim full ADES compatibility based on GitHub and terminal access alone. Browser rendering and interaction testing are essential.

## Adapter conformance

For each agent adapter, record:
- Tool/product and version/date tested.
- Repository mode (local, worktree, cloud).
- Terminal availability and permission model.
- Internet and browser capabilities.
- Screenshot and file artifact workflow.
- Approval/confirmation mechanism.
- Known limitations and safe fallback.

Adapters provide invocation hints only. The root `AGENTS.md` and core methodology remain authoritative.
