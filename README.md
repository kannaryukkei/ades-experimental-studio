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

## Imported engine and assets

- v2.6 workflow and playbook
- v2.3–v2.6 Visual Contract schemas and QA scripts
- 28 machine-readable pattern records, including four anti-patterns
- 54 of 56 responsive pattern screenshot PNGs; two large source images remain outstanding
- all seven v2.5 motion-demo vendor modules, including Three.js
- original Roda Pagi JPEG assets and matching SVG wrappers
- source tests and local fixtures
- source-to-target Git blob audit: 206 identical blobs and four documented intentional adaptations

## Validation evidence

The merge to `main` triggered [GitHub Actions run 47235025790](https://github.com/kannaryukkei/ades-experimental-studio/actions/runs/47235025790). Dependency installation succeeded. Chromium installation was still in progress at the last inspection; test and versioned QA results are pending. Do not treat the earlier run on the foundation branch as validation of this exact merged tree.

A passing CI run does not prove Codex, Cursor, or Antigravity runtime compatibility. Their browser/render and interaction capabilities remain NOT VERIFIED.

## Non-goals

- No automatic deployment, spending, credential handling, production mutation, or public release.
- No fabricated business facts, testimonials, metrics, images presented as documentary evidence, or rights claims.
- No replacement of Shopify/CMS/backend unless a separately approved scope explicitly requires it.
- No quality-threshold changes merely to make a build pass.

## Version policy

v3 is experimental. Preserve v2.6 requirements unless an evidence-backed, approved migration decision says otherwise. Record every change as preserved, adapted, deferred, or rejected.
