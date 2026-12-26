/* antcv-diagram-controls.js — DIAGRAM-SWITCH-001 (owner 2026-12-26)
 * ============================================================================
 * Owner (Danish UI): "Arbejdsgangsdiagram does not turn off when I select it to hide it",
 * and the CV cycle diagram has the same problem.
 *
 * Probed root cause (notes DESIGN_apptype-panels_diagram-editor_2026-12-26.md):
 *  1. The section list's "Workflow diagram" switch (SECTION-LIST-GROUPS-001) set the
 *     letter-diagram KILL switch antcv:disable-letter-diagram. That flag is not a hide: the
 *     preview kept drawing until a reload and then printed the row as plain text, and the
 *     export printed it as text too.
 *  2. The "Cycle diagram" entry was a placeholder (always off, no switch).
 *  3. A hidden diagram row counted as missing, so the next generation added a second one
 *     (fixed in antcv-letter-diagram.js missing()).
 *
 * This file owns the two diagram switches in the section list's Extras group. A switch
 * writes the diagram ROW, the state preview and export already honour:
 *   letter diagram  -> the row's s.hidden[i] in its cover-letter section
 *   CV cycle        -> the cv_cycle section's on (and its row's s.hidden[i])
 * Switching on when there is no diagram inserts the starting template.
 * The kill switches stay as developer switches only; no UI sets them any more.
 *
 * One-time migration: a set antcv:disable-letter-diagram (only the old switch set it from
 * the UI) becomes a hidden letter row, and the flag is removed.
 *
 * WRITES. Only on a user click (and the one migration): one sections write, one
 * antcv:sections-updated { source: 'diagram-controls' }, an undo step.
 * Kill switch: localStorage['antcv:disable-diagram-controls'] = '1'.
 */
(function () {
  'use strict';
  var VERSION = '1.51.7351-list-by-settings';
  if (typeof window === 'undefined') return;
  try { if (localStorage.getItem('antcv:disable-diagram-controls') === '1') return; } catch (_) { return; }

  function raw(k) { try { return String(localStorage.getItem(k) || ''); } catch (_) { return ''; } }
  function readJSON(k) { try { return JSON.parse(localStorage.getItem(k) || 'null'); } catch (_) { return null; } }
  function lang() { var v = raw('language').replace(/["']/g, '').toLowerCase().slice(0, 2); return v || 'en'; }
  function LD() { return window.AntcvLetterDiagram || null; }
  function DD() { return window.AntcvDiagramsDefault || null; }

  var LABEL = {
    flow: { en: 'Workflow diagram', da: 'Arbejdsgangsdiagram', sv: 'Arbetsflödesdiagram', no: 'Arbeidsflytdiagram', es: 'Diagrama de flujo', zh: '工作流程图' },
    loop: { en: 'Loop diagram', da: 'Kredsløbsdiagram', sv: 'Loopdiagram', no: 'Sløyfediagram', es: 'Diagrama de ciclo', zh: '循环图' },
    layers: { en: 'Architecture diagram', da: 'Arkitekturdiagram', sv: 'Arkitekturdiagram', no: 'Arkitekturdiagram', es: 'Diagrama de arquitectura', zh: '架构图' },
    cycle: { en: 'Cycle diagram (page 2)', da: 'Cyklusdiagram (side 2)', sv: 'Cykeldiagram (sida 2)', no: 'Syklusdiagram (side 2)', es: 'Diagrama de ciclo (página 2)', zh: '循环图（第2页）' }
  };
  var NOTE = {
    inLetter: { en: 'in the letter', da: 'i brevet', sv: 'i brevet', no: 'i brevet', es: 'en la carta', zh: '在求职信中' },
    none: { en: 'none yet: switch on to add the template', da: 'ingen endnu: slå til for at tilføje skabelonen', sv: 'inget ännu: slå på för att lägga till mallen', no: 'ingen ennå: slå på for å legge til malen', es: 'aún no hay: actívalo para añadir la plantilla', zh: '尚无：打开即可添加模板' },
    steps: { en: 'steps', da: 'trin', sv: 'steg', no: 'trinn', es: 'pasos', zh: '步' }
  };
  function pick(map, L) { return map[L] || map.en; }

  // ── finders (pure on a section list) ─────────────────────────────────────────────────
  // first letter diagram row, INCLUDING a hidden one (AntcvLetterDiagram.findIn skips hidden rows)
  function findLetter(cl) {
    var l = LD(); if (!l || !Array.isArray(cl)) return null;
    for (var si = 0; si < cl.length; si++) {
      var s = cl[si];
      if (!s || s.type !== 'rich_block' || !Array.isArray(s.items)) continue;
      for (var ii = 0; ii < s.items.length; ii++) {
        var m = l.parse(s.items[ii]);
        if (m && m.kind !== 'cycle') return { si: si, ii: ii, sec: s, model: m, hidden: !!(s.hidden && s.hidden[ii]) || s.on === false };
      }
    }
    return null;
  }
  function findCycle(cv) {
    var d = DD(); var f = d && d.findCycle ? d.findCycle(cv) : null;
    if (!f) return null;
    return { si: f.si, ii: f.ii, sec: f.sec, model: f.model, hidden: f.sec.on === false || !!(f.sec.hidden && f.sec.hidden[f.ii]) };
  }

  function withHidden(sec, ii, hide) {
    var h = Object.assign({}, (sec.hidden && typeof sec.hidden === 'object' && !Array.isArray(sec.hidden)) ? sec.hidden : {});
    if (hide) h[String(ii)] = true; else delete h[String(ii)];
    var n = Object.assign({}, sec);
    if (Object.keys(h).length) n.hidden = h; else delete n.hidden;
    return n;
  }
  // pure: the CL list with the letter diagram on/off (null = nothing to change)
  function letterSet(cl, on, lg) {
    var l = LD(); if (!l || !Array.isArray(cl)) return null;
    var f = findLetter(cl);
    if (!f) {
      if (!on) return null;
      var put = l.putDiagram(cl, l.template('flow'), null, lg);
      return put !== cl ? put : null;
    }
    if (!f.hidden === !!on) return null;
    var out = cl.slice(), s = withHidden(f.sec, f.ii, !on);
    if (on && s.on === false) s.on = true;
    out[f.si] = s;
    return out;
  }
  // pure: the CV list with the cycle on/off (null = nothing to change)
  function cycleSet(cv, on, lg) {
    var d = DD(); if (!d || !Array.isArray(cv)) return null;
    var f = findCycle(cv);
    if (!f) {
      if (!on || !d.putCycle || !d.defaults) return null;
      var put = d.putCycle(cv, d.defaults(lg).model, lg);
      if (put === cv) return null;
      var last = Object.assign({}, put[put.length - 1]); delete last.auto;   // a user insert is never auto-switched off
      put = put.slice(); put[put.length - 1] = last;
      return put;
    }
    if (!f.hidden === !!on) return null;
    var out = cv.slice(), s = Object.assign({}, f.sec, { on: !!on });
    delete s.auto; delete s.fullOff;                                        // the user owns it now
    if (on) s = withHidden(s, f.ii, false);
    out[f.si] = s;
    return out;
  }

  // ── writes ───────────────────────────────────────────────────────────────────────────
  var stats = { writes: 0, migrated: 0 };
  function store(doc, fn, action) {
    var secs = readJSON('sections');
    if (!secs || typeof secs !== 'object' || !Array.isArray(secs[doc])) return false;
    var next = fn(secs[doc]);
    if (!next) return false;
    try { if (window.__antcvPushUndo) window.__antcvPushUndo('Diagram'); } catch (_) {}
    secs[doc] = next;
    try { localStorage.setItem('sections', JSON.stringify(secs)); } catch (_) { return false; }
    stats.writes++;
    try { window.dispatchEvent(new CustomEvent('antcv:sections-updated', { detail: { reason: 'diagram-controls', source: 'diagram-controls', action: action } })); } catch (_) {}
    return true;
  }
  function setLetter(on) { var lg = lang(); return store('cl', function (cl) { return letterSet(cl, on, lg); }, on ? 'letter-on' : 'letter-off'); }
  function setCycle(on) { var lg = lang(); return store('cv', function (cv) { return cycleSet(cv, on, lg); }, on ? 'cycle-on' : 'cycle-off'); }

  function migrate() {
    try {
      if (raw('antcv:disable-letter-diagram') !== '1') return false;
      var secs = readJSON('sections');
      if (!secs || !Array.isArray(secs.cl) || !LD()) return false;   // retried on the next run
      localStorage.removeItem('antcv:disable-letter-diagram');
      stats.migrated++;
      if (findLetter(secs.cl)) setLetter(false);
      else try { window.dispatchEvent(new CustomEvent('antcv:sections-updated', { detail: { source: 'diagram-controls', action: 'migrate' } })); } catch (_) {}
      return true;
    } catch (_) { return false; }
  }

  // ── section-list Extras entries ──────────────────────────────────────────────────────
  function cur(doc) { var s = readJSON('sections'); return s && Array.isArray(s[doc]) ? s[doc] : []; }
  function entries() {
    var X = window.AntcvSectionListExtras;
    if (!X || typeof X.register !== 'function') return false;
    X.register({ id: 'letter-diagram', doc: 'cl', order: 1, group: 'diagrams',
      from: null,
      label: function (L) { var f = findLetter(cur('cl')); return pick(LABEL[(f && f.model.kind) || 'flow'], L); },
      isOn: function () { var f = findLetter(cur('cl')); return !!(f && !f.hidden); },
      setOn: function (on) { setLetter(on); },
      edit: function () { var E = window.AntcvDiagramEditor; if (E) E.toggle('letter'); },
      isEditing: function () { var E = window.AntcvDiagramEditor; return !!(E && E.isOpen('letter')); },
      panel: function (L) { var E = window.AntcvDiagramEditor; return E ? E.panel('letter', L) : null; },
      note: function (L) { var f = findLetter(cur('cl')); return f ? pick(NOTE.inLetter, L) + ' · ' + f.model.steps.length + ' ' + pick(NOTE.steps, L) : pick(NOTE.none, L); } });
    X.register({ id: 'cycle-diagram', doc: 'cv', order: 8, group: 'diagrams',
      label: LABEL.cycle, from: function () { return findCycle(cur('cv')) ? 'cv_cycle' : null; },
      isOn: function () { var f = findCycle(cur('cv')); return !!(f && !f.hidden); },
      setOn: function (on) { setCycle(on); },
      edit: function () { var E = window.AntcvDiagramEditor; if (E) E.toggle('cycle'); },
      isEditing: function () { var E = window.AntcvDiagramEditor; return !!(E && E.isOpen('cycle')); },
      panel: function (L) { var E = window.AntcvDiagramEditor; return E ? E.panel('cycle', L) : null; },
      note: function (L) { var f = findCycle(cur('cv')); return f ? f.model.steps.length + ' ' + pick(NOTE.steps, L) : pick(NOTE.none, L); } });
    return true;
  }

  window.AntcvDiagramControls = { version: VERSION, findLetter: findLetter, findCycle: findCycle, letterSet: letterSet, cycleSet: cycleSet,
    setLetter: setLetter, setCycle: setCycle, migrate: migrate, stats: stats, _labels: LABEL };

  function boot() { migrate(); if (!entries()) setTimeout(boot, 400); }
  window.addEventListener('antcv:sections-updated', function (e) { if (!(e && e.detail && e.detail.source === 'diagram-controls')) migrate(); });
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot); else boot();
})();
