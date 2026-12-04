# ADES v3 Operating Model

## Objective

ADES v3 is a portable, evidence-driven method for producing distinctive, useful, accessible websites through any capable coding agent. The execution agent may change; the operating methodology, evidence discipline, design contract, and human approval gates do not.

## Roles

### Agent
Owns research execution, source inspection, pattern selection, contract drafting, code changes, terminal commands, automated tests, browser rendering, defect correction, and evidence-based handover within the approved scope.

### Human operator
Owns business/project authority, brief approval, direction/Visual Contract approval, permission and rights decisions, budget, credentials, external communications, production access, deployment, publication, and final release.

### Project repository
The source of truth for briefs, contract, implementation, pattern provenance, test output, screenshots, decisions, and handover. Do not rely on chat history as the only durable record.

## Fixed gates

| Gate | Agent submits | Human decision | Work blocked until |
|---|---|---|---|
| G0 — Scope | Source audit, facts, unknowns, rights, risks, brief summary | Approve/correct brief | Research/design beyond brief |
| G1 — Direction | Rendered reference evidence, one thesis, anti-default review, chosen patterns | Approve direction and Visual Contract | Build |
| G2 — Implementation | Working site and implementation notes | Review significant deviations | QA sign-off |
| G3 — Release | QA evidence, residual risks, rights checklist, handover | Explicit release approval | Deployment/publication |

G2 does not authorize external integrations or release. A change in scope returns to the relevant earlier gate.

## Evidence model

All claims in project records must be labelled VERIFIED, USER-PROVIDED, INFERRED, or NOT VERIFIED. Attach evidence proportionate to the claim:
- Business facts: source URL/document, access date, exact context.
- Reference patterns: screenshot/render, viewport, source URL.
- QA: command, environment, exit status, output, browser screenshot.
- Asset rights: owner/source, licence or written permission, permitted use, attribution, expiry if applicable.

## Design quality model

- Design begins with the visitor's task and the business's actual offer, not a preset aesthetic.
- One original direction is selected; generic autopilot is explicitly named and rejected.
- Visual Contract precedes implementation.
- Pattern-library sections cite mined sources and measured render evidence.
- The design must explain a real customer decision or workflow; aesthetics alone are insufficient.
- The anti-default and anti-pattern checks are not optional.

## Execution model

The agent executes safe, in-scope operations directly when its environment allows. The operator is not required to relay commands and test outputs merely because the agent is conversational. When access is missing, the agent records the limitation and gives exact instructions for the minimum human step.

## Portability model

The canonical methodology lives in root instructions and `core/`. Agent adapters may explain how to invoke the same workflow in a particular tool. Adapters must not weaken, duplicate, or fork the methodology. A conformance checklist is required before claiming a new agent is supported.

## Change management

- Preserve legacy rules until a migration decision is documented.
- Every proposed change records: source rule, proposed treatment (preserved/adapted/deferred/rejected), reason, expected impact, and verification method.
- Contract schema changes require migration notes and tests.
- Never change a quality threshold just to make an implementation pass.
- Do not label an unimplemented capability as supported.
