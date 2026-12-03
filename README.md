# ADES v3 — Experimental Studio

**Status:** Experimental migration branch.  
**Purpose:** Agent-agnostic operating system for research-led website design and implementation.  
**Compatibility targets:** Codex, Cursor, Antigravity, and other repository-capable agents.

ADES v3 is an execution-environment evolution of the proven ADES-Muse v2.6 system. The original `kannaryukkei/ades-muse` repository remains untouched and is the quality reference.

## Core principle

**One repository. One source of truth. Any capable agent. Human-controlled approvals.**

The agent owns safe execution within the approved scope: repository inspection, research, Visual Contract drafting, implementation, terminal commands, automated tests, browser rendering, QA evidence, and bounded corrections. The human retains authority over brief approval, Visual Contract approval, sensitive operations, and release.

## Start here

1. Read [AGENTS.md](AGENTS.md).
2. Read [the verbatim v2.6 workflow](core/ADES-MUSE-v2.6.md) and [the companion playbook](docs/ades-playbook.md).
3. Read [the operating model](docs/operating-model.md) and [project lifecycle](docs/project-lifecycle.md).
4. Review [the migration map](docs/migration-map-v2-to-v3.md) and [source provenance](docs/source-provenance.md).
5. Check [agent capability requirements](docs/agent-capability-contract.md) before claiming an environment is fully supported.

## Imported engine

- v2.6 workflow and playbook
- v2.3–v2.6 Visual Contract schemas
- v2.3–v2.6 contract validators and rendered QA scripts
- 28 machine-readable pattern records, including four anti-patterns
- reference, hero, body-pattern and quality guidance
- test suites and text fixtures for contract and motion QA

**Important:** Binary pattern screenshots and large motion-demo assets are still missing. The Roda Pagi example photographs are preserved in text-safe SVG wrappers. Imported tests have not yet completed in this branch. See [migration status](docs/migration-map-v2-to-v3.md).

## Repository layout

- `core/` — canonical methodology and versioned contract definitions.
- `docs/` — playbooks, research libraries, operating model, decisions.
- `data/` — pattern records, repository capability library, verdict history.
- `schemas/` — versioned JSON schemas.
- `scripts/` — original validators, QA and reference-inspection tools.
- `test/` — source tests and fixtures.
- `adapters/` — thin agent-specific entry points; methodology stays portable.
- `projects/` — project briefs, contracts, evidence and handovers.

## Quality commands

Requires Node.js 20+.

- `npm test` — automated unit and integration tests.
- `npm run qa:v23` through `npm run qa:v26` — versioned contract validation.
- `npm run qa` — complete automated suite (after command entry points are finalized).

Do not claim any command passed until it has been run in this repository and its output inspected.

## Non-goals

- No automatic deployment, spending, credential handling, production mutation, or public release.
- No fabricated business facts, testimonials, metrics, images presented as documentary evidence, or rights claims.
- No replacement of Shopify/CMS/backend unless a separately approved scope explicitly requires it.
- No quality-threshold changes merely to make a build pass.

## Version policy

v3 is experimental. Preserve v2.6 requirements unless an evidence-backed, approved migration decision says otherwise. Record every change as **preserved**, **adapted**, **deferred**, or **rejected**.
