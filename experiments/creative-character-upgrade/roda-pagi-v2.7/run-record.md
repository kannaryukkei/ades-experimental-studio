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

Revised layout snapshot at 1440×1000: 7,762px document height (2,067px / 21.0% shorter); 2,697px visit section; 618px component section; one computed sticky stage; 2,300px visit track and 760px sticky stage (1,540px actual sticky travel). The four component SVGs remain.

The earlier local screenshot pass used a same-ratio layout stand-in because this runtime's Chromium blocks local file navigation. The repository commit reuses the actual licensed 1280×853 JPEG Git blob from `examples/roda-pagi/assets/workshop.jpg`; CI browser QA must verify `naturalWidth === 1280` at 1440×1000 and 390×844 before this is treated as an image-load pass.

## Attribution

“Bike workshop - bicycle repair shop.jpg” by Alextredz, Wikimedia Commons, CC BY-SA 4.0. The file caption asks users to link to Tredz; the footer links the Commons file page, CC BY-SA 4.0 deed and Tredz. The photograph is a category-context image, not documentary evidence of Roda Pagi.

## QA boundary

The measured geometry is a local diagnostic; it is not an official Studio QA pass. The CI contract, commercial QA and computed sticky behavior QA are the release gates. Human taste review and real-device testing remain separate from automated assertions.

## Release boundary

This is a v2.7 experimental candidate, not a deployed site or a production booking backend. CI must verify the committed Wikimedia image, pin progression, geometry, mobile/reduced-motion/no-JavaScript fallbacks, and local-only draft interactions.
