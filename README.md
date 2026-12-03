# ADES v3 — Experimental Studio

**Status:** Foundation scaffold / experimental.  
**Purpose:** An agent-agnostic operating system for research-led website design and implementation.  
**Compatibility target:** Codex, Cursor, Antigravity, and other repository-capable agents.

ADES v3 evolves the proven ADES-Muse workflow without modifying or replacing the legacy v2 system. The legacy workflow remains the quality reference until the v3 pilot demonstrates equivalent or better outcomes.

## Core principle

**One repository. One source of truth. Any capable agent. Human-controlled approvals.**

The agent owns execution within the approved scope: repository inspection, research, implementation, local commands, automated tests, browser rendering, QA evidence, and bounded corrections. The human operator retains approval authority over the brief, creative direction/Visual Contract, sensitive operations, and release.

## Start here

1. Read [AGENTS.md](AGENTS.md) before changing anything.
2. Read [docs/operating-model.md](docs/operating-model.md) for responsibilities and gates.
3. Read [docs/migration-map-v2-to-v3.md](docs/migration-map-v2-to-v3.md) before porting legacy rules.
4. Use [docs/project-lifecycle.md](docs/project-lifecycle.md) for each website project.
5. Use [docs/agent-capability-contract.md](docs/agent-capability-contract.md) to check whether an environment can run ADES.

## Repository layout

- `core/` — stable methodology, workflow definitions, contract schemas.
- `docs/` — operating model, migration notes, decision records.
- `adapters/` — thin agent-specific entry points; methodology stays portable.
- `patterns/` — render-evidenced visual and motion patterns (to be migrated with provenance).
- `qa/` — test plans and machine-readable QA conventions.
- `projects/` — project-specific briefs, contracts, evidence, and handovers; no secrets.
- `scripts/` — portable orchestration and validation scripts.

## Non-goals

- No automatic deployment, spending, credential handling, production mutation, or public release.
- No fabricated business facts, testimonials, metrics, images presented as documentary evidence, or rights claims.
- No replacement of Shopify/CMS/backend unless a separately approved scope explicitly requires it.
- No claim that a test passed unless its output or observable evidence was actually inspected.

## Version policy

v3 is experimental. Do not silently port, weaken, or reinterpret v2 rules. Record every migration as **preserved**, **adapted**, **deferred**, or **rejected**, with rationale. See [the migration map](docs/migration-map-v2-to-v3.md).
