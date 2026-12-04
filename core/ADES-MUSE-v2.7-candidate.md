# ADES-Muse v2.7 — Character-led Creative System (Candidate)

**Status:** Experimental proposal in ADES Experimental Studio. v2.6 remains frozen and canonical in Muse Core.  
**Primary benchmark:** Pangkas Senja v41, owner-rated 9/10 (USER-PROVIDED), source-inspected; it is a benchmark, not a template.

## Objective

v2.6 can produce technically structured, responsive websites while still allowing generic visual output. v2.7 must optimize for **business-specific character, memorability, commercial usefulness and composition**—not the number of effects, sections or UI components.

The site should feel like it could only belong to this business. Visual decisions must be grounded in its offer, craft, people, product, place, audience and available assets. An attractive palette or isolated animated widget is not enough.

## 1. Character before decoration

Before implementation, establish:
- **Ownable evidence:** real details from the brief, product, service, people, craft, place or customer behavior that can carry visual identity.
- **Character system:** coherent type, color, image treatment, shapes, materials, graphic language and interaction behavior.
- **Signature:** one memorable visual idea and supporting cues that recur naturally across the page. The whole identity must not depend on one animated widget.
- **Anti-default delta:** what a generic model would make, what this direction changes and why.

Do not copy Pangkas Senja's wordmark, espresso/amber palette, exact composition, copy, photography or barbershop identity. Transfer the design judgment: service-specific art direction, crop-aware annotations, purposeful information placement, stable first paint, coherent tokens and selective motion.

## 2. Hero-first art direction

Build and critique the hero before the rest of the page. In the first viewport it must communicate what the business is, who it serves, its most valuable promise or offer, and the next action. Headline, evidence, CTA and visual must operate as one composition.

When suitable assets and rights are available, prioritize **real, business-relevant photography** over generic vector illustration. Prefer owner-provided or properly licensed images of the actual product, service, people, craft or place. Record source, rights, documentary/illustrative status, subject, crop and responsive treatment. Generated or illustrative imagery must never be presented as documentary evidence. Never reuse Pangkas Senja's embedded photos, fonts or vendor payloads; re-source and verify rights.

A photograph alone does not create character. Art-direct its composition, focal point, crop, contrast/grade, framing and relationship to typography. Annotations must identify visible evidence and stay anchored after responsive crop changes. The subject must remain legible on mobile.

If suitable photography is unavailable, disclose the limitation and design an honest alternative. Do not silently substitute generic clip-art or SVG and call the hero finished.

Required hero review: 1440px desktop and 390px mobile; mobile is independently composed; one clear focal point; a short path from headline to CTA; visible business-specific evidence; primary task visible without a long scroll; no clipped or detached image annotations.

## 3. Color composition, not color selection

A palette is a relationship system, not a list of attractive hex values. Define roles and plan their distribution across the page: base fields, contrasting fields, dominant brand field, action accent, supporting accent, text and surfaces.

Write a section-by-section color sequence before implementation. Use changes in field, value, temperature, saturation and image treatment to create emphasis and transitions. Avoid repeating the same white/cream field on every section, and avoid unrelated accents that have no role in the wider palette. Review the rendered page as a whole and measure contrast against actual backgrounds.

## 4. Section rhythm and harmonization

Plan the page as a sequence. For every section define its visitor job, visual idea, density, layout, dominant field, image/graphic role and transition to the next section.

Use controlled variation: sections should not all be card grids, but they must belong to one coherent design system. Harmonization comes from shared tokens, typography, image language, alignment logic, component behavior and recurring motifs—not by repeating the same layout.

Create an intentional rhythm of dense and quiet moments; light, dark and colored fields; editorial, photographic, data, product and interaction-led compositions; changes in scale and alignment; purposeful pauses; and decisive conversion moments.

Do not pad FAQs, repeat evidence or add sections merely to hit a count. A short resolved page is better than a long page filled with weak sections.

## 5. Whitespace must be earned

Whitespace earns its place when it creates hierarchy, focus, separation or breathing room. Large blank areas inside or between sections need a compositional reason.

Inspect full-page and in-scroll screenshots, not only the first fold. Measure section heights, content bounds, large vertical gaps and scroll-track lengths at desktop and mobile. Flag:
- sections substantially taller than their visible content requires;
- large vertical gaps without narrative or compositional purpose;
- oversized min-height, spacer or scroll track mainly used to create motion time;
- pinned stages whose content remains static during a long scroll range;
- sticky elements that hold an unchanged composition for too long.

Do not impose a universal whitespace percentage. An editorial pause can be intentional; the standard is explained, visibly earned negative space—not maximal density.

## 6. Motion is optional; purpose is mandatory

A v2.7 site may validly use zero pins, zero scrubs, zero marquees, zero tickers, zero WebGL and zero persistent motion. Remove quotas that force effects into a design that does not need them.

Keep an effect only when it improves hierarchy, explains state, supports a task or creates a meaningful reveal that a static composition cannot achieve as well. Ask: would the visitor lose useful information or experience if this effect were removed? If not, remove it.

For each retained pin/scrub declare its visitor-facing purpose, state progression, trigger, start/end conditions, desktop behavior, mobile alternative, reduced-motion fallback and measured scroll distance in pixels and viewport-heights. Verify entry, held position, exit, resize and the surrounding scroll journey. A long track must show meaningful progression; it must not hold static content just to consume scroll distance.

**Marker integrity:** every actual main-content sticky/pinned stage must be marked data-pin; every scrubbed element data-scrub; every horizontal section data-horizontal. CSS position: sticky is still a pin for review. An unmarked sticky stage is an audit defect because marker-only QA can miss it. Browser QA must discover computed sticky behavior, not trust markers alone.

Body content is visible by default. Never hide already-visible content before scroll triggers. Respect prefers-reduced-motion, touch input and no-JavaScript fallbacks. Native scrolling is the default; Lenis is conditional.

## 7. Versioned v2.7 contract and validator

Build a new versioned v2.7 schema and validator before treating this as an executable contract. Preserve sound v2.6 checks while removing only quota-driven requirements:
- hero handoff can be static proof/offer content or absent; marquee/ticker is optional;
- persistent motion can be explicitly none;
- motion-pattern lists can be empty; no mandatory scrub or pin;
- interaction and spring lists can be empty when no such motion is used;
- a static signature must be represented honestly and not declared as an animated effect;
- when pins/scrubs/horizontal motion are used, continuity, accessibility, reduced-motion, resize and overflow gates remain strict;
- a zero-pin contract passes only when the rendered page has no meaningful sticky/pinned main-content stage;
- QA detects computed CSS sticky stages even when they are missing data-pin.

The v2.7 contract must encode business-specific character, signature system, hero asset source/rights/crop/role/evidence, a section-rhythm and color-sequence map, whitespace/section-geometry review, and the measured scroll range/purpose of every retained pin.

Do not modify or weaken v2.6 schema, validator or fixtures. Existing v2.6 projects retain their original requirements and tests.

## 8. Release evidence

Evidence must include hero screenshots at 1440px and 390px; full-page and scroll-sequence screenshots for retained motion; rendered palette and contrast evidence; section-geometry and blank-gap report; declared-vs-actual sticky audit; no-JS, reduced-motion, touch/mobile and resize checks; fresh-context creative critique identifying what is ownable, generic, excessive and missing; and honest limitations for assets, rights, business facts and untested behavior.

Automated checks are evidence, not a replacement for taste. The operator remains the final judge of character and commercial feel.
