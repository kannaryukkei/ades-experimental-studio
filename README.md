# ADES v3 — Experimental Studio

**Status:** Experimental, agent-agnostic ADES evolution; canonical working branch: `main`.  
**Purpose:** Portable operating system for research-led website design and implementation.  
**Compatibility targets:** Codex, Cursor, Antigravity, and other repository-capable agents.

ADES v3 evolves the execution environment of the proven ADES-Muse v2.6 system. The original `kannaryukkei/ades-muse` repository remains untouched and is the methodology and quality benchmark. Experimental Studio is an independent evolution; it does not replace the source methodology.

## Core principle

**One repository. One source of truth. Any capable agent. Human-controlled approvals.**

The agent owns safe execution within the approved scope: repository inspection, research, Visual Contract drafting, implementation, terminal commands, automated tests, browser rendering, QA evidence, and bounded corrections. The human retains authority over brief approval, Visual Contract approval, sensitive operations, and release.

## Start here

1. Read [AGENTS.md](AGENTS.md).
2. Read [the verbatim v2.6 workflow](core/ADES-MUSE-v2.6.md) and [the companion playbook](docs/ades-playbook.md).
3. Read [the operating model](docs/operating-model.md) and [project lifecycle](docs/project-lifecycle.md).
4. Review [the migration map](docs/migration-map-v2-to-v3.md) and [source provenance](docs/source-provenance.md).
5. Check [agent capability requirements](docs/agent-capability-contract.md) before claiming an environment is fully supported.
6. Use [the agent adapter notes](adapters/README.md) for Codex, Cursor, and Antigravity setup.
7. Read the [Pangkas Senja v41 gold-standard benchmark](docs/benchmarks/pangkas-senja-v41.md) for cross-cutting quality lessons and documented design decisions.

## Imported engine and assets

- v2.6 workflow and playbook
- v2.3–v2.6 Visual Contract schemas and QA scripts
- 28 machine-readable pattern records, including four anti-patterns
- All 56 source pattern-render slots restored; two byte-identical render pairs share canonical PNG files (54 unique image payloads)
- active v2.3–v2.6 QA fixtures; the unused vendor-only v2.5 motion demo was excluded after consumer audit
- original four Roda Pagi JPEGs; unused target-only SVG transport wrappers were removed
- source tests and local fixtures
- source-to-target Git blob audit after screenshot restoration: 208 identical blobs and four documented intentional adaptations
- 20 business-site text research notes retained for offer/pricing/copy/trust only (not visual patterns); the unverified 80-name designer index is preserved in archive only
- Pangkas Senja v41 benchmark extracted from an operator-supplied HTML source; analysis only, not copied website code or licensed asset payloads

## Validation evidence

Latest completed ADES quality run: [47236223470](https://github.com/kannaryukkei/ades-experimental-studio/actions/runs/47236223470) — PASS on commit `4dae43b9`. The subsequent migration-only commit `be34cf0` restored two verified PNGs; no ADES Actions run was observed for that commit at the last check. Re-run the suite against the purge/integration PR before merging.

A passing CI run does not prove Codex, Cursor, or Antigravity runtime compatibility. Their browser/render and interaction capabilities remain NOT VERIFIED.

## Optional capabilities

Curated, non-mandatory Graphify and official Scrapling skills are stored under `integrations/skills/`. OmniRoute is documented as a reference-only model-routing option. Hallmark and Ponytail remain existing Core entries in the repository library; they are not duplicated. See [integrations](integrations/README.md).

## Non-goals

- No automatic deployment, spending, credential handling, production mutation, or public release.
- No fabricated business facts, testimonials, metrics, images presented as documentary evidence, or rights claims.
- No replacement of Shopify/CMS/backend unless a separately approved scope explicitly requires it.
- No quality-threshold changes merely to make a build pass.

## Version policy

v3 is experimental. Preserve v2.6 requirements unless an evidence-backed, approved migration decision says otherwise. Record every change as preserved, adapted, deferred, or rejected.
