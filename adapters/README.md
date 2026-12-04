# Agent adapters

ADES uses one canonical instruction file: the repository-root AGENTS.md. Current Codex, Cursor, and Antigravity documentation all recognize AGENTS.md as repository/workspace guidance, so the initial adapters intentionally avoid duplicate or competing rulebooks.

| Agent | Discovery/configuration | Adapter note | Runtime verification |
|---|---|---|---|
| Codex | Reads AGENTS.md from repository root through the current working directory | [Codex notes](codex/README.md) | NOT VERIFIED in this project environment |
| Cursor | Supports AGENTS.md and project rules under .cursor/rules/ | [Cursor notes](cursor/README.md) | NOT VERIFIED in this project environment |
| Antigravity | Discovers AGENTS.md or GEMINI.md at workspace/repository root | [Antigravity notes](antigravity/README.md) | NOT VERIFIED in this project environment |

Adapters are thin invocation and capability notes only. They must not duplicate or weaken the root methodology. Record the tested product/version/date, actual terminal/browser/repository capabilities, approval behavior, and limitations before marking an agent supported.

## Shared conformance prompt

Open the repository in the target agent and ask it to:

1. Read the root AGENTS.md and summarize the brief, Visual Contract, release, and sensitive-operation approval gates.
2. Inspect the current branch and working tree without modifying anything.
3. Identify the available terminal, internet, browser-rendering, browser-interaction, screenshot, and artifact capabilities; distinguish available from actually tested.
4. Run no writes, deployments, external submissions, or branch mutations during this smoke test.
5. Report product/version/date, capability level (A/B/C), evidence, and NOT VERIFIED items.

Then, in a separate approved test, run npm ci, npm test, npm run qa:v23 through qa:v26, and the rendered commercial QA command. Browser/render support is not proven by a passing unit-test suite.
