## 1.14.184-full-cv-two-pages

- EXPORT-FULL-CV-001 (Gabriel 2027-01-01, a full CV in the Elma structure, "must keep 2 pages"). New optional payload fields: `roles[].intro` (ROLE-INTRO-001, one bold line under the role line), `style.tableRowPad` (px, default 130 DXA) and `items[].imgScale` (0.6 - 1, the cycle picture), the last two set by the client's page fit (FIT-TWO-PAGES-001).
- PROOF-POINTS-FIGURES-001: the sidebar block `proof_points` prints a large figure with a small caption under it, as in the preview.
- PDF-HEAD-FONT-001: `/generate-pdf` sets headings in Arial. The converter has no Segoe UI and used Noto Serif, wider and taller, which pushed page 1 over. The .docx keeps the package font.
- EDU-SECOND-DEGREE-001: the duplicate check reads the whole degree line ("B.Sc. i fysik" used to remove "B.Sc. i økonomi" from the same school).
- DATE-PRESENT-LAST-YEAR-001: a role that started last year keeps "present" too.

## 1.14.174-appline-edit

- APPLINE-EDIT-001 (owner 2026-07-29 "allow editing of the slogan and of the application line in the preview"): the cover-letter APPLICATION LINE is editable inline in the preview now, over the standalone `antcv:clAppLine` override, and the client forwards it as `meta.app_line`. The worker prefers that override and SHORT-CIRCUITS its own composition instead of being overwritten by it — the first cut cleared `__role` but left `__company`, so the `if (__role || __company)` branch recomposed "Application for … at <company>" straight over the owner's text. Now the whole composition block is gated on `!__alText`. An absent `meta.app_line` leaves every existing document byte-identical (PWA 1.51.3982-inline-edit-appline).

## 1.14.179-pub-title-year

- PUB-TITLE-YEAR-001 (owner 2026-12-24): publications export as "Title - Year" and the preview matches. The citation is split at a spaced dash, hyphen included (the PWA stores " - ", so the full chain was exported in bold italic), never at a colon (it cut "Crosstalk: a lens study" to "Crosstalk"). `pubs` / `publications` / `richPub` sections are recognised by id, so Spanish and Chinese headings follow the rule. research-formal keeps the full citation.

## 1.14.178-letter-diagram

- LETTER-DIAGRAM-001 (owner 2026-11-25 "always add some impressive workflow / architecture idea related to something I will do for the company"): a rich_block row whose lead is "Workflow: <name>" / "Architecture: <name>" / "Loop: <name>" (da / es / zh leads too, or an explicit `dg`) and whose body is 3-6 arrow-separated steps is drawn as a native Word table: tinted boxes with an accent top rule and arrow cells (flow, loop) or stacked bands (layers, and any diagram in the sidebar). Fixed layout, row that cannot split, keepNext through the note. `parseLetterDiagram` is a copy of `pwa/antcv-letter-diagram.js` `parse()` (held equal by `pwa/test/unit/letter-diagram.test.mjs`). Prose with arrows, two steps and a section with `noDiagram: true` (the user's kill switch) print as before. Test: `test/diag-letter-diagram.mjs`.

## 1.14.173-hdr-type-ctrl

- HDR-TYPE-CONTROLS-001 (owner 2026-07-29): the Font sizes (pt) panel now drives SIZE **and LETTER SPACING** for the five identity lines on both documents, and the worker honours every value. New `font_sizes` keys: `applicationSize`, `sloganSize` (sizes, pt) and `nameTrack`, `specTrack`, `applicationTrack`, `contactTrack`, `sloganTrack` (letter-spacing DELTAS, pt, 0.05 steps). 0.05pt is exactly one twentieth of a point = the DOCX `w:spacing` unit, so a panel step maps onto Word character spacing losslessly. What changed: the CL slogan run was hard-pinned at 11pt / `characterSpacing` 20 and the CL application line at 10.5pt / 4 — both now read the payload; the header name / specialisation / contact runs add the track delta on top of whatever tracking that package already used (copenhagen .14em name fit, spec 11, contact -2 with `w:w=73`, bridge -10, legacy none). `__cphNameFit` adds the name delta to its fitted track so the measured copenhagen fit cannot outrank an explicit owner choice. DELTA semantics: a payload with no track keys, or all-zero tracks, is byte-identical to 1.14.172. Test: `diag-hdr-type-controls.mjs` (12 checks incl. the zero-delta inertness proof).

## 1.14.160-edu-row-cjlr-export

- EDU-ROW-CJLR-EXPORT-001 (owner 2026-07-15): per-row EDUCATION / RECOMMENDATIONS CJLR now EXPORTS, matching the preview shipped in PWA 1.51.1424-edu-row-cjlr. The preview + education editor write antcvItemAlignment[sid]["items.N.deg"] (+ "items.N"), N = the ORIGINAL s.items index; renderEducation now resolves each row's paragraph alignment via paraAlignPath(s, "items.N.deg") ?? paraAlignPath(s, "items.N") (recovering the original index with s.items.indexOf(it), since the visible/dedup filter drops it). NO __group__ fallback: the preview's education render (__eRA) ignores __group__ and item-align never applies it to non-group-head rows, so __group__ must not move education rows on export either (consistent with GROUP-CJLR-SCOPE-001, 1.14.158). Default = docx LEFT = preview default. Byte-identical for any doc with no per-row education override AND no __group__ (the removed groupCjlr term was undefined then). The CONT. continuation heading is unchanged (still honours groupCjlr as a heading). Test: diag-cjlr-edu-export.mjs asserts a per-row override moves that education row and leaves the others at left, and that __group__ does NOT move education rows.

## 1.14.159-bullet-left-parity

- PREVIEW-BULLET-PARITY-001 (owner 2026-07-15): experience role BULLETS now default to LEFT in the export (was JUSTIFIED), matching the preview. Experience is a grouped rich_block (each role line is a group head), so the preview resolves role bullets via __rowAlign(isGrp=false, __hasGrp=true) -> "left" (verified live on antcv.pages.dev: roles.N.bullets.M compute textAlign:left). renderExperience bAlign now falls back to AlignmentType.LEFT instead of undefined (which bulletParagraphRich turned into JUSTIFIED). A per-bullet CJLR override still wins; __group__ still never touches bullets (GROUP-CJLR-SCOPE-001). Role LINE default stays space-between in BOTH export and preview (the preview's center-by-default role heading is a preview bug being fixed separately in the PWA, per owner). Test: diag-cjlr-group-role-export.mjs asserts role bullet default = left.

## 1.14.158-group-cjlr-scope

- GROUP-CJLR-SCOPE-001 (owner 2026-07-15): the __group__ ("Groups" / align-all-groups) control now aligns GROUP HEADS ONLY in the export, not content rows — closing the residual parity gap noted at 1.14.156. The preview __rowAlign (app.src.js) resolves content-row align as `isGrp ? __al.__group__ : void 0` so __group__ never touches body rows; the worker's renderRichBlock content-row align and renderExperience bullet align still fell back to __group__ (groupCjlr / paraAlign(s,null)), so setting the Groups control to e.g. right also right-aligned every rich_block content row + role bullet in the export while the preview kept them at their default. Removed the __group__ fallback from both content paths (group HEADS + role LINES still honour __group__ via their own galign/roleAlign). Byte-identical when __group__ is absent (the removed term was undefined then); when set, content rows now stay at their default (grouped rich_block -> left, non-grouped -> justify, role bullets -> justify) exactly as the preview. Test: diag-cjlr-group-role-export.mjs adds a scope block (group head + role line move; content row + role bullet do NOT).

## 1.14.157-underrole-all

- UNDER-ROLE-RULE-ALL-001 (owner 2026-07-15): the under-role horizontal rule (teal, thin) now renders under EVERY experience role in the export, not only editor-restyled roles. The preview (chimera app.src.js + adapter renderRoleHead) has always drawn it under every role; the worker export gated it on role.roleLineStyle (__rls) since 1.14.156's Stage-3 work, so exported PDFs/DOCX had NO line under plain role headings while the on-screen preview did. This closes that preview/export parity gap. renderExperience now emits the paragraph bottom border for any role unless role.roleLineHr === false; a restyled role uses its seg-0 (title) colour, every other role uses style.mainHeadColor. This DOES change untouched exports (adds the rule) — that is the intent (export == preview). Test: diag-cjlr-group-role-export.mjs now asserts a plain role (no roleLineStyle) carries the under-role border, and a role with roleLineHr:false does not.

## 1.14.156-cjlr-export-parity

- CJLR EXPORT PARITY (owner 2026-07-14/15): mirror the PWA-preview-only CJLR fixes shipped 1.51.1184->1.51.1225 into the worker export so DOCX/PDF matches the on-screen preview. Four items:
  - **GROUP-HEAD-JUSTIFY-001** - a PLAIN rich_block group heading (renderRichBlock grp branch, no seg[], e.g. TOOLS & METHODS "Methods") now resolves a group justify alignment to LEFT (a single-line heading can't spread), mirroring the preview render + antcv-item-align.js. The seg-branch role-line justify = space-between is untouched. Absent align -> default CENTER, so untouched group heads are byte-identical.
  - **FOCUS-TABLE-LEFTCOL-JUSTIFY-001** - the focus-area (core_comp) 2-column table's LEFT ("[Focus]") column now defaults to JUSTIFIED (was LEFT); the right column already did. Mirrors app.src.js left-td textAlign:"justify". Short single-line labels still render left; only a wrapped label spreads.
  - **GROUP-CJLR-ROLES-001** - renderExperience role line now honours the group/per-role align (roles.R.title / roles.R / __group__): justify (= default/absent) keeps the space-between (role+company left, years tab-right) layout; left/center/right group the WHOLE line to that side with the year travelling inline (no right-tab pin). Absent align -> byte-identical to the pre-CJLR export. RTL segment reversal stays deferred in BOTH preview and worker (kept at parity).
  - **HEADLINE-LOC-PREVIEW-001 (confirm)** - the loc-keyed section-headline alignment ({topbar,sidebar,main}, forwarded by antcv-docx-client.js as headline_align) was already applied per-loc by headingParagraph (ctx.headlineAlign, HEADLINE-ALIGN-EXPORT-PARITY); verified, no change needed.
- Also ships the earlier worker-side-but-never-deployed items in this area: per-segment role-line style (role.roleLineStyle) + under-role rule (role.roleLineHr) in renderExperience, the general rich_block group seg[]/hr model + role-line space-between in renderRichBlock, and grpKeep (user-made childless groups stay visible). All are additive/byte-identical when the relevant field is absent (no current payload carries them). Locked by test/diag-cjlr-group-role-export.mjs.

## 1.14.155-slogan-brand-color

- SLOGAN-BRAND-COLOR-001 (owner 2026-07-14): the cover-letter SLOGAN run now follows the BRAND slogan colour instead of the hardcoded package teal, matching the preview (which colours the slogan via `var(--brand-slogan-color, <teal>)` set on the paper wrapper from the fitted brand, PWA 1.51.729). The client (antcv-docx-client.js, PWA 1.51.1304-slogan-brand-color) forwards `meta.slogan_color` from `antcv:brandV2` slots.sloganColor — the SAME source the preview reads — gated by the same `window.__antcvBrandFit` flag; it is OMITTED when no brand is active so the worker keeps its teal. The worker's CL slogan TextRun now renders `meta.slogan_color ? sloganColorOnWhite(meta.slogan_color, style.mainHeadColor) : style.mainHeadColor`. ACCESSIBILITY / CONTRAST-GUARD (STANDING owner rule, TABLE-HEADER-INK-001 pattern): the slogan is coloured text on the WHITE page, so a new `sloganColorOnWhite(hex, fallback)` helper (near readableInk) DARKENS the colour (hue kept) until it clears ~3:1 luminance contrast against white — a colour token never ships unreadable. Defence-in-depth: the client applies the identical guard before forwarding, the worker re-guards on render. Byte-identical for any doc with no `meta.slogan_color` (the field is inert-when-absent). Test: diag-cl-slogan-brand-color.mjs (brand colour renders as-is / absent -> package default teal / too-light `FFDD00` darkened `AB9400` to 3.01:1).

## 1.14.154-role-split-cont

- ROLE-SPLIT-CONT-001 (owner 2026-07-13, OPEN_REGISTER row 87d): a SINGLE multi-bullet experience role that overflows one page in the CloudConvert/LibreOffice render stranded its tail bullets on the continuation page with NO "(CONT.)" section header. COMPLEMENTS 1.14.153-role-keep-whole: that change strengthened the keepNext/keepLines chain so a role that FITS one page moves wholesale to the next page instead of splitting (the common case); this change handles the pathological case where a role is TALLER than any single page and MUST break — the client forwards the crossing bullet via role.bullet_pages and the worker stamps the CONT header at that boundary. Diagnosed against the REAL converter (POST /generate → POST /diag/convert-docx, worker 1.14.152, CloudConvert): a 22-bullet role put bullets 1-13 under "PROFESSIONAL EXPERIENCE" on page 1 and bullets 14-22 headerless on page 2 (no content lost — purely a missing header). Root cause: renderExperience only stamps "(CONT.)" on WHOLE-role page increments (role.page), never mid-role, and the two-column splitter only sees TOP-LEVEL __antcvPB markers, so an in-cell overflow is invisible to it. The client measurer (antcv-auto-pagebreak-block-001.js) treats a role as an ATOMIC block and, per its own comment, LEAVES a role taller than a page unbroken. Fix (worker half): renderSection now honours a per-BULLET page map `role.bullet_pages` { bulletIndex: page } — mirroring the proven table row_pages / list _page split — by expanding an over-long role into a head role + one continuation role per page boundary (continuation roles carry an absolute role.page and cleared title/company/years, so the existing experience chunker turns each into a top-level "(CONT.)" segment under which only the remaining bullets render). SAFE-BY-CONSTRUCTION: inert unless the client forwards bullet_pages — no current payload has this field, so every existing document renders byte-identically. The worker deliberately does NOT guess a split index (it has no height model and no knowledge of page-1 fill; a guessed break risks a stranded head-overflow or an extra/blank page in this PDF-BLANK-PAGE-history area). Client half (make the atomic-role measurer emit bullet_pages at the crossing bullet) tracked separately. Locked by test/diag-role-split-cont.mjs (CONT header + no loss + no dup + tail-after-break for the bullet_pages case; NO break + NO "(CONT.)" for the inert no-field regression case).

## 1.14.81-trailing-blank-trim

- PB-WORKER-TRAILING-BLANK-001 (owner 2026-06-24, "we got 9 pages CV" / blank trailing sheet): a column ending on a page-break marker made splitChildrenByPage push a trailing EMPTY page, so numPages = max(...) counted it and the export emitted a blank trailing sheet. Added trimTrailingEmptyPages() — pops trailing content-less pages from each column before numPages (never removes content; only pops zero-children pages). Verified: diag-twocol-paged 2-page case unchanged (no regression); standalone trim check 3-page→2-page with all content kept. NOTE: does NOT fix the deeper sidebar-longer-than-main spill (sidebar continues onto pages with an empty main cell — needs a full-width re-flow of the overflow, owner-gated on real long-sidebar data).

## 1.14.63-banded-rows

- TABLE-BANDED-ROWS-001 (owner 2026-06-14: "PDF missing the banded-row colours seen in preview"): the competency / What-I-Bring table zebra was both INVERTED and effectively invisible vs the preview. The React preview (`app.src.js` ~5149) bands EVEN data rows (data idx 0,2,4…) with a visible pale teal `#eaf7f7`; the worker banded the ODD rows with near-white `FAFAFA`. The worker now matches the preview: even data rows → `EAF7F7`, odd → none. Applies to both the CV competency table and the CL What-I-Bring table (shared `renderCompetencyTable`). Locked by `test/diag-banded-rows.mjs`. Re-verify owed in a real PDF.

## 1.14.62-palette-fallback-sync

- EXPORT-PALETTE-PARITY (worker fallback): synced the bundle's inlined `getPackageStyle` (`src/index.js`) to the corrected `src/palette.js`. The deployed bundle's copy had drifted to the pre-fix values — `sidebarBg: base` with white sidebar text/labels — so whenever an export payload omitted an override token, the Copenhagen candidate / sidebar text rendered invisible (white) on the pale ground. The fallback now derives `ground` (Copenhagen `C9D6EC`), uses `readableInk(ground)` for the sidebar text + labels (dark on pale, white on dark), keeps the candidate band + table header on the dark brand `base` with luminance-picked ink, and adds the `tableHeaderText` token. Added `readableInk` + `UNIVERSAL_DARK_INK` to the bundle. New `test/diag-bundle-palette-sync.mjs` locks the bundle≡source so a deploy can't reship the stale fallback. Client payload overrides (1.50.453/455) still win when present; this fixes the no-override fallback. Re-verify owed in a real DOCX + PDF.

## 1.14.17

- Photo position `band-overlap` (the PWA "sidebar bridge") is now a RECOGNISED position instead of silently falling back to `sidebar-top` via the unknown-value default. It renders at the TOP of the sidebar with zero top spacing so the disc hugs the header-band/sidebar seam — the faithful PDF-safe mapping. A literal medallion-straddle (half the disc over the navy band) needs a floating frame, which LibreOffice/CloudConvert drop during PDF conversion (the v1.14.0 photo-floating regression), so it is intentionally not attempted. header/main left-vs-right and the other positions are unchanged.

## 1.14.13

- AI-assisted disclosure rendered as a bordered "hanging textbox" matching the PWA preview chip (app.js v1.40.338). 1pt border on all four sides; sidebar context keeps the light-grey-blue palette, linear/CL context uses a muted teal on a very light fill.
- Linear (CL) builder now emits the disclosure on the last page: page 1 for a single-page CL, the jd_questions page (page 2) when present.
- Uses a styled paragraph, not `wp:anchor` floating frames — those don't survive LibreOffice/CloudConvert PDF conversion (v1.14.0 photo-floating regression).

## 1.14.12

- Sidebar Regulatory Context and Additional Information item page breaks are now honored without duplicating the first-section break.
- Body row cantSplit is disabled when sidebar item page breaks are present so Word can paginate the sidebar.
- Sidebar continued sections keep sidebar shading.

# docx-worker CHANGELOG

## v1.14.9 (2026-05-19)

**Adds:** `X-AntCV-Pdf-Pages` response header on `/generate-pdf`.

### What's in the zip

- `src/pdf-page-count.js` — new helper that scans a LibreOffice/
  CloudConvert-produced PDF buffer and returns the page count.
  Two strategies: read the `/Type /Pages` catalog's `/Count` field
  (canonical), with a fallback to counting `/Type /Page` leaf
  objects. Pure ASCII scan; no parser, no Wasm. Capped at 4 MiB
  to keep CPU bounded.
- `PATCH-FOR-INDEX-JS.md` — two small edits to `src/index.js` that
  wire the helper into the `/generate-pdf` response.
- `generate.js`, `wrangler.toml`, `package.json` — unchanged from
  v1.14.8 (version stamp on package.json only).

### Why

The PWA's preview-paper uses CSS-rendered A4 metrics; the worker
uses LibreOffice's pagination. The two have drifted ~3-5%
historically, which means a cover letter that fits 1 page on
screen can spill onto page 2 in the exported PDF. Until now the
user only noticed after the file landed in their Downloads folder.

This release surfaces the worker-side page count so the PWA can
compare it to its own pagination and raise a chip on mismatch.
Backwards-compatible: PWAs that don't read the header just ignore
it.

### Smoke test (post-deploy)

```bash
curl -i -X POST https://docx-worker.<subdomain>.workers.dev/generate-pdf \
  -H "Content-Type: application/json" \
  -H "X-AntCV-Secret: <secret-if-set>" \
  --data @minimal-cv-payload.json | head -30
```

Expected new header line: `X-AntCV-Pdf-Pages: <N>`.

### Local helper smoke test

```bash
cd antcv-docx-worker-1.14.9
node --input-type=module -e "
import { countPdfPages } from './src/pdf-page-count.js';
console.log(countPdfPages('%PDF-1.5\n2 0 obj <</Type /Pages /Count 1>> endobj\n%%EOF'));
// → 1
"
```

### Deploy

```powershell
cd antcv-docx-worker-1.14.9
# 1. Copy src/pdf-page-count.js into your repo's src/ dir.
# 2. Apply the two edits in PATCH-FOR-INDEX-JS.md to src/index.js.
# 3. npx wrangler deploy
```

### Pairs with

- PWA v1.40.196 — `antcv-docx-client.js` reads
  `X-AntCV-Pdf-Pages` and includes it as `pages` on the
  `antcv:pdf-export-success` event detail.
- PWA v1.40.196 — `antcv-pdf-page-mismatch.js` surfaces a
  dismissible chip on mismatch.

---

## v1.14.8 (prior)

- Per-item page assignments wired through to docx body.
- Continuation-header text honors `_page` annotations on
  labeled_list / list / education items.
