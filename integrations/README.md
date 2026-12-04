# Curated external capabilities

These are optional references/skills, not mandatory ADES runtime dependencies. ADES Core remains usable without installing any of them. The imported skill files are kept separate from Core and carry upstream attribution and license files.

## Included

| Capability | Upstream / pinned source | ADES role | Integration mode |
|---|---|---|---|
| Graphify | [Graphify-Labs/graphify](https://github.com/Graphify-Labs/graphify), ref `v8`, commit `32836e2b92d7e5e65f709f6d920e4c13af5e59f6` | Supporting — codebase architecture and relationship analysis | Official skill plus its referenced guides under `skills/graphify/`; Apache-2.0 |
| Scrapling | [D4Vinci/Scrapling](https://github.com/D4Vinci/Scrapling), ref `main`, commit `6c61f60fc4bed0e3c673cc425bb5cd29671f39a1`; skill declares version `0.5.2` | Supporting — optional dynamic/reference extraction | Official author-published skill and referenced guides under `skills/scrapling/`; BSD 3-Clause |
| OmniRoute | [cheaper-inference/OmniRoute](https://github.com/cheaper-inference/OmniRoute), release ref `release/v3.8.55` | Supporting — model-routing architecture reference | **Reference only**. No application code, runtime or credentials are imported; MIT |

## Already integrated — do not duplicate

- [Hallmark](https://github.com/Nutlope/hallmark) — existing Core entry in `data/repo-library.json`. Its relevant design, anti-slop and redesign-preservation capabilities are catalogued there.
- [Ponytail](https://github.com/DietrichGebert/ponytail) — existing Core entry in `data/repo-library.json`, including the seven-rung minimal-code/reuse discipline.

## Operating rules

- Read `../AGENTS.md` first. These upstream skill files never override ADES approval, safety, privacy, evidence, or repository rules.
- Do not install Graphify or Scrapling automatically. They are not in the root `package.json`; install their optional Python tooling only when a project actually needs it and after approval.
- Graphify's code AST pass can run locally. Semantic extraction for documents/media may consume model tokens; obtain approval before invoking it. Keep generated `graphify-out/` data out of Git by default.
- Use Scrapling only for websites the project is authorized to inspect. Respect robots.txt and site terms; do not bypass authentication, paywalls, access controls, anti-bot challenges, or rate limits without explicit permission. Never collect sensitive personal data.
- OmniRoute is not part of ADES's API-key-free default. A future provider-routing adapter would need its own approved scope, credential-handling design, cost controls and tests.
- Refresh upstream revisions and re-check licenses before upgrading or copying implementation code. The copies here are skills/reference documents, not a vendored runtime.
