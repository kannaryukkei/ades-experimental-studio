# Roda Pagi — Treatment v2.7 creative rework

**Status:** Reworked candidate in ADES Experimental Studio; awaiting CI and fresh operator visual acceptance. PR #14 remains draft, unmerged and undeployed. Muse Core and frozen v2.6 are unchanged.

## Rejection addressed

The previous v2.7 page passed its automated engineering checks but was rejected for weak commercial character, repetitive section composition, unearned whitespace, insufficient interaction and responsive quality. This pass treats that as a creative-direction failure, not a spacing-only correction.

## Creative direction

**Roda Pagi / Service Field Notes** turns the fictional workshop into a practical, tactile field guide: warm paper, workshop forest green, signal orange and yellow, editorial serif headlines, mono utility labels, illustrated component indexing and cropped workshop photography. This identity is original to the bicycle-service context. It does not borrow Pangkas Senja’s visual identity, brand assets, exact layout or vendor code.

The signature combines the photo-led hero, RP—01 wheel index, two crop-grounded annotations and recurring field-note numbering. Distinct page fields and layouts alternate between: immersive photo hero, observation tabs, dark price ledger, yellow visit-planning chapter with a tinted category-photo field, component atlas, request worksheet and quiet FAQ/closing band.

## Customer journey and interactions

- The hero explains the service proposition and exposes both the main draft action and price ledger.
- Observation tabs (heard / felt / seen) provide non-diagnostic prompts and insert sample wording into the local draft.
- The six-row price ledger preserves all prices and extra-part caveats. Selecting a service preselects the corresponding form field and moves to the draft builder.
- The visit chapter uses one short desktop sticky progression (112vh track; 557px measured travel at 1440×1000) over a restrained tinted category-photo field for opening hours, the 10.00 same-day cutoff and drop-off-only model. Touch, narrow layouts, reduced motion and no-JavaScript show every fact in normal flow.
- The four original SVG component drawings become keyboard-operable choices with a linked explanatory panel.
- The request builder creates a local preview only. No request is transmitted, saved, or confirmed.
- Five native FAQ disclosures remain.
- Smooth scrolling uses native CSS anchor scrolling plus a small first-party fine-pointer wheel-easing enhancement. Touch and reduced-motion remain native; no Lenis or third-party dependency is loaded.

## Content and evidence boundaries

All original factual content is retained: fictional Jl. Cihampelas No. 88, Bandung; Monday–Saturday 08.00–17.00, Sunday closed; same-day request cutoff 10.00; drop-off only; six waiting seats and coffee Rp15.000; six service price rows and their extra-part/unknown-scope notes. These remain clearly fictional and are not represented as verified real-world business facts.

The locally bundled photograph is “Bike workshop - bicycle repair shop.jpg” by Alextredz, Wikimedia Commons, CC BY-SA 4.0. It is illustrative category imagery, explicitly not the Roda Pagi premises. The footer links the Commons source, license and requested Tredz credit. Existing inline SVG bicycle illustrations are retained.

## Local browser diagnostics

Chromium `page.set_content` diagnostic exercised 1440×1000, 390×844, 320×800 and 768×1024; normal and reduced-motion preferences; plus no-JavaScript mobile fallback. The photo loaded at naturalWidth 1280, document width matched viewport in all recorded contexts, and there were no page errors. Service selection, observation insertion, component selection, local preview and annotation toggle were exercised. Fine-pointer wheel easing interpolated a 650px wheel request to 648px after 700ms; reduced-motion applied the immediate native scroll behavior. At 320px, the hero photo band is shortened to keep the evidence rail within the 800px viewport; the final diagnostics include this exact breakpoint. Image callouts now calculate their positions from natural-image coordinates and the rendered object-fit crop on load/resize. The dark price-ledger “not sure” action has a dedicated high-contrast treatment.

These are local browser diagnostics—not GitHub CI results, a real-device certification, conversion data or an operator 8/10 score. The new direction remains subject to fresh visual review.