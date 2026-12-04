# Creative Character Upgrade — v2.7 Candidate

**Branch:** upgrade/creative-character-rhythm-v2.7-candidate  
**Status:** R&D only. Muse Core and its frozen v2.6 contract remain untouched.

## Executable v2.7 Treatment

The actual Roda Pagi Treatment from Pilot 1 is at `experiments/creative-character-upgrade/roda-pagi-v2.7/`. It preserves the supplied seven-section Treatment and its local service-request preview while applying the v2.7 character, whitespace and motion rules.

- The hero keeps its three-line service promise and two task actions. A locally vendored, CC BY-SA 4.0 Wikimedia Commons bicycle-shop photograph provides category context; its caption, alt text and footer explicitly state that it is illustrative and not the fictional Roda Pagi premises. The original RP—01 technical SVG remains as a smaller inset.
- The service ledger, observation prompts, component drawings, local request draft, visit facts and five FAQs are retained.
- The 1,700px decorative component scroll stage and unnecessary sticky side panels are removed. The price ticker and broad reveal/hero-draw effects are not used.
- One desktop-only visit pin is kept because it reveals three decision-relevant facts. At 1440×1000 it uses a 2300px track and a 760px stage, for 1540px of intended pinned travel. Touch, mobile, reduced motion and no-JavaScript display the three chapters in normal flow.
- The original Pilot 1 baseline remains unchanged.

## Reproducible checks

`npm run qa:v27` runs both the static zero-pin contract fixture and the Treatment contract, then commercial and creative-behavior browser QA on the actual Treatment. The browser audit discovers computed sticky elements, not just markers; it checks pin entry/hold/exit, state progression, section geometry, photo delivery, mobile first-fold actions, no-JavaScript and reduced-motion fallbacks, local-draft behavior and external requests.

Pangkas Senja v41 remains a benchmark of design decisions, not a template. Its identity, copy, images, font payloads and vendor scripts are not copied.
