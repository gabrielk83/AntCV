# Panel/preview button audit — 2026-12-29 (NIGHTLY-PREVIEW-BUTTON-AUDIT-001, register row 23)

Harness: pwa/test/diag-panel-button-audit.mjs (real browser boot, network blocked, dialogs dismissed).
Bundle: 1.51.4246-era app.js; buttons enumerated: 208.

## Verdict counts
- skipped-dangerous: 22
- active: 152
- ui-only: 8
- not-visible-or-disabled: 26

## THROWS (page errors on click) — fix first

## DEAD candidates (no store write, no DOM delta) — verify each before filing

## Preview-only suspects (keys written by controls, never read by the export builder)
- antcv:coreCompGuard
- settingsTab
- settingsSubTab
- antcv:mainOverflow
- antcv.sectionHeadlineAlignment.userTouched.v1
- topbarOrder
- antcv:analytics:counts

## Skipped (dangerous labels — audited manually only)
- "Unregister the service worker, delete all caches, and reload. Use this if you de"
- "Export — preview and save as PDF or DOCX. Drag to move."
- "↩ Restore"
- "↩ Restore"
- "Enrich this section — make content more specific, senior-toned, and concrete. Sa"
- "Enrich this section — make content more specific, senior-toned, and concrete. Sa"
- "Enrich this section — make content more specific, senior-toned, and concrete. Sa"
- "Page 1. Tap to advance (1→2→3→4→1). Long-press / right-click to reset to page 1."
- "Enrich this section — make content more specific, senior-toned, and concrete. Sa"
- "Enrich this section — make content more specific, senior-toned, and concrete. Sa"
- "Enrich this section — make content more specific, senior-toned, and concrete. Sa"
- "Page 1. Tap to advance (1→2→3→4→1). Long-press / right-click to reset to page 1."
- "Enrich this section — make content more specific, senior-toned, and concrete. Sa"
- "Enrich this section — make content more specific, senior-toned, and concrete. Sa"
- "Enrich this section — make content more specific, senior-toned, and concrete. Sa"
- "Enrich this section — make content more specific, senior-toned, and concrete. Sa"
- "Regenerate this step with AI 1"
- "Regenerate this step with AI 2"
- "Regenerate this step with AI 3"
- "Regenerate this step with AI 4"
- "↻ Regenerate all with AI"
- "⟲ Reset to template"

## Diff vs PANEL_BUTTON_AUDIT_2026-12-26.json (by label)

- buttons: 212 -> 208
- regressions (responding -> DEAD/THROWS/unclickable): 0
- recoveries (DEAD/THROWS/unclickable -> responding): 0
- visibility changes (not-visible count moved; state left by an earlier click, verify only if a label stays hidden across runs): 10
  - "Privacy Status" hidden 2 -> 1
  - "Make It Fit (sidebar) — fites every sidebar section, then fixes orphan lines. Us" hidden 1 -> 0
  - "SIDEBAR headline alignment: center (click to cycle)" hidden 1 -> 0
  - "Page 1. Tap to advance (1→2→3→4→1). Long-press / right-click to reset to page 1." hidden 4 -> 3
  - "Enrich this section — make content more specific, senior-toned, and concrete. Sa" hidden 7 -> 0
  - "Fit this section 15–25% tighter — picks the sharpest pass that keeps numbers and" hidden 9 -> 0
  - "✕" hidden 7 -> 0
  - "Fit main sections" hidden 1 -> 0
  - "Make It Fit — runs Fit on every eligible section, then Fix to tighten orphan lin" hidden 1 -> 0
  - "MAIN headline alignment: justify (click to cycle)" hidden 1 -> 0
- active <-> ui-only flips: 7 (settle-window timing, not findings)
- labels gone: 20 — "What I Bring row 0 alignment: Left aligned. Click to cycle Center, Justify, Left", "⇥ Fit", "CJLR: cycle left / center / right / justify", "Reset to defaults", "🎯 Analysis", "⬆ Upload JD", "Analyse JD", "⬇ Download analysis (PDF)", "👁 Preview", "100%", "Switch CV or CL", "Letter diagram", "Rule under the application line: shown — click to hide", "Rule under the application line: hidden — click to show", "Rule thickness — click to cycle", "Reset the rule colour to the brand / visual-style default", "Fuse cover letter signals into CV", "Chat about your document — drag to move", "Paste what a contact at the employer told you; AntCV checks it against your full", "×"
- labels added: 34 — "SIDEBAR headline alignment: justify (click to cycle)", "SIDEBAR headline alignment: left (click to cycle)", "SIDEBAR headline alignment: right (click to cycle)", "↶ (3)", "↶ (6)", "↶ (5)", "↶ (4)", "MAIN headline alignment: left (click to cycle)", "MAIN headline alignment: right (click to cycle)", "MAIN headline alignment: center (click to cycle)", "↶ (7)", "↶ (8)", "Edit: Cycle diagram (page 2)", "Cycle diagram (page 2)", "Move up 1", "Move down 1", "Regenerate this step with AI 1", "Remove step 1", "Move up 2", "Move down 2", "Regenerate this step with AI 2", "Remove step 2", "Move up 3", "Move down 3", "Regenerate this step with AI 3", "Remove step 3", "＋ Step", "Move up 4", "Move down 4", "Regenerate this step with AI 4", "Remove step 4", "↻ Regenerate all with AI", "⟲ Reset to template", "Save"

Raw JSON: PANEL_BUTTON_AUDIT_2026-12-29.json