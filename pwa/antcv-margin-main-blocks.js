/*
 * antcv-margin-main-blocks.js — MARGIN-MAIN-BLOCKS-001 (DTU Skylab house CV, 2026-12-26)
 *
 * The margin CV (default layout) carries TOOLS & METHODS in the MAIN column as one dense
 * paragraph ("Lead: body · Lead: body") and ends the main column with ONE block
 * "PERSONAL, AVAILABILITY & REFERENCES" (volunteer row, interests strip, Communication,
 * Availability, references). The export builds both in AntcvAcademyFormat.marginMain (run by
 * antcv-docx-client.js applyAcademyFormat); this file makes the preview paper match.
 *
 * window.__antcvPaperCols(sidebar, main, doc) is called by the CV paper in app.js with the
 * paper's own sidebar / main section lists. It returns null (paper unchanged) unless the CV is a
 * margin CV with the academy format on; else { sidebar, main } with:
 *   - the tools section moved to main (same object, loc 'main', flow 'inline') after the experience,
 *   - the merged sources (interests, accessibility, recommendations, an all-availability additional
 *     block) dropped from the paper,
 *   - the personal block (from AntcvAcademyFormat.apply(..., { marginMain: true })) after tools.
 * The section lists the editor shows are not touched (the projection is the paper's only).
 * The personal block is derived text: it is read-only on the paper (edit its sources instead).
 *
 * Kill: localStorage antcv:disable-margin-main-blocks = '1' (the export reads the same key).
 */
(function () {
  'use strict';
  var VERSION = '1.51.7368-margin-main';
  if (window.__antcvMarginMainBlocks === VERSION) return;
  window.__antcvMarginMainBlocks = VERSION;
  var KILL = 'antcv:disable-margin-main-blocks';

  function raw(k) { try { return String(localStorage.getItem(k) || ''); } catch (_) { return ''; } }
  function readJSON(k) { try { return JSON.parse(localStorage.getItem(k) || 'null'); } catch (_) { return null; } }
  function str(k) { var v = readJSON(k); return typeof v === 'string' ? v : raw(k); }
  function on(doc) {
    try {
      if (doc !== 'cv') return false;
      if (raw(KILL) === '1' || raw('antcv:disable-academy-format') === '1') return false;
      if (typeof window.__antcvCvLayout !== 'function' || window.__antcvCvLayout() !== 'margin') return false;
      return !!(window.AntcvAcademyFormat && typeof window.AntcvAcademyFormat.apply === 'function');
    } catch (_) { return false; }
  }
  function clone(x) { return x == null ? x : JSON.parse(JSON.stringify(x)); }

  // pure: the paper columns from the applied export sections (exported for the unit tests)
  function project(sb, mn, applied) {
    var merged = {}, moved = false, personal = null;
    (applied || []).forEach(function (s) {
      if (!s || typeof s !== 'object') return;
      if (s._antcvMarginMerged) merged[String(s.id)] = 1;
      if (s._antcvMarginMoved && String(s.id) === 'tools') moved = true;
      if (s._antcvMarginBlock && String(s.id) === 'personal') personal = s;
    });
    if (!moved && !personal) return null;
    var keep = function (s) { return !(s && merged[String(s.id)]); };
    var tools = null;
    var side = sb.filter(function (s) {
      if (moved && s && String(s.id) === 'tools') { tools = s; return false; }
      return keep(s);
    });
    var main = mn.filter(keep);
    var exp = -1;
    main.forEach(function (s, i) { if (s && s.type === 'experience' && s.on !== false) exp = i; });
    var at = exp >= 0 ? exp + 1 : main.length;
    var add = [];
    if (tools) add.push(Object.assign({}, tools, { loc: 'main', flow: 'inline' }));
    if (personal) add.push(Object.assign({}, personal, { loc: 'main' }));
    main.splice.apply(main, [at, 0].concat(add));
    return { sidebar: side, main: main };
  }

  var memo = { sb: null, mn: null, key: '', out: null };
  window.__antcvPaperCols = function (sb, mn, doc) {
    try {
      if (!on(doc) || !Array.isArray(sb) || !Array.isArray(mn)) return null;
      var lang = (str('language') || 'en').replace(/[^a-z]/gi, '').slice(0, 2).toLowerCase();
      var jd = raw('antcv:lastJdText'), metaRaw = raw('meta');
      var key = lang + '|' + jd.length + '|' + jd.slice(0, 200) + '|' + metaRaw;
      if (memo.sb === sb && memo.mn === mn && memo.key === key) return memo.out;
      var meta = readJSON('meta') || {};
      var pi = readJSON('personalInfo') || {};
      var p = pi.personalInfo || pi;
      var all = clone(mn.concat(sb));
      var res = window.AntcvAcademyFormat.apply(all, {
        lang: lang, jdText: jd, company: meta.company || '', role: meta.role || '', name: p.name || '',
        nowYear: new Date().getFullYear(), source: all, personalInfo: p, marginMain: true,
      });
      var out = project(sb, mn, res && res.sections);
      memo = { sb: sb, mn: mn, key: key, out: out };
      return out;
    } catch (_) { return null; }
  };
  window.__antcvPaperColsProject = project;

  // the dense paragraph + the read-only personal block (rows are <p data-antcv-row-path>)
  var CSS = [
    'body[data-antcv-cv-margin="1"] .antcv-document-main [data-sid="tools"] > p[data-antcv-row-path]{display:inline !important;margin:0 !important;}',
    'body[data-antcv-cv-margin="1"] .antcv-document-main [data-sid="tools"] > p[data-antcv-row-path]:not([data-antcv-af-hide]) ~ p[data-antcv-row-path]:not([data-antcv-af-hide])::before{content:" \\00B7  ";font-weight:400;}',
    'body[data-antcv-cv-margin="1"] .antcv-document-main [data-sid="personal"]{pointer-events:none;}',
  ].join('\n');
  function css() {
    if (document.getElementById('antcv-margin-main-blocks-css')) return;
    var st = document.createElement('style');
    st.id = 'antcv-margin-main-blocks-css';
    st.textContent = CSS;
    (document.head || document.documentElement).appendChild(st);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', css); else css();
})();
