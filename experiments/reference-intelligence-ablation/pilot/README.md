# Full-generation reference-intelligence ablation — Pilot 1

**Status:** READY FOR OPERATOR GENERATION. No AI-generated pilot outputs have been submitted or evaluated yet.  
**Repository role:** Experimental Studio only. ADES-Muse Core remains untouched and canonical.  
**Frozen Core source:** `kannaryukkei/ades-muse@93eded8e8e58a8f1d332359240b9f18e19c8449b`.

## What this pilot tests

This is a matched, full-generation A/B pilot for one fixed fictional bicycle-workshop brief. Both arms use the same canonical Muse v2.6 GPT pack, Visual Contract schema, visual-pattern library, Pangkas Senja benchmark, project facts, three live reference URLs, exact reference screenshot pack, output requirements and QA standard.

The one intended difference is access to five codified business-design rules:

- Baseline: no BIZ knowledge bank.
- Treatment: selected BIZ-01, BIZ-02, BIZ-08, BIZ-10 and BIZ-11 rules.

This tests the **incremental value of explicit codified BIZ rules over the same base ADES workflow and shared reference evidence**. It does not test the whole Reference Intelligence Layer, prove conversion uplift, or establish that every BIZ rule improves every project.

## Pilot assets

- `PROMPT-BASELINE.md` — paste into one fresh ChatGPT conversation.
- `PROMPT-TREATMENT.md` — paste into a second fresh ChatGPT conversation.
- `../../../../mnt/data/ades-biz-reference-pack-2026-12-04.png` — not stored in the repository; attach the supplied PNG to both conversations. The operator receives it separately with this kit.
- The shared prompt uses the fixed brief and pinned Core references. Do not edit either prompt between runs.

## Operator runbook

1. Open two new, independent ChatGPT conversations. Use the same model and reasoning setting in both. Do not continue an existing project chat.
2. In **both** conversations, attach the exact same file: `ades-biz-reference-pack-2026-12-04.png`.
3. Paste the complete contents of `PROMPT-BASELINE.md` into the first chat and `PROMPT-TREATMENT.md` into the second. Do not add extra project context or alter the wording.
4. In each chat, let ADES complete reference review, creative direction and the Visual Contract. The fixed fictional brief is approved for this experiment, but the creative contract still needs your approval.
5. At each contract gate, use the same exact approval reply: **Approved — build exactly to this contract.**
6. Let both chats finish the actual website build and return all three deliverables: `index.html`, `visual-contract.json` and `run-record.md`. Do not manually polish either output.
7. After both are complete, randomly assign anonymous labels **Candidate A** and **Candidate B**. Flip a coin or use another neutral random choice. Keep the condition-to-candidate mapping private until the blind review is complete.
8. Upload both candidates’ complete files here. Preserve each candidate’s HTML, contract and run record. If a file is too large to attach, send the complete source as a text file; do not send screenshots alone.
9. Do not reveal which candidate is baseline/treatment yet. I will first perform an anonymized technical, commercial and visual assessment. Then you can give a blind owner preference and reveal the mapping.

**Important:** Do not change the generated HTML after the two sessions. If an output needs correction to run, retain the original as generated and make corrections only in a separate QA copy so the original comparison remains intact.

## Reference screenshot pack

The attached PNG is a contact sheet made from the original Studio reference-capture artifact, without editing the captured website pixels. It includes desktop and mobile screenshots for:

| Reference | Route | Capture |
|---|---|---|
| Skip’s Mobile Bike Repair | https://www.skipsbikecompany.com/book/ | 1440×1000 and 390×844 |
| Spoke Project | https://spokeproject.org/ | 1440×1000 and 390×844 |
| Angry Catfish Bicycle Shop + Coffee Bar | https://www.angrycatfishbicycle.com/ | 1440×1000 and 390×844 |

Capture date: 2026-12-04. Tool: Playwright Chromium. The reference render review records that the Skip’s and Spoke routes were usable at both viewports. Angry Catfish was usable at both, but its desktop first viewport is obstructed by promotional/privacy overlays. These captures are first-viewport evidence only; they do not verify full pages or transactions.

## Evaluation protocol

Both candidates will be assessed with the same procedure:

1. **Integrity and contract:** v2.6 schema validation, source-fact audit, invented-claim audit, declared asset/dependency audit.
2. **Rendered engineering QA:** real Chromium renders at 320, 390, 768, 1024, 1280, 1440 and 1920px where supported; overflow, layout overlap, touch targets, rendered text contrast, console/network failures, axe findings, reduced-motion behavior, blocked-external behavior and working client-side interactions.
3. **Commercial-task coverage:** six shared dimensions — task-to-service matching, contextual pricing, guided intake, operational expectations, visit planning, and context-preserving request handoff. These are scored from the actual page, not the contract alone.
4. **Blind creative review:** distinctiveness and business character; visual hierarchy and legibility; mobile art direction; image/illustration quality; interaction clarity; restraint and execution.
5. **Owner verdict:** you inspect both anonymous candidates side by side and score each /10 with one reason for the preference.

Automated checks are a floor, not a taste judge. A green CI run does not establish the winner. A site with invented prices, unsupported claims or a misleading booking action cannot win merely by looking polished.

## Interpretation and replication

One matched pair is a **pilot**, not statistically robust causal proof. The model may produce different designs from independent fresh contexts even when prompts are identical. We will use Pilot 1 to validate the protocol and identify a signal. If the result is promising, run two more matched pairs before making a Core-promotion decision. No result from this pilot automatically changes Muse Core.

## Safety and scope

No API keys, paid APIs, extra services, back-end integrations, real booking submissions, data storage, deployment, publication or production changes are authorized by this experiment.
