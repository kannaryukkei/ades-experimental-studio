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
8. Use [Business Pattern Knowledge](docs/reference-intelligence/business-pattern-knowledge.md) to select applicable BIZ rules and map their acceptance criteria into client QA.
8. Use the [80-resource intelligence catalogue](docs/reference-intelligence/resource-catalogue.md), [20-site business audit](docs/reference-intelligence/business-site-deep-audit-2026-12-04.md), and [reference operating rules](docs/reference-intelligence/operating-rules.md) as separate research inputs—not as a dependency list or visual pattern library.
9. Review the [20-site viewport audit](docs/reference-intelligence/business-site-render-review-2026-12-04.md) and the [render-capture artifact](https://github.com/kannaryukkei/ades-experimental-studio/actions/runs/47292128652) before selecting visually grounded business-site patterns.
10. Use the [machine-readable 20-site evidence index](docs/reference-intelligence/business-site-evidence-index.json) for SITE-01…SITE-20 capture status, commercial lessons and pattern-promotion boundaries.
8. Use the [80-resource intelligence catalogue](docs/reference-intelligence/resource-catalogue.md), [20-site business audit](docs/reference-intelligence/business-site-deep-audit-2026-12-04.md), and [reference operating rules](docs/reference-intelligence/operating-rules.md) as separate research inputs—not as a dependency list or visual pattern library.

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

Latest completed ADES quality run: [47302218662](https://github.com/kannaryukkei/ades-experimental-studio/actions/runs/47302218662) — **PASS** on the reference-intelligence + BIZ-rule branch head `d72352c` (2026-12-04). The run completed **200/200 Node tests**, the Roda Pagi Visual Contract passed **429/429 checks**, and Commercial QA passed **28/28 checks**.

The 20-business reference capture run: [47292128652](https://github.com/kannaryukkei/ades-experimental-studio/actions/runs/47292128652) — **PASS**. It produced **37 usable viewport pages from 40**. Eighteen sites were usable at both viewports; Campfire Cycling was desktop-only because mobile hit a Cloudflare challenge; Estéban was blocked at both viewports. The render-review document records the individual outcomes and limitations.

The BIZ-01…BIZ-14 knowledge bank is included in the passing source suite and mirrored with the same content as Core and Advanced. It remains reference intelligence, not a set of copied layouts or automatically promoted visual patterns.

A passing Studio suite does not prove Codex, Cursor, or Antigravity runtime compatibility. Their browser/render and interaction capabilities remain NOT VERIFIED. External business-site capture is first-viewport evidence, not full-site, transaction, accessibility or rights QA.

## Optional capabilities

Curated, non-mandatory Graphify and official Scrapling skills are stored under `integrations/skills/`. OmniRoute is documented as a reference-only model-routing option. Hallmark and Ponytail remain existing Core entries in the repository library; they are not duplicated. See [integrations](integrations/README.md).

## Non-goals

- No automatic deployment, spending, credential handling, production mutation, or public release.
- No fabricated business facts, testimonials, metrics, images presented as documentary evidence, or rights claims.
- No replacement of Shopify/CMS/backend unless a separately approved scope explicitly requires it.
- No quality-threshold changes merely to make a build pass.

## Version policy

v3 is experimental. Preserve v2.6 requirements unless an evidence-backed, approved migration decision says otherwise. Record every change as preserved, adapted, deferred, or rejected.
