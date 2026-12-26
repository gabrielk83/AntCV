/* AntCV sidebar fill — equalize sidebar height to the main column (v1.50.227)
 *
 * PB-WORKER-SIDEBAR-FILL / preview: the navy sidebar did not run all the way to
 * the bottom of the page. The 1.50.216 approach relied on flex `align-items:
 * stretch` + a fixed `min-height:1123px`, which caps the sidebar at one A4 page
 * and does not track the real main-column height.
 *
 * This sidecar instead MEASURES the main column in each `.antcv-page-row` and
 * sets the sidebar's height to match — so the two columns are always the same
 * length and the navy field reaches the same bottom edge as the content. It is
 * re-run on every content mutation (i.e. every line insert), on the section /
 * page-break events, and on resize.
 *
 * The DEMO watermark sits at `position:absolute; inset:0` inside the page-row,
 * so once the row height equals the (taller) main column the watermark already
 * covers the full page — no separate watermark repositioning is needed here.
 */
(function () {
  'use strict';
  var VERSION = '1.51.7350-gen-cards';
  if (window.__antcvSidebarEqualize === VERSION) return;
  window.__antcvSidebarEqualize = VERSION;

  var PAPER_SEL = '.antcv-preview-paper,[data-antcv-preview-paper]';
  var ROW_SEL = '.antcv-page-row';
  var SIDE_SEL = '.antcv-document-sidebar,[data-antcv-document-sidebar="true"]';
  var MAIN_SEL = '[data-antcv-document-main="true"],.antcv-document-main';

  var applying = false; // guards our own style writes from re-triggering work

  // SCROLL-DISPATCH-DAMPER-001 (owner 2026-09-30 "notice how jumpy we are now"): the synthetic
  // scroll below exists only to resync the vertical roller to a NEW scrollHeight. Live-found loop:
  // app's scroll handler sets state -> the preview re-renders and REMOUNTS its sections (inline
  // style heights dropped) -> equalize re-writes the sidebar -> another synthetic scroll. The page
  // cycled through 3 heights ~5x/s. Dispatch only for a scrollHeight not announced recently, at most
  // once per 400 ms, and back off 5 s after 6 dispatches in 3 s.
  var __scrollSeen = [], __scrollTimes = [], __scrollMuteUntil = 0;
  function scrollDispatchAllowed(c) {
    try {
      var now = Date.now();
      if (now < __scrollMuteUntil) return false;
      var h = c.scrollHeight + 'x' + c.clientHeight;
      if (__scrollSeen.indexOf(h) >= 0) return false;
      __scrollTimes = __scrollTimes.filter(function (t) { return now - t < 3000; });
      if (__scrollTimes.length && now - __scrollTimes[__scrollTimes.length - 1] < 400) return false;
      if (__scrollTimes.length >= 6) { __scrollMuteUntil = now + 5000; __scrollTimes = []; return false; }
      __scrollTimes.push(now);
      __scrollSeen.push(h); if (__scrollSeen.length > 4) __scrollSeen.shift();
      return true;
    } catch (_) { return true; }
  }

  // SALMON-EMPTY-REGION-001 (1.50.753): measure the main column's true CONTENT
  // height = the lowest bottom edge of its direct children minus the column top.
  // The main column is flex-stretched to the page-row height (1123 via
  // page-fit), so getBoundingClientRect().height reports the STRETCHED box, not
  // the content. For a NON-LAST row we must equalize the sidebar to the content
  // (~931) so the box collapses and the salmon sits flush — measuring the
  // stretched box instead is the circular lock that pins the row at 1123.
  function mainContentH(main) {
    var top = main.getBoundingClientRect().top;
    var maxB = top;
    var kids = main.children;
    for (var i = 0; i < kids.length; i++) {
      var rc = kids[i].getBoundingClientRect();
      if (rc.height > 0 && rc.bottom > maxB) maxB = rc.bottom;
    }
    return Math.ceil(maxB - top);
  }

  // 1.50.237: EXTEND-ONLY. The 1.50.227 logic wrote
  // `side.style.height = mainH + 'px'` unconditionally, which TRUNCATES the
  // sidebar to the main column's height. When the user has a tall sidebar
  // (many regulatory groups + items), the navy <div> ends mid-content and the
  // remaining items spill below into white background — exact regression the
  // owner reported. Fix: only EXTEND the sidebar when it is SHORTER than main;
  // when sidebar is taller, clear our inline writes so the natural content
  // height wins (with align-self:stretch the page-row + flex stretch already
  // make the columns equal in that direction).
  function equalize() {
    var paper = document.querySelector(PAPER_SEL);
    if (!paper) return;
    var rows = paper.querySelectorAll(ROW_SEL);
    if (!rows.length) return;
    var lastIdx = rows.length - 1;
    applying = true;
    var changed = false;
    try {
      Array.prototype.forEach.call(rows, function (row, idx) {
        var side = row.querySelector(SIDE_SEL);
        var main = row.querySelector(MAIN_SEL);
        if (!side || !main) return;
        // TOOLS-CONT-WHITESPACE-001 (owner 2026-07-05, "tools & methods has too
        // much white space"): this branch used to be `idx !== lastIdx` only, so
        // the genuinely-last row of a MULTI-page document fell through to the
        // "LAST page-row" branch below and got stretched to the (page-fit-
        // forced) full A4 box height even when its real content — e.g. a single
        // small TOOLS & METHODS group plus a short CERTIFICATES/EDUCATION tail —
        // was a fraction of that. The paired antcv-page-fit.js change now only
        // forces the full A4 min-height when there is exactly ONE page-row; any
        // row in a multi-page document (including the last) should equalize to
        // real CONTENT, matching the non-last case below. Only the trivial
        // single-row document still takes the "LAST page-row" A4-fill branch.
        // SIDEBAR-FULL-001 (owner 2026-12-26): the margin layout's LAST row takes the A4-fill branch below
        // (page-fit keeps that row at the sheet height), so its sidebar shading reaches the page bottom.
        var marginFull = idx === lastIdx && rows.length > 1 && typeof window.__antcvMarginLastFull === 'function' && !!window.__antcvMarginLastFull();
        if ((idx !== lastIdx || rows.length > 1) && !marginFull) {
          // SALMON-EMPTY-REGION-001 (1.50.753): NON-LAST page-row. Size the box
          // to the TALLER column's CONTENT so the salmon (top of the next
          // page-box) sits flush under the last page-1 item — no ~190px dead
          // gap. Measure BOTH columns by CONTENT (children-sum), NEVER by
          // getBoundingClientRect: the 329 sidecar's
          // `.antcv-page-row,.antcv-document-sidebar{min-height:1123px!important}`
          // pins a measured box to the A4 line, so a remove-then-measure reads
          // 1123 and the navy never collapses (the circular lock). We instead
          // FORCE the navy sidebar to the content target with inline
          // `!important` — inline `!important` beats the stylesheet `!important`,
          // so the navy fills exactly to the salmon, no gap, no overrun.
          var mc = mainContentH(main);
          var sc = mainContentH(side);
          var target = Math.max(mc, sc);
          if (!(target > 0)) return;
          // Idempotent guard (prefix 'n' so it never collides with the last-row
          // numeric tag). Stable: content heights don't change once the box has
          // collapsed, so subsequent cycles skip — no breathe (SIDEBAR-BREATHING-001).
          if (side.getAttribute('data-antcv-eq-h') === 'n' + target && side.style.height) return;
          side.style.setProperty('height', target + 'px', 'important');
          side.style.setProperty('min-height', target + 'px', 'important');
          side.style.setProperty('align-self', 'stretch', 'important');
          changed = true;
          side.setAttribute('data-antcv-eq-h', 'n' + target);
          return;
        }
        // LAST page-row: fill the navy sidebar to the stretched A4 box height
        // (the final sheet still looks like a full page). EXTEND-only behaviour.
        var mainH = Math.ceil(main.getBoundingClientRect().height);
        if (!(mainH > 0)) return;
        // SIDEBAR-BREATHING-001 (owner 2026-06-18): idempotent guard. If this row
        // is already equalized to the SAME main height, do NOTHING — no remove,
        // no re-set, no scroll nudge. The blind remove-then-set EVERY cycle was the
        // visible "breathe", and its height write fed a ResizeObserver → synthetic
        // scroll → React re-render → MutationObserver → equalize loop (re-armed by
        // every real scroll). Skipping the write when the main height is unchanged
        // (the case while merely scrolling) breaks the loop and the jitter.
        //
        // CPH-HEADER-BAND-OVERFLOW-STORM-001 (2026-07-24): the guard USED to key on
        // `String(mainH)` — the STRETCHED box height of the main column. That is not
        // idempotent with the Copenhagen header band (default ON): extending the
        // sidebar to mainH makes the page-row grow, `main` (align-self:stretch)
        // re-stretches, and its getBoundingClientRect reads a few px TALLER every
        // cycle — so String(mainH) is a NEW value each time and the guard never
        // holds. The sidebar then chases `main` up without bound (usablePx 1053 →
        // 1600+; antcv-main-overflow-detect-364 re-writes localStorage ~4×/s → the
        // continuous-reflow storm). The main CONTENT height (children-bottom, via
        // mainContentH) is STABLE under this self-feedback — it only moves on a real
        // content edit — so gate on the CONTENT signature instead of the stretched
        // box. We still FILL the sidebar to the stretched mainH once (the A4/overflow
        // navy fill is unchanged); we just stop re-filling until the content actually
        // changes, which converges in every case (A4-fill, overflow, pure scroll).
        var mcSig = 'm' + mainContentH(main);
        if (side.getAttribute('data-antcv-eq-h') === mcSig && side.style.height) return;
        // Clear any prior write FIRST so we measure the natural intrinsic
        // height of the sidebar (not the height we last set on it).
        side.style.removeProperty('height');
        side.style.removeProperty('min-height');
        var sideH = Math.ceil(side.getBoundingClientRect().height);
        if (!(sideH > 0)) return;
        // EXTEND only — when the sidebar is shorter than main, give it the
        // main height so the navy bg reaches the page bottom. When the
        // sidebar is taller, do NOTHING — its natural height wins, the
        // page-row grows to match, and the navy already covers everything.
        if (sideH + 2 < mainH) {
          side.style.setProperty('height', mainH + 'px', 'important');
          side.style.setProperty('min-height', mainH + 'px', 'important');
          side.style.setProperty('align-self', 'stretch', 'important');
          changed = true;
        }
        // Record the main CONTENT signature we reconciled against either way, so a
        // pure scroll or a self-inflated stretched-box climb (content unchanged) is
        // skipped next cycle — CPH-HEADER-BAND-OVERFLOW-STORM-001.
        side.setAttribute('data-antcv-eq-h', mcSig);
      });
      if (!changed) { applying = false; return; }
      // 1.50.242: after writing sidebar styles, scrollHeight of the preview
      // scroll container may have changed. The vertical-roller slider's value
      // (`bi` in app.src.js, updated by `Ni` on scroll events) doesn't
      // recompute automatically when content grows — so when the user
      // scrolls, the slider's max maps to an old scrollHeight and the user
      // can scroll PAST where the slider says is the end. Fix: dispatch a
      // scroll event on the preview-scroll container to force Ni to
      // re-compute the bi <-> scrollTop ratio against the current
      // scrollHeight.
      try {
        var scrollContainer = document.querySelector('.antcv-preview-scroll');
        if (scrollContainer && typeof Event === 'function' && scrollDispatchAllowed(scrollContainer)) {
          scrollContainer.dispatchEvent(new Event('scroll', { bubbles: false }));
        }
      } catch (e) {}
    } catch (e) {
      try { console.warn('[sidebar-equalize-227]', e && e.message); } catch (_) {}
    }
    applying = false;
  }

  var t = null;
  var __freezePending = false;
  // PREVIEW-PAGE2-JUMP-001: true when a page-row sidebar in the preview paper has never
  // been reconciled by equalize() (a node React just mounted). Cheap: one selector query.
  function freshSidebar() {
    try {
      if (localStorage.getItem('antcv:disable-eq-sync') === '1') return false;
      var paper = document.querySelector(PAPER_SEL);
      if (!paper) return false;
      return !!paper.querySelector(ROW_SEL + ' .antcv-document-sidebar:not([data-antcv-eq-h]),' +
        ROW_SEL + ' [data-antcv-document-sidebar="true"]:not([data-antcv-eq-h])');
    } catch (_) { return false; }
  }
  function schedule() {
    // EDIT-FREEZE-001 (owner 2026-07-14): while a preview field is focused, a
    // keystroke's characterData mutation must NOT re-equalize the sidebar — that
    // reflow under the caret is the "sidebar color dancing" that knocked the user
    // out of the edit. Defer; run once when editing ends.
    if (window.__antcvEditing) { __freezePending = true; return; }
    clearTimeout(t);
    t = setTimeout(equalize, 60);
  }
  window.addEventListener('antcv:edit-freeze-end', function () {
    if (__freezePending) { __freezePending = false; schedule(); }
  });

  window.addEventListener('antcv:sections-updated', schedule);
  window.addEventListener('antcv:item-pages-changed', schedule);
  window.addEventListener('resize', schedule);
  try {
    // Watch content changes only (childList / characterData) — NOT attributes —
    // so our own inline-style writes never re-trigger the observer. "Redone on
    // every line insert" is exactly a childList/characterData mutation.
    new MutationObserver(function () {
      if (applying) return;
      // PREVIEW-PAGE2-JUMP-001 (owner 2026-12-24, "the preview has page 2 jumping"): a
      // content edit or a sections-updated re-mounts the page rows, and the NEW sidebar
      // node has none of our inline heights. Until the 60 ms timer fired, it took the
      // 329 stylesheet's A4 min-height, so page 1 painted ~1000 px tall, page 2 sat
      // ~85 px low, then both snapped to content height (diag-page2-jump: 1022/h1000 ->
      // 938/h363 on every edit). A MutationObserver callback runs before paint, so when
      // a sidebar arrives that this file has never sized (no data-antcv-eq-h), size it
      // NOW, the way antcv-page-fit.js already fixes the rows. Later mutations keep the
      // debounced pass. Kill: antcv:disable-eq-sync=1.
      if (!window.__antcvEditing && freshSidebar()) { clearTimeout(t); equalize(); return; }
      schedule();
    }).observe(document.body, { childList: true, subtree: true, characterData: true });
  } catch (_) {}
  [0, 200, 600, 1200, 2500].forEach(function (ms) { setTimeout(schedule, ms); });

  // 1.50.249: dispatch a synthetic scroll event on the preview-scroll
  // container whenever its CONTENT SIZE changes. The vertical-roller's
  // value (`bi` in app.src.js) is updated only by Ni on scroll events; it
  // doesn't recompute when scrollHeight grows (e.g. when a page-break
  // sidecar adds spacers post-mount). A single dispatch from inside
  // equalize() (1.50.242) misses any growth caused by other sidecars
  // firing later. A ResizeObserver on the scroll container fires on every
  // size change, so bi tracks the current scrollHeight at all times and
  // the user can never reach the slider's max while the document is
  // still scrollable past it.
  var __lastDispatchTs = 0;
  // 1.50.256: sticky-bottom for the slider.
  // The vertical-roller's $i() function sets
  //   scrollContainer.scrollTop = (scrollHeight - clientHeight) * (bi/100)
  // at the moment the slider is dragged. If the scrollHeight then GROWS
  // (page-break spacers, async content, font-load reflow, etc.) the
  // scrollTop stays at the OLD max and the preview shows white space
  // below — the user has to mouse-wheel manually to reach the true
  // bottom. We watch scrollTop continuously; when the user is parked at
  // (or within ~2px of) the current bottom, we mark __atBottom; on the
  // next ResizeObserver-triggered growth, we re-pin scrollTop to the
  // new bottom and dispatch a scroll so bi snaps back to 100.
  var __atBottom = false;
  function updateAtBottom(c) {
    try {
      if (!c) c = document.querySelector('.antcv-preview-scroll');
      if (!c) return;
      var max = c.scrollHeight - c.clientHeight;
      __atBottom = max <= 1 || (c.scrollTop >= max - 2);
    } catch (_) {}
  }
  function stickToBottomIfNeeded(c) {
    try {
      if (!__atBottom) return;
      if (!c) c = document.querySelector('.antcv-preview-scroll');
      if (!c) return;
      var newMax = c.scrollHeight - c.clientHeight;
      if (newMax > 0 && c.scrollTop < newMax - 2) {
        c.scrollTop = newMax;
      }
    } catch (_) {}
  }
  function fireScrollOnContainer() {
    try {
      var now = (typeof performance !== 'undefined' && performance.now)
        ? performance.now()
        : Date.now();
      // De-dupe rapid bursts (sub-100ms).
      if (now - __lastDispatchTs < 100) return;
      __lastDispatchTs = now;
      var scrollContainer = document.querySelector('.antcv-preview-scroll');
      if (!scrollContainer) return;
      // If the user was parked at the bottom and content grew, re-pin
      // to the NEW bottom BEFORE we dispatch — so Ni reads the
      // corrected scrollTop and bi maps to 100 (slider thumb stays at
      // the bottom AND the viewport actually shows the document end).
      stickToBottomIfNeeded(scrollContainer);
      if (typeof Event === 'function' && scrollDispatchAllowed(scrollContainer)) {
        scrollContainer.dispatchEvent(new Event('scroll', { bubbles: false }));
      }
    } catch (_) {}
  }
  // 1.50.259: deferred re-check after a near-bottom scroll. The
  // ResizeObserver covers content-grows-AFTER-drag, but if pi.scrollHeight
  // was already final at drag-time AND the slider's $i() math undershot
  // (e.g. clientHeight was momentarily wrong during a layout flush), the
  // ResizeObserver never fires and the user is left with a small gap.
  // Schedule 3 nudges at increasing delays whenever the user lands near
  // the bottom — each compares the CURRENT (scrollHeight - clientHeight)
  // to the current scrollTop and closes any remaining gap. Bounded:
  // only runs while __atBottom is still true.
  var __nudgePending = false;
  function scheduleNearBottomNudges(c) {
    if (__nudgePending) return;
    __nudgePending = true;
    [120, 480, 1400].forEach(function (ms) {
      setTimeout(function () {
        try {
          if (!__atBottom) return;
          if (!c || !c.isConnected) return;
          var newMax = c.scrollHeight - c.clientHeight;
          if (newMax > 0 && c.scrollTop < newMax - 2) {
            c.scrollTop = newMax;
            // Re-dispatch so the slider value (bi) catches up.
            if (typeof Event === 'function') {
              c.dispatchEvent(new Event('scroll', { bubbles: false }));
            }
          }
        } catch (_) {}
      }, ms);
    });
    // Clear the pending flag after the last nudge so the next
    // near-bottom landing re-arms.
    setTimeout(function () { __nudgePending = false; }, 1600);
  }
  // 1.50.259: console diagnostic. Call window.__antcvPreviewScrollDiag()
  // from devtools to print the exact measurements at the current
  // moment — surfaces whether the bug is "scrollHeight wrong" vs
  // "viewport showing past end" vs "nested scroll".
  try {
    window.__antcvPreviewScrollDiag = function () {
      var c = document.querySelector('.antcv-preview-scroll');
      if (!c) { try { console.log('[antcv preview diag] no .antcv-preview-scroll'); } catch (_) {} return null; }
      var frame = c.querySelector('.antcv-preview-frame');
      var wrap = c.querySelector('.antcv-preview-wrap');
      var rect = c.getBoundingClientRect();
      var fr = frame ? frame.getBoundingClientRect() : null;
      var wr = wrap ? wrap.getBoundingClientRect() : null;
      var d = {
        version: VERSION,
        atBottomFlag: __atBottom,
        container: {
          scrollTop: c.scrollTop,
          scrollHeight: c.scrollHeight,
          clientHeight: c.clientHeight,
          gap: c.scrollHeight - c.clientHeight - c.scrollTop,
          rect: { top: Math.round(rect.top), bottom: Math.round(rect.bottom), height: Math.round(rect.height) }
        },
        frame: frame ? {
          offsetHeight: frame.offsetHeight,
          scrollHeight: frame.scrollHeight,
          rectBottom: Math.round(fr.bottom),
          rectHeight: Math.round(fr.height)
        } : null,
        wrap: wrap ? {
          offsetHeight: wrap.offsetHeight,
          scrollHeight: wrap.scrollHeight,
          rectBottom: Math.round(wr.bottom),
          rectHeight: Math.round(wr.height)
        } : null,
        // Whether the visible bottom of the viewport reveals more content
        // (i.e. the user can see something below scrollTop + clientHeight).
        contentExtendsBelowViewport:
          (wrap && wr.bottom > rect.bottom + 2) || (frame && fr.bottom > rect.bottom + 2)
      };
      try { console.log('[antcv preview diag]', JSON.stringify(d, null, 2)); } catch (_) {}
      return d;
    };
  } catch (_) {}
  try {
    if (typeof ResizeObserver === 'function') {
      var ro = new ResizeObserver(fireScrollOnContainer);
      var attached = false;
      function tryAttach() {
        if (attached) return;
        var c = document.querySelector('.antcv-preview-scroll');
        if (!c) return;
        try {
          ro.observe(c);
          // Also observe the inner frame so size grows from page-break
          // spacers, etc. are seen even when the scroll container itself
          // is height-locked (height: calc(100dvh - 160px)).
          var inner = c.querySelector('.antcv-preview-frame, .antcv-preview-paper');
          if (inner) ro.observe(inner);
          // 1.50.259: also observe the wrap — the inner-most container
          // that holds the actual section rows. If the page-fit /
          // bullet-targets / sidebar-fill sidecars grow content inside
          // the wrap (the most likely place for late layout), we need
          // to see it.
          var wrap = c.querySelector('.antcv-preview-wrap');
          if (wrap) ro.observe(wrap);
          // Continuously track whether the user is at the bottom so the
          // ResizeObserver callback knows whether to re-pin. Also
          // schedule deferred nudges when the user lands near the
          // bottom — covers the case where scrollHeight grew silently
          // without triggering a ResizeObserver fire.
          c.addEventListener('scroll', function () {
            updateAtBottom(c);
            if (__atBottom) scheduleNearBottomNudges(c);
          }, { passive: true });
          updateAtBottom(c);
          attached = true;
        } catch (_) {}
      }
      // Retry briefly until the preview-scroll element exists.
      [0, 200, 600, 1200, 2500, 5000].forEach(function (ms) { setTimeout(tryAttach, ms); });
    }
  } catch (_) {}

  window.AntcvSidebarEqualize = { version: VERSION, apply: equalize };
})();
