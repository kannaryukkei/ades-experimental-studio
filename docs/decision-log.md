# ADES v3 Decision Log

## 2026-12-04 — Establish an isolated, agent-agnostic v3 foundation

- **Decision:** Use this repository as the experimental v3 home and keep the existing proven v2/Muse system untouched.
- **Implementation:** Create foundation work on branch ades-v3-foundation, not on main.
- **Reason:** Preserve the successful legacy workflow while enabling independent architecture experiments.
- **Principles:** One repository source of truth; agent adapters are thin; agent executes approved commands and QA when capable; human retains brief, Visual Contract, sensitive-operation, and release approvals.
- **Status:** Scaffold committed on feature branch; Codex/Cursor/Antigravity runtime compatibility remains NOT VERIFIED.

## 2026-12-04 — Import ADES-Muse v2.6 engine snapshot

- **Decision:** Use private kannaryukkei/ades-muse main at a96676632e8617fcd525e3728c576a0f176d1a59 as the authoritative migration source.
- **Imported:** canonical workflow and playbook, design/reference guidance, repository library and verdict history, all 28 pattern JSON records, v2.3–v2.6 schemas, validators, QA/reference scripts, test files, and text fixtures.
- **Adapted:** v3 root instructions permit the agent to execute safe approved commands directly; source brief, Visual Contract, and release approval gates remain.
- **Binary progress:** four original Roda Pagi JPEGs and seven v2.5 motion-demo vendor modules imported; 54 of 56 pattern render PNGs imported unchanged. Two large no-two-sections-share-layout PNGs remain outstanding because the current transfer interface fails on their multi-megabyte payloads.
- **Validation:** GitHub Actions run 47228858366 passed at commit 845c8754d8ca9c02097c1672fa62a939d4e6c2fc: npm ci, 199/199 tests, v2.3 322/322, v2.4 361/361, v2.5 400/400, v2.6 429/429, and rendered v2.6 commercial QA 28/28. This passing run predates the later binary-only import; a rerun is in progress.
- **Test adaptation:** test/measure-v24.test.mjs now asserts that the measured column balance remains below the contract threshold of 0.45 instead of hard-coding a browser-specific 0.14 measurement. The test still requires the summary-order regression to fail.
- **Safety:** original ades-muse repository and v3 main branch remain untouched; no PR or merge created.


## 2026-12-04 — Add Pangkas Senja v41 as a cross-cutting quality benchmark

- **Decision:** Treat the operator-supplied Pangkas Senja v41 HTML as a Tier 0 quality/judgement benchmark, not as a reusable site template or one of the 20 external live references.
- **Owner rating:** 9/10, USER-PROVIDED. Source inspection only; browser render, responsive, accessibility, performance and interaction QA are NOT VERIFIED in this integration run.
- **Extracted lessons:** distinctive annotated service hero (candidate pending render evidence); service/price/booking information continuity; cross-section booking preselection; desktop-only pinned gallery with a measured last-item endpoint and static mobile fallback; motion restraint and first-paint stability.
- **Pattern guidance changes proposed upstream:** marquee, Lenis and OGL are conditional rather than default; SplitText belongs on a short secondary heading, not the hero H1; FAQ count follows real objections; booking/gallery patterns include the benchmark's boundary and responsive behavior.
- **Compatibility:** the imported/frozen v2.6 workflow, schema and validator remain unchanged. The benchmark exposes a v2.6 mismatch (marquee/ticker requirements and pin budget); any relaxation must be designed and tested in a new schema version, not bypassed.
- **Reuse boundary:** no Pangkas Senja HTML, brand identity, fictional business facts, photo/font bytes or vendored runtime files are copied. Only extracted design principles are tracked.
- **Status:** benchmark and workflow integration proposed on a feature branch; merge and rendered benchmark verification remain pending.


## 2026-12-04 — Archive unverified designer-resource name index

- **Decision:** remove the 80-resource TikTok name-only appendix from the active `docs/reference-library.md` and preserve the original appendix under `archive/reference-research/`.
- **Reason:** it contains no canonical URLs, descriptions, licences, maintenance/version evidence, or per-resource STEAL/AVOID/BAN; it duplicates discovery territory already represented by the curated repo/tooling index.
- **Retained:** all 20 business-site text research records. Their scope is clarified as offer/pricing/copy/positioning/trust observations only; they are not rendered visual evidence or measured patterns.
- **Safety:** no entry is deleted from Git history; no unverified resource is promoted to a recommendation. Future promotion requires an actual project need and independent source/provenance verification.


## 2026-12-04 — Promote the 80 resources and 20 business sites into structured reference intelligence

- **Decision:** mirror Core's 80-entry resource catalogue and 20-site commercial deep audit into Studio as working research references. The original index archive is retained unchanged.
- **Classification:** 80 entries each receive an evidence status, disposition, practical ADES use, limits, licence/terms note and action. The catalogue is a reference index, not 80 mandatory dependencies. Redirected, ambiguous, retired or inaccessible services stay HOLD/REPLACED/RETIRED.
- **Business sites:** each of the 20 receives a dated current-source assessment, corrections to the 2026-12-01 text notes, reusable commercial/content/IA lessons and explicit transaction/render limitations. They do not enter the measured visual pattern set without real rendered evidence.
- **Workflow:** Stage B and README now require separation of rendered visual references, text/DOM commercial research, and tool/product/licence evidence.
- **Status:** mirrored on this PR branch; rendered verification of the 20 sites remains NOT VERIFIED.


## 2026-12-04 — Inspect 20 business-reference first viewports

- **Evidence:** Studio capture workflow `47292128652` produced 37 usable viewport pages from 40 requested (18 sites usable at both widths; Campfire desktop only, Cloudflare challenge on mobile; Estéban blocked at both widths).
- **Review:** `docs/reference-intelligence/business-site-render-review-2026-12-04.md` records first-viewport observations for all 20 sites, overlay/interstitial state, actual screenshot paths, mobile behavior and candidate lessons.
- **Confirmed issue:** Dellarocco’s 390px view visibly clips the hero title and controls and the DOM reports horizontal overflow.
- **Unconfirmed issue:** Oasi reports DOM horizontal overflow at 390px, but the screenshot does not show the cause; keep as a signal until the offending element is identified.
- **Pattern disposition:** Skip’s guided intake, Spoke’s type-led service hero, The Sill’s customer-language product matching, Poilâne’s product-price rail, Flour’s category-first menu, and destination/visit heroes are candidates for deeper source and interaction review—not automatically promoted patterns.
- **Limitations:** no transactions, booking or checkout; no keyboard/accessibility audit; cookie/newsletter overlays are captured states; Cloudflare-blocked pages remain NOT_VERIFIED.

- Machine-readable per-site evidence is available at `docs/reference-intelligence/business-site-evidence-index.json` (SITE-01…SITE-20); every pattern remains candidate-only until deeper verification.


## 2026-12-04 — Add 14 reusable business-design rules

- Mirrored Core's structured BIZ-01…BIZ-14 knowledge bank into Studio.
- Rules derive from the 20-site commercial/text research and 37/40 usable first-viewport captures.
- Each rule has source references, confidence boundary, use/avoid conditions, implementation guidance, acceptance tests, NOT VERIFIED limitations and an explicit do-not-copy boundary.
- Rules are reference intelligence only; they are not canonical measured pattern records or evidence of conversion uplift.
