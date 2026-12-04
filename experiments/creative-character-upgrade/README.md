# Creative Character Upgrade — v2.7 Candidate

**Branch:** upgrade/creative-character-rhythm-v2.7-candidate  
**Base:** Studio main 3391384efdf9ce210f72347a2fc71e13b9fb0a41  
**Role:** R&D only. Muse Core remains production authority.

## Why this branch exists

Pilot 1 showed the BIZ treatment is a stronger starting point than baseline, but it can still look generic and over-choreographed. It has no real photography, and its color composition, page rhythm, harmony and whitespace need improvement.

The owner has decided not to spend more file-upload quota on repeat matched pilots. The next value is to improve the creative engine, guided by the strongest existing output benchmark.

## Primary source: Pangkas Senja v41

The owner-supplied Pangkas Senja Hero v41.html is already present in the user's Library; do not ask for another upload. Its extracted benchmark is in docs/benchmarks/pangkas-senja-v41.md.

Transfer the decisions, not the brand:
- make the hero a specific composition grounded in service/craft evidence; crop-aware annotations must remain attached to what they identify;
- give price, proof and booking information distinct roles rather than repeating them in a ticker;
- keep content visible by default; broad reveals and the price marquee were removed after they damaged readability/stability;
- prefer stable first paint over late entrance tweens;
- use motion selectively; recompose horizontal galleries for mobile instead of forcing desktop interaction onto touch;
- use common tokens to harmonize without flattening every section into the same layout.

Do not copy the original wordmark, palette, content, image/font/vendor bytes. The source business details are fictional demo facts; its assets have provenance/licensing of their own.

## Treatment 1 findings

See experiments/creative-character-upgrade/treatment-1-audit.md. The key defect: the four-card component showcase has a 1,700px sticky scroll track and a static 1,000px sticky stage, but it is not marked data-pin. Existing marker-driven QA misses it. The visit sticky has a genuine three-state information purpose, but its 3,000px track should be shortened and tested. The Treatment's page is 9,829px tall vs 7,675px baseline at 1440×1000; neither has any img element.

## Immediate engineering continuation

1. Implement the new v2.7 JSON Schema and validator from core/ADES-MUSE-v2.7-candidate.md.
2. Add browser QA that discovers computed sticky elements and audits pin markers, scroll-track range and major section gaps.
3. Add a no-pin/no-marquee fixture proving a fully valid v2.7 site does not invent motion.
4. Keep all v2.3–v2.6 checks and fixtures unchanged and green.
5. Rebuild the Treatment direction with a real, rights-cleared, business-relevant photo asset and an intentional page-wide color/section sequence. Remove the nonfunctional component pin; retain/shorten the visit progression only if it remains useful.
6. Run Studio CI, inspect rendered evidence, then request the owner's visual judgment.

Do not add more planning layers instead of implementing the schema, validator and browser audit. No changes to Muse Core, no deploy, no paid APIs, no copying Pangkas assets, no history rewrite.
