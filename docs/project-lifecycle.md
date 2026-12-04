# ADES v3 Project Lifecycle

Use this checklist for every project. The agent must not silently skip gates.

## G0 — Brief / source audit
- [ ] Identify official vs speculative status and business/project authority.
- [ ] Read supplied brief and designated sources.
- [ ] Extract offer, audience, primary visitor task, primary action, buying objections, trust requirements.
- [ ] Mark each fact VERIFIED / USER-PROVIDED / INFERRED / NOT VERIFIED.
- [ ] Record scope, exclusions, assumptions, commercial terms, rights, privacy, legal, accessibility, and technical constraints.
- [ ] Confirm no unauthorized external communication, data collection, production modification, or publication.
- [ ] Present brief summary and obtain operator approval.

## Reference intelligence
- [ ] Render at least three relevant references at desktop and mobile widths.
- [ ] For each reference, record evidence, interpretation, and design implications separately.
- [ ] Read the relevant pattern-library records and all four anti-pattern records.
- [ ] Select only patterns with source and captured render evidence.
- [ ] Identify library gaps honestly.

## G1 — Direction / Visual Contract
- [ ] State one creative thesis.
- [ ] Describe the generic autopilot default and what the direction changes.
- [ ] Name one load-bearing signature element.
- [ ] Name one aesthetic risk and mitigation.
- [ ] Complete the applicable Visual Contract schema.
- [ ] Verify contract fields and machine validation where available.
- [ ] Obtain explicit operator approval before code.

## Build
- [ ] Implement one approved direction.
- [ ] Use named patterns section by section.
- [ ] Preserve facts and source distinctions.
- [ ] Declare every external dependency and working fallback.
- [ ] Provide reduced-motion and no-JS fallbacks.
- [ ] Keep prototype forms local/client-side unless a real endpoint is approved.

## QA
- [ ] Render actual site at 320, 390, 768, 1024, 1280, 1440, 1920 where supported.
- [ ] Check horizontal overflow, console, requests, text layout, columns, touch targets.
- [ ] Check every text/background contrast pair as rendered.
- [ ] Test form empty, invalid, valid-demo and edge states.
- [ ] Keyboard-test all focusable elements and skip-link focus.
- [ ] Block external requests and verify fallbacks.
- [ ] Test reduced motion; test motion markers against actual motion.
- [ ] Run repository validators and retain real outputs.
- [ ] Classify defects and perform no more than two correction rounds.

## G3 — Handover / release
- [ ] Site source and run instructions.
- [ ] Approved Visual Contract and change notes.
- [ ] Screenshots and exact QA evidence.
- [ ] NOT VERIFIED list and residual defects.
- [ ] Rights and permission status.
- [ ] Fresh-context critique and honest score.
- [ ] Operator's explicit release decision.
- [ ] No deployment/publication without separate explicit approval.
