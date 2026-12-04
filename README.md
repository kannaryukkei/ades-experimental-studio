# ADES v3 — Experimental Studio

**Status:** Experimental, agent-agnostic ADES evolution; canonical working branch: `main`.  
**Purpose:** Portable operating system for research-led website design and implementation.  
**Compatibility targets:** Codex, Cursor, Antigravity, and other repository-capable agents.

ADES v3 evolves the execution environment of the proven ADES-Muse v2.6 system. The original `kannaryukkei/ades-muse` repository remains the canonical operating authority and methodology benchmark, maintained independently from this experimental repository. Experimental Studio does not replace it.

## Core principle

**One repository. One source of truth. Any capable agent. Human-controlled approvals.**

The agent owns safe execution within the approved scope: repository inspection, research, Visual Contract drafting, implementation, terminal commands, automated tests, browser rendering, QA evidence, and bounded corrections. The human retains authority over brief approval, Visual Contract approval, sensitive operations, and release.

## Start here

1. Read [AGENTS.md](AGENTS.md) and follow its approval and evidence rules.
2. Read the [v2.6 workflow](core/ADES-MUSE-v2.6.md), [companion playbook](docs/ades-playbook.md), [operating model](docs/operating-model.md), and [project lifecycle](docs/project-lifecycle.md).
3. Check [agent capability requirements](docs/agent-capability-contract.md) and the [Codex, Cursor, and Antigravity adapter notes](adapters/README.md). Treat untested runtime capabilities as NOT VERIFIED.
4. Review [migration map](docs/migration-map-v2-to-v3.md) and [source provenance](docs/source-provenance.md) before changing the imported engine.
5. Read the [Pangkas Senja v41 benchmark](docs/benchmarks/pangkas-senja-v41.md) for cross-cutting creative judgment; it is a benchmark, not a template.
6. Use [Business Pattern Knowledge](docs/reference-intelligence/business-pattern-knowledge.md) to select only relevant BIZ rules and turn them into client-specific IA, content, and QA requirements.
7. Use the [80-resource catalogue](docs/reference-intelligence/resource-catalogue.md) only for a concrete tool, research, or asset need; it is not a dependency list.
8. Use the [20-site commercial audit](docs/reference-intelligence/business-site-deep-audit-2026-12-04.md) for business/IA observations, keeping it separate from rendered visual evidence.
9. Inspect the [20-site viewport review](docs/reference-intelligence/business-site-render-review-2026-12-04.md), [capture artifact](https://github.com/kannaryukkei/ades-experimental-studio/actions/runs/47292128652), and [machine-readable evidence index](docs/reference-intelligence/business-site-evidence-index.json). Only 37/40 captures were usable; blocked pages remain NOT VERIFIED.
10. Run the [reference-intelligence ablation benchmark](experiments/reference-intelligence-ablation/README.md) when changing how the BIZ knowledge bank is consumed.

## Imported engine and assets

- v2.6 workflow and playbook
- v2.3–v2.6 Visual Contract schemas and QA scripts
- 28 machine-readable pattern records, including four anti-patterns
- All 56 source pattern-render slots restored; two byte-identical render pairs share canonical PNG files (54 unique image payloads)
- active v2.3–v2.6 QA fixtures; the unused vendor-only v2.5 motion demo was excluded after consumer audit
- original four Roda Pagi JPEGs; unused target-only SVG transport wrappers were removed
- source tests and local fixtures
- source-to-target Git blob audit after screenshot restoration: 208 identical blobs and four documented intentional adaptations
- 20-site business research re-audited for offer/pricing/copy/IA/trust; 80-resource name index upgraded into an individually classified resource catalogue (no longer an unverified recommendation list)
- 14 BIZ business-design/QA rules extracted from the 20 audited sites and wired as reusable reference knowledge (not copied assets or canonical patterns)
- Original archive remains preserved; business-site text sources remain explicitly NOT rendered visual patterns
- Pangkas Senja v41 benchmark extracted from an operator-supplied HTML source; analysis only, not copied website code or licensed asset payloads

## Validation evidence

Latest completed pre-maintenance `main` run: [47305541733](https://github.com/kannaryukkei/ades-experimental-studio/actions/runs/47305541733) — **PASS** on `main` at `36b1c913` (2026-12-04): **200/200 Node tests**, Visual Contract v2.6 **429/429**, and rendered Commercial QA **28/28**. The maintenance PR adds a separate full responsive `qa-site` run and a paired reference-intelligence benchmark; those results must be taken from its own CI run, not inferred from this earlier run.

The 20-business capture run [47292128652](https://github.com/kannaryukkei/ades-experimental-studio/actions/runs/47292128652) — **PASS**, with **37 usable viewport captures out of 40**. Eighteen sites were usable at both viewports; Campfire Cycling was desktop-only because mobile hit a Cloudflare challenge, and Estéban was blocked at both viewports. The render-review document records individual outcomes and limits.

The BIZ-01…BIZ-14 knowledge bank is covered by the source test suite and mirrored with the same content as Core. These are reference rules, not copied layouts or automatically promoted visual patterns.

A passing suite does not prove Codex, Cursor, or Antigravity runtime compatibility. External business-site capture is first-viewport evidence, not full-site, transaction, accessibility-conformance, or asset-rights QA.

## Optional capabilities

Curated, non-mandatory Graphify and official Scrapling skills are stored under `integrations/skills/`. OmniRoute is documented as a reference-only model-routing option. Hallmark and Ponytail remain existing Core entries in the repository library; they are not duplicated. See [integrations](integrations/README.md).

## Non-goals

- No automatic deployment, spending, credential handling, production mutation, or public release.
- No fabricated business facts, testimonials, metrics, images presented as documentary evidence, or rights claims.
- No replacement of Shopify/CMS/backend unless a separately approved scope explicitly requires it.
- No quality-threshold changes merely to make a build pass.

## Version policy

v3 is experimental. Preserve v2.6 requirements unless an evidence-backed, approved migration decision says otherwise. Record every change as preserved, adapted, deferred, or rejected.
