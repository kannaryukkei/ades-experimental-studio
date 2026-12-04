# Roda Pagi — Pilot 1 Treatment / Baseline Audit

**Date:** 2026-12-04  
**Inputs:** User-supplied ADES TREATMENT.zip and ADES BASELINE.zip.  
**Method:** Chromium at 1440×1000 with normal motion; earlier responsive sweep at 320, 390, 768, 1024, 1280, 1440 and 1920. Local investigation used page.set_content(), not the official ADES validator/commercial QA. These are diagnostic measurements, not an ADES QA pass.

## Summary

Treatment is the better foundation, but it remains visually plain in character terms and has excess scroll choreography. It is 9,829px tall at 1440×1000, versus 7,675px baseline (+2,154px / 28.1%). Neither output contains any img element. Treatment has five inline SVG illustrations; baseline has ten. The Treatment archive contains Index.html (uppercase I), while its run record names index.html; normalize the case before Linux CI/deployment.

## Sticky and scroll-track findings

### Visit chapter — retain only after shortening

- Section #visit: 3,397px.
- .visit-scroll: 3,000px.
- .visit-pin: 760px, CSS sticky and marked data-pin.
- The chapter progresses through three meaningful information states: hours, same-day cutoff, and drop-off-only service.
- This is the stronger of the two sticky ideas because the progression reveals actual visitor-relevant information. But three simple facts should not automatically demand a 3,000px desktop scroll track. Shorten the track and preserve clear transitions; check mobile behavior separately.

### Component showcase — remove the pin

- Section #components: 1,940px.
- .components-scroll: 1,700px.
- .components-stage: 1,000px and CSS sticky.
- .components-content: about 452px tall; all four cards are visible together.
- Scrolling mainly moves decorative line/background elements; the cards do not reveal meaningful sequential content.
- Defect: .components-stage has no data-pin marker. Current marker-based audit sees the visit pin but can miss this second sticky stage.
- Recommended correction: remove the sticky/scroll track and use a normal, well-composed static section. Keep only a restrained non-scroll interaction if it adds real value.

## Character and imagery

Treatment's graphite/lime/cobalt palette and mobile hierarchy are stronger than baseline. However, the hero illustration is a technical SVG bicycle diagram, not photography; neither treatment nor baseline tests the desired real-image direction. Insertion of an arbitrary stock image would not fix the gap. The hero needs a business-specific visual thesis and properly licensed photography showing the service/product/craft, with deliberate crop, contrast and type relationship.

## QA limits

- Both outputs previously showed no horizontal overflow in the 320–1920 sweep and no load-time JS errors.
- Official ADES v2.6 contract validation, qa-site and qa-commercial were not run on these uploaded outputs.
- Real devices, assistive technology, screen-reader behavior, asset rights and production transactions remain unverified.
- The visit pin should not be discarded automatically; its information progression is useful. The component showcase pin appears decorative and unnecessary.
