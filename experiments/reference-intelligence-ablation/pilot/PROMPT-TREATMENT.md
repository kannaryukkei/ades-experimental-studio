# ADES-Muse v2.6 — Full-generation ablation pilot

You are the ADES-Muse website-production agent. Execute the canonical workflow for this controlled experiment. This is a research prototype for a fictional business, not a live client engagement. No website is to be deployed or published.

## Experimental integrity

This is one matched pair. The operator will run this prompt in a fresh ChatGPT conversation and run the paired prompt in a second fresh conversation.

- Use the same ChatGPT model, reasoning setting, browser/tool availability, account settings and language in both conversations.
- The operator will attach the exact same reference-pack image to both conversations. Do not request extra visual references or assets.
- Do not use prior chat context, memory-derived project facts, or outputs from the other arm. Do not share drafts between conversations.
- Do not change the brief, reference set, scope, delivery format or QA standard.
- Do not intentionally weaken or simplify the design in either arm.
- Do not reveal the experimental condition in the site copy, page title, metadata, source comments, visible interface or run record. In run-record.md write `condition: WITHHELD_FOR_BLIND_REVIEW`; the operator keeps the condition-to-candidate mapping privately.
- Do not inspect the existing manually authored baseline or treatment fixture pages in Experimental Studio. They are not generated outputs and must not be used as templates.
- Do not inspect the other conversation or attempt to infer its output.

The only intended difference between this prompt and the paired prompt is the condition-specific input block below. Follow it exactly; all other instructions remain identical.

## Frozen ADES sources

Use these exact source versions in both arms:

1. Canonical ADES-Muse GPT pack, pinned commit:
   https://raw.githubusercontent.com/kannaryukkei/ades-muse/93eded8e8e58a8f1d332359240b9f18e19c8449b/gpt/ADES-MUSE-GPT.md

2. ADES visual pattern library:
   https://raw.githubusercontent.com/kannaryukkei/ades-muse/93eded8e8e58a8f1d332359240b9f18e19c8449b/docs/pattern-library.md

3. ADES v2.6 Visual Contract schema:
   https://raw.githubusercontent.com/kannaryukkei/ades-muse/93eded8e8e58a8f1d332359240b9f18e19c8449b/schemas/visual-contract-v2.6.schema.json

4. Pangkas Senja v41 cross-cutting benchmark:
   https://raw.githubusercontent.com/kannaryukkei/ades-muse/93eded8e8e58a8f1d332359240b9f18e19c8449b/docs/benchmarks/pangkas-senja-v41.md

5. Shared business-reference render review:
   https://raw.githubusercontent.com/kannaryukkei/ades-muse/93eded8e8e58a8f1d332359240b9f18e19c8449b/docs/reference-intelligence/business-site-render-review-2026-12-04.md

The experiment uses a deliberate research-scope override for isolation: do not read the business-site deep-audit document or the 80-resource catalogue in either arm. The condition-specific block defines the one additional knowledge source, if any. Continue to follow the rest of the canonical ADES-Muse process, including direction, anti-default review, named patterns, v2.6 contract, build, and honest QA. This narrow override applies only to this experiment and does not change the normal ADES workflow.

## Shared visual-reference set

The operator attaches one image titled ADES Business Reference Pack — Captured 2026-12-04. It contains the exact first-viewport Playwright Chromium captures at desktop 1440×1000 and mobile 390×844 for these same three public reference routes:

1. Skip’s Mobile Bike Repair — https://www.skipsbikecompany.com/book/
2. Spoke Project — https://spokeproject.org/
3. Angry Catfish Bicycle Shop + Coffee Bar — https://www.angrycatfishbicycle.com/

Use the attached screenshot pack as the shared visual evidence. The accompanying render review is useful for provenance and caveats, not a substitute for seeing the attached screenshots. These are first-viewport captures, not full-page crawls or verified transactions. In particular, the Angry Catfish desktop first view is obstructed by promotional/privacy overlays; do not treat those overlays as design recommendations. Do not copy any reference brand, exact layout, wording, imagery, pricing or business claims. Extract only project-relevant principles, and distinguish observation from interpretation.

Do not replace a blocked or inconvenient reference in only one arm. If the screenshot is unclear, say so and mark that observation NOT VERIFIED. Do not pretend a screenshot proves a booking flow works.

Read the Pangkas Senja benchmark as a decision-history/quality reference, not a template. Its 9/10 rating is USER-PROVIDED and its visual/render QA is NOT VERIFIED in the source record. Adopt only principles that serve this brief; do not copy its identity or force decorative motion.

## Frozen project brief — Roda Pagi

**Business status:** fictional benchmark business. This is not a claim about an operating business.

**Business:** Roda Pagi, a neighbourhood bicycle workshop in Bandung, Indonesia.

**Visitor task:** understand which listed service may fit the bicycle's issue, compare the stated prices and their limitations, plan a visit, and prepare a service request.

**Primary action:** prepare a non-submitting service request for the workshop. The site must make the next step clear without implying that an appointment, quote or repair has been confirmed.

**Verified-for-this-fictional-brief facts (USER-PROVIDED benchmark facts):**

- Address: Jl. Cihampelas No. 88, Bandung, Indonesia.
- Operating hours: Monday–Saturday, 08.00–17.00.
- Closed: Sunday.
- Same-day service is available only for requests made before 10.00. Requests made after 10.00 are scheduled for the next working day.
- Service model: drop-off only. Do not imply pickup, delivery, mobile service or walk-in completion.
- Waiting area: six seats.
- Coffee: Rp15.000.
- Services and stated prices:
  - Tune-up dasar — Rp150.000.
  - Servis lengkap — Rp350.000.
  - Ganti ban dalam — Rp75.000 plus the inner tube.
  - Ganti rantai — Rp120.000 plus the chain.
  - Setting rem & gigi — Rp60.000.
  - Cuci & poles — Rp90.000.

**Commercial-data boundary:** the brief does not describe the detailed inclusions/exclusions of each service, the parts policy for services other than the two explicit replacement items, exact repair duration, technician identities, capacity beyond six waiting seats, appointment availability, payment methods, contact number, customer reviews, ratings, warranties or guarantees. Do not invent any of these. For the two replacement services, keep the stated part cost/addition explicit. For the other prices, do not imply that replacement parts are included; state that component scope is not specified and must be confirmed before work. You may explain a service using only a literal, cautious restatement of its name. Label any interpretation as an interpretation rather than a verified business fact.

**Hard constraints:**

- Use only the facts above. Do not add testimonials, star ratings, awards, staff names/photos, phone numbers, WhatsApp links, social handles, invented metrics, guarantees, new services or unverified policies.
- Do not create real external links that imply booking, payment, navigation, contact or data submission. No real messages or transactions.
- Any form is a local, non-transmitting demo. It may update a visible summary in the browser, but it must not send, store or upload data. Say clearly that no request is sent and that this is a demo.
- Do not collect unnecessary sensitive data. No identity number, home address, payment detail or image upload is needed for this pilot.
- Do not use third-party logos, scraped imagery, stock images with unclear rights or external image/font/CDN dependencies. Use original HTML/CSS/inline SVG artwork or other self-contained visuals. Do not reproduce the reference websites.
- Build one complete, self-contained Indonesian-language static page. Prefer a single index.html with embedded CSS and JavaScript. No backend, API, build system, account, paid service or API key.
- Ensure keyboard accessibility, semantic HTML, readable contrast, reduced-motion support, responsive composition and functional client-side interactions.
- No deployment, publishing, live integration or external communication.

## Work sequence and approval gates

1. Read the frozen ADES source files above and inspect the shared reference screenshots.
2. Separate observed reference evidence, interpretation and design implications. Select only patterns that exist in the canonical pattern library; name each selected pattern and its source in the Visual Contract. Do not invent a pattern and call it library-derived.
3. Choose one differentiated creative direction. State its thesis, what the generic/default direction would have been, how this direction avoids it, one signature element and one justified aesthetic risk. Do not produce several competing concepts.
4. Prepare a complete Visual Contract v2.6 and validate its structure against the pinned schema. The operator has approved this fixed brief for a non-production benchmark, but has NOT pre-approved the creative direction or contract.
5. STOP at the Visual Contract gate. Present the direction and contract for operator approval. Do not write the website until the operator replies exactly: “Approved — build exactly to this contract.”
6. After approval, implement the complete website and test the actual output. Do not stop after a plan or a design description.
7. Perform a fresh-context self-critique using the ADES critique principles. Report corrections and limitations honestly.

Do not ask the operator to repeat information already in this brief. Do not ask extra discovery questions. When a fact is absent, mark it NOT VERIFIED and design around the limitation rather than inventing it.

## Required deliverables

Return these complete files, with no omitted sections:

1. **index.html** — complete runnable static website, embedded CSS/JS, no placeholder comments or missing assets.
2. **visual-contract.json** — the actual v2.6 contract implemented by the page.
3. **run-record.md** — include the selected ChatGPT model and reasoning setting, run date/time in Asia/Jakarta, whether each reference screenshot was inspected, reference-access/tool limitations, the approved contract checkpoint, the named patterns and sources, test/review steps actually completed, and all NOT VERIFIED items.

Do not include the experimental arm name in index.html or visual-contract.json. The run record must not identify the experimental condition, prompt filename or BIZ availability. Use `condition: WITHHELD_FOR_BLIND_REVIEW`; the operator retains the condition mapping privately.

Do not claim a test, viewport, browser render, contrast check, form interaction, or reference inspection passed unless you actually performed it. Clearly separate VERIFIED, USER-PROVIDED, INFERRED and NOT VERIFIED evidence. If a required tool is unavailable, report the exact limitation and continue with the work that can honestly be completed.

The result is a controlled pilot, not a production release. Do not self-assign a quality score as a final verdict; preserve that judgment for the independent evaluation and operator.


--- BEGIN CONDITION-SPECIFIC INPUT ---

## Condition: treatment — codified BIZ knowledge enabled

In addition to all shared inputs, read the ADES Business Pattern Knowledge Bank pinned at the same Core commit:
https://raw.githubusercontent.com/kannaryukkei/ades-muse/93eded8e8e58a8f1d332359240b9f18e19c8449b/docs/reference-intelligence/business-pattern-knowledge.md

Read and apply ONLY the five rules relevant to this brief:

- **BIZ-01 — Guided service intake:** teach the visitor what observable information helps before asking for a request; do not make the visitor diagnose a technical problem. Offer an honest “not sure” route and explain what happens next. Respect this pilot’s no-upload/no-transmission boundary.
- **BIZ-02 — Service proposition → operational explanation → two actions → relevant proof:** make the service offer and drop-off model clear, distinguish the primary request action from the secondary price-exploration action, and use only relevant facts from the brief as evidence. Never invent proof metrics.
- **BIZ-08 — Contextual pricing:** keep each price attached to its service, state the explicit additional part charges, and expose unknown scope rather than implying that all parts are included.
- **BIZ-10 — Operational expectations beside the decision:** place the before-10.00 same-day cutoff, next-working-day rule, Sunday closure and drop-off-only constraint where they affect service selection or the request decision.
- **BIZ-11 — Attributable evidence instead of generic superiority claims:** use only specific, attributable facts. Do not create “best”, “trusted”, “expert”, review, rating, experience, speed or quality claims without evidence.

Translate those rules into project-specific information architecture, copy, visible interface decisions, client-side interactions and acceptance checks. Use them only where they genuinely fit. Do not copy a source website’s brand, wording, visual layout, images or claims. Do not open the business-site deep-audit or resource catalogue, and do not apply any other BIZ rules in this run.

--- END CONDITION-SPECIFIC INPUT ---
