# Roda Pagi — Treatment v2.7 candidate

**Status:** Experimental Studio candidate only. Muse Core and v2.6 remain unchanged.

## Source and scope

- Source HTML: the operator-supplied ADES TREATMENT archive (`Index.html`, `visual-contract.json`, `run-record.md`).
- Brief: fictional bicycle workshop in Bandung; no real address verification, contact channel, staff identities, availability source, booking backend or transaction is claimed.
- All seven original content sections remain: symptom observation, service ledger, visit planning, component references, local draft builder and FAQs.
- The hero retains the original RP—01 inline-SVG bicycle system index. It is paired with a local Wikimedia Commons licensed context photograph. The Commons source describes a different bicycle shop; it is clearly captioned as illustrative and is never presented as Roda Pagi's premises.

## v2.7 changes

- Replaced the purely technical SVG-only hero with a 52/48 editorial composition: the original promise and two actions remain prominent; a licensed bicycle-shop image provides category context; the original RP—01 SVG remains a compact inset.
- Mobile order is independently composed: identity and service status, H1 and lead, both actions, factual evidence, then the photo/index visual. The first action remains in the first 390×844 viewport.
- Removed the component showcase's 1,700px scroll track and sticky stage; the four original SVG references remain together in a normal gallery.
- Removed sticky positioning from the observation, request-preview and FAQ asides.
- Removed the price ticker, component scrub rails, hero line-draw and preview pop animation. Content is visible at rest.
- Retained one desktop-only three-state visit planner for opening hours, the 10.00 cutoff and drop-off-only policy. Mobile, touch and reduced-motion users see the three facts in normal flow.
- Updated the progression range calculation to use the actual sticky travel: 2,300px track minus 760px stage = 1,540px at 1440×1000.
- Kept the request builder as a local-only draft preview. It sends, uploads and stores nothing; no contact or booking is implied.

## Before/after measurements

Original Treatment at 1440×1000: 9,829px document height; 3,397px visit chapter; 1,940px component section; five computed sticky stages across the page. The original visit stage used a 3,000px track. The component stage held static content while decorative rails moved.

Final v2.7 Chromium evidence from GitHub Actions run **47358967851 (SUCCESS, 2026-12-04)**:

- Desktop 1440×1000: 8,016px document height (1,813px / 18.4% shorter than the original Treatment); 2,697px visit chapter; 619px component section; exactly one computed main-content sticky stage.
- The visit pin uses a 2,300px track and 760px stage (1,540px intended travel). Browser sampling observed entry, hold (12 held samples) and exit; all three fact states appeared; the following content had a maximum measured step jump of 0px.
- Desktop reduced-motion and both mobile 390×844 contexts: zero active sticky stages; all three visit facts remain in normal flow.
- Mobile 390×844: 9,042px document height; observation section 1,253px against its 1,260px limit; all seven section heights and unexplained-gap limits pass. Document overflow is 0px.
- The actual committed Wikimedia JPEG loads at naturalWidth 1280 in both desktop and mobile Chromium renders. The caption, alt text, linked Commons source, CC BY-SA 4.0 deed and Tredz attribution all pass.
- Commercial browser QA: **72/72 checks passed** (desktop, mobile and no-JavaScript), including the request-preview interactions, all six service prices, four component illustrations, five FAQs and no third-party requests.
- The static zero-pin/no-marquee fixture, Roda Pagi v2.7 contract, v2.3–v2.6 gates, v2.6 responsive and commercial QA, paired reference-intelligence benchmark, and baseline/Treatment rendering also passed.

The original baseline and Muse Core/v2.6 files are unchanged. These are repeatable browser/contract checks, not a conversion-lift claim or real-device/production transaction certification.

## Attribution

“Bike workshop - bicycle repair shop.jpg” by Alextredz, Wikimedia Commons, CC BY-SA 4.0. The file caption asks users to link to Tredz; the footer links the Commons file page, CC BY-SA 4.0 deed and Tredz. The photograph is a category-context image, not documentary evidence of Roda Pagi.

## QA boundary

The measured geometry is a local diagnostic; it is not an official Studio QA pass. The CI contract, commercial QA and computed sticky behavior QA are the release gates. Human taste review and real-device testing remain separate from automated assertions.

## Release boundary

This is a v2.7 experimental candidate, not a deployed site or a production booking backend. CI must verify the committed Wikimedia image, pin progression, geometry, mobile/reduced-motion/no-JavaScript fallbacks, and local-only draft interactions.
