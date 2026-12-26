/* antcv-diagrams-default.js — DIAGRAMS-DEFAULT-001 (owner 2026-12-24)
 * ============================================================================
 * Owner: "the AntCV with diagrams is supported by default in generated CVs and cover letters - both
 * applications generated in response to a trigger in the job tracker and manually in the app".
 *
 * Two diagrams, both stored as ONE rich_block text row (antcv-letter-diagram.js parses them):
 *  (1) LETTER-DIAGRAM-001 - the cover letter's workflow / architecture / loop row. The generation prompt
 *      asks for it (gold rules), but the v5 sequence also says "EXACTLY THREE" bring rows and the row was
 *      missing from every generated letter. After antcv:generation-complete this file inserts one when the
 *      letter has none: suggested from the job ad (one LLM call), else the starting template.
 *  (2) CV-CYCLE-001 (owner 2026-12-19, DTU Skylab default) - a circular cycle diagram (rounded cards on a
 *      ring, arrows, a hub, brand colours) as the LAST main-column block of a margin CV, for the empty lower
 *      half of page 2. Row: b "Cycle: <hub>" (da Cyklus, sv Cykel), t "Card (detail) → ... | <hub line>",
 *      dg 'cycle', in section id 'cv_cycle' (loc main, auto: true when this file or gen-runner put it there).
 *      Facts come from the CV itself (the LLM may use only numbers that stand in the CV or the ad), else a
 *      delivery-cycle default with no numbers. Omitted when page 2 is full: an auto section that the
 *      preview pushes to page 3 is switched off once (on: false, fullOff: true); the eye brings it back.
 *
 * Preview: AntcvLetterDiagram.render() hands cycle rows to render() here (an <img> of the SVG). Export:
 * antcv-docx-client awaits attachPngs(payload) before the POST: each cycle row gets a PNG of the same SVG
 * (row.png, base64) that the docx-worker places as a picture; without one the worker draws a loop table.
 * gen-runner.py writes both rows itself (cl_diagram / cv_cycle sections of the plan).
 *
 * WRITES. Only after antcv:generation-complete (one sections write, one antcv:sections-updated; at most one
 * re-apply when a stale writer dropped the rows) and the one page-full switch-off.
 * Kill switches: antcv:disable-diagram-auto = '1' (no auto insert), antcv:disable-cv-cycle = '1' (no CV
 * cycle anywhere: not inserted, not drawn, not exported), antcv:disable-letter-diagram (the letter row).
 */
(function (root) {
  'use strict';
  var VERSION = '1.51.7428-gen-screen';
  var W = 572, H = 400, CW = 182, CH = 66, R0 = 138, MAXN = 5;
  var FONT = 'Segoe UI, Calibri, Arial, sans-serif';
  var SECTION_ID = 'cv_cycle';

  var ldMod = null;
  function L() {
    if (root && root.AntcvLetterDiagram) return root.AntcvLetterDiagram;
    if (!ldMod && typeof require === 'function') { try { ldMod = require('./antcv-letter-diagram.js'); } catch (_) {} }
    return ldMod;
  }
  function ls() { try { return root.localStorage; } catch (_) { return null; } }
  function raw(k) { try { return String(ls().getItem(k) || ''); } catch (_) { return ''; } }
  function readJSON(k) { try { return JSON.parse(ls().getItem(k) || 'null'); } catch (_) { return null; } }
  function flag(k) { return raw(k) === '1'; }
  function cycleOff() { return flag('antcv:disable-cv-cycle'); }
  function autoOff() { return flag('antcv:disable-diagram-auto'); }
  function lang() { return (raw('language').replace(/["']/g, '') || 'en').toLowerCase().slice(0, 2); }
  function norm(s) { return String(s == null ? '' : s).replace(/[\u00a0\u202f\u2007]/g, ' ').replace(/\s+/g, ' ').trim(); }
  function esc(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); }
  function hex(c) { var l = L(); return '#' + (l && l.tint ? l.tint(c, 0).slice(1) : '00746e'); }
  function tint(c, k) { var l = L(); return l && l.tint ? l.tint(c, k) : '#e6f1f0'; }

  // ── text fitting: NO-ORPHAN-001 inside the cards (a 2nd line holds 2+ words and >= 60 % of the 1st) ──
  function words(s) { return norm(s).split(' ').filter(Boolean); }
  function splitTwo(text, max) {
    var s = norm(text);
    if (!s) return ['', ''];
    var sep = /^(.{3,32}?[:;,])\s+(.+)$/.exec(s);
    if (sep && sep[1].length <= max + 4 && sep[2].length <= max + 4 && words(sep[2]).length >= 2) return [sep[1], sep[2]];
    if (s.length <= max) return [s, ''];
    var w = words(s), best = null;
    for (var k = 1; k <= w.length - 2; k++) {
      var a = w.slice(0, k).join(' '), b = w.slice(k).join(' ');
      var score = Math.max(a.length, b.length) + (b.length < 0.6 * a.length ? 40 : 0) + (/^(and|or|of|to|the|a|for|og|i|af|til|at|med)$/i.test(w[k - 1]) ? 15 : 0);
      if (!best || score < best.score) best = { a: a, b: b, score: score };
    }
    return best ? [best.a, best.b] : [s, ''];
  }
  function fit(lines, base, avail, k) {
    var n = 0;
    lines.forEach(function (l) { if (l && l.length > n) n = l.length; });
    if (!n) return base;
    return Math.max(Math.round(base * 0.7 * 10) / 10, Math.min(base, Math.round(avail / (n * k) * 10) / 10));
  }

  // model (kind cycle) -> SVG string; port of the house cycle_diagram.py (CV-CYCLE-001)
  function cycleSvg(m, env) {
    env = env || {};
    var acc = hex(env.accent || '#00746E'), panel = tint(acc, 0.93), cell = tint(acc, 0.82), ink = '#222222';
    var nodes = (m.steps || []).slice(0, MAXN), n = nodes.length;
    var cx = W / 2, cy = H / 2 + 4, rx = R0 * 1.38, ry = R0;
    var ang = nodes.map(function (_, i) { return -90 + 360 * i / n; });
    function yOf(a) { var sa = Math.sin(a * Math.PI / 180); return cy + R0 * sa + (sa > 0.5 ? 0.85 * R0 * (1 - sa) : 0); }
    var pts = ang.map(function (a) { return [cx + rx * Math.cos(a * Math.PI / 180), yOf(a)]; });
    function ring(a) { return [cx + rx * Math.cos(a * Math.PI / 180), cy + ry * Math.sin(a * Math.PI / 180)]; }
    function inside(p, k) { return Math.abs(p[0] - pts[k][0]) < CW / 2 + 7 && Math.abs(p[1] - pts[k][1]) < CH / 2 + 7; }
    function f1(v) { return (Math.round(v * 10) / 10).toFixed(1); }
    var s = ['<svg xmlns="http://www.w3.org/2000/svg" width="' + W + '" height="' + H + '" viewBox="0 0 ' + W + ' ' + H + '">',
      '<rect width="' + W + '" height="' + H + '" fill="#ffffff"/>',
      '<ellipse cx="' + cx + '" cy="' + cy + '" rx="' + rx + '" ry="' + ry + '" fill="none" stroke="' + cell + '" stroke-width="10"/>'];
    for (var i = 0; i < n; i++) {
      var j = (i + 1) % n, a0 = ang[i], a1 = ang[i] + 360 / n, g = 0;
      while (inside(ring(a0), i) && g++ < 720) a0 += 0.5;
      g = 0; while (inside(ring(a1), j) && g++ < 720) a1 -= 0.5;
      if (a1 - a0 < 6) continue;
      var p0 = ring(a0), p1 = ring(a1 - 3.5), pt = ring(a1);
      s.push('<path d="M' + f1(p0[0]) + ',' + f1(p0[1]) + ' A' + rx + ',' + ry + ' 0 0 1 ' + f1(p1[0]) + ',' + f1(p1[1]) + '" fill="none" stroke="' + acc + '" stroke-width="2.6" stroke-linecap="round"/>');
      var dx = pt[0] - p1[0], dy = pt[1] - p1[1], ln = Math.sqrt(dx * dx + dy * dy) || 1, ux = dx / ln, uy = dy / ln, bx = pt[0] - ux * 11, by = pt[1] - uy * 11;
      s.push('<path d="M' + f1(pt[0]) + ',' + f1(pt[1]) + ' L' + f1(bx - uy * 6) + ',' + f1(by + ux * 6) + ' L' + f1(bx + uy * 6) + ',' + f1(by - ux * 6) + ' z" fill="' + acc + '"/>');
    }
    // hub: white disc, soft halo, accent ring, accent title (owner 2026-12-19: never a solid dark hub)
    var big = norm(m.name) || '', small = splitTwo(m.note || '', 17);
    s.push('<circle cx="' + cx + '" cy="' + cy + '" r="66" fill="' + cell + '"/>');
    s.push('<circle cx="' + cx + '" cy="' + cy + '" r="58" fill="#ffffff" stroke="' + acc + '" stroke-width="2.2"/>');
    var bfs = fit([big], 18, 100, 0.6), sfs = fit(small, 11.5, 100, 0.52);
    var hubY = small[0] ? cy - 6 : cy + 6;
    if (big) s.push('<text x="' + cx + '" y="' + f1(hubY) + '" text-anchor="middle" font-family="' + FONT + '" font-size="' + bfs + '" font-weight="bold" fill="' + acc + '">' + esc(big) + '</text>');
    if (small[0]) s.push('<text x="' + cx + '" y="' + f1(cy + 14) + '" text-anchor="middle" font-family="' + FONT + '" font-size="' + sfs + '" fill="' + ink + '">' + esc(small[0]) + '</text>');
    if (small[1]) s.push('<text x="' + cx + '" y="' + f1(cy + 29) + '" text-anchor="middle" font-family="' + FONT + '" font-size="' + sfs + '" fill="' + ink + '">' + esc(small[1]) + '</text>');
    nodes.forEach(function (nd, k) {
      var x0 = pts[k][0] - CW / 2, y0 = pts[k][1] - CH / 2, dl = splitTwo(nd.detail || '', 24);
      var tfs = fit([nd.label], 15.5, CW - 44, 0.6), dfs = fit(dl, 12, CW - 22, 0.53);
      s.push('<rect x="' + f1(x0 + 2) + '" y="' + f1(y0 + 3) + '" width="' + CW + '" height="' + CH + '" rx="14" fill="#000000" fill-opacity="0.07"/>');
      s.push('<rect x="' + f1(x0) + '" y="' + f1(y0) + '" width="' + CW + '" height="' + CH + '" rx="14" fill="' + panel + '" stroke="' + acc + '" stroke-width="1.4"/>');
      s.push('<circle cx="' + f1(x0 + 18) + '" cy="' + f1(y0 + 18) + '" r="10" fill="' + acc + '"/>');
      s.push('<text x="' + f1(x0 + 18) + '" y="' + f1(y0 + 22) + '" text-anchor="middle" font-family="' + FONT + '" font-size="11" font-weight="bold" fill="#ffffff">' + (k + 1) + '</text>');
      s.push('<text x="' + f1(x0 + 34) + '" y="' + f1(y0 + 23) + '" font-family="' + FONT + '" font-size="' + tfs + '" font-weight="bold" fill="' + acc + '">' + esc(nd.label) + '</text>');
      if (dl[0]) s.push('<text x="' + f1(x0 + 12) + '" y="' + f1(dl[1] ? y0 + 43 : y0 + 49) + '" font-family="' + FONT + '" font-size="' + dfs + '" fill="' + ink + '">' + esc(dl[0]) + '</text>');
      if (dl[1]) s.push('<text x="' + f1(x0 + 12) + '" y="' + f1(y0 + 58) + '" font-family="' + FONT + '" font-size="' + dfs + '" fill="' + ink + '">' + esc(dl[1]) + '</text>');
    });
    s.push('</svg>');
    return s.join('\n');
  }
  function dataUri(svg) { return 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg); }
  function sentence(m) {
    return ('Cycle' + (m.name ? ': ' + m.name : '') + '. ' + (m.steps || []).slice(0, MAXN).map(function (s, i) {
      return (i + 1) + ' ' + s.label + (s.detail ? ', ' + s.detail : '');
    }).join('; ') + (m.note ? '. ' + m.note : '')).trim();
  }
  function cycleModel(row) { var l = L(), m = l && l.parse ? l.parse(row) : null; return m && m.kind === 'cycle' ? m : null; }

  // app.js rich_block hook (through AntcvLetterDiagram.render): a picture of the cycle, or null
  function render(React, env, row, i) {
    try {
      if (cycleOff()) return null;
      var m = cycleModel(row);
      if (!m) return null;
      return React.createElement('div', {
        key: i, role: 'img', 'aria-label': sentence(m), 'data-antcv-cv-cycle': '1',
        'data-antcv-row-path': 'items.' + i, 'data-antcv-rowalign': 'center', 'data-antcv-rowkey': (row && row._key) || ('items.' + i),
        style: { margin: '6px 0 4px', textAlign: 'center', breakInside: 'avoid', lineHeight: 0 }
      }, React.createElement('img', { src: dataUri(cycleSvg(m, env)), alt: '', 'aria-hidden': true, draggable: false,
        style: { width: '100%', maxWidth: 460, height: 'auto', display: 'inline-block' } }));
    } catch (_) { return null; }
  }

  // ── defaults (no numbers: the facts belong to the candidate, never to the template) ──
  var DEF = {
    en: { head: 'How I work: the delivery cycle', hub: 'Users', note: 'and customers drive every step', steps: [
      ['Listen', 'Users and customers: interviews, demos'], ['Plan', 'Requirements and scope, agreed early'],
      ['Build', 'Small steps, reviewed with the team'], ['Verify', 'Tests and reviews against the need'], ['Improve', 'Lessons fed into the next round']] },
    da: { head: 'Sådan arbejder jeg: leverancecyklussen', hub: 'Brugerne', note: 'og kunderne styrer hvert trin', steps: [
      ['Lyt', 'Brugere og kunder: interviews, demoer'], ['Planlæg', 'Krav og omfang, aftalt tidligt'],
      ['Byg', 'Små skridt, gennemgået med teamet'], ['Verificér', 'Test og review mod behovet'], ['Forbedr', 'Erfaringer ind i næste runde']] },
    sv: { head: 'Så arbetar jag: leveranscykeln', hub: 'Användarna', note: 'och kunderna styr varje steg', steps: [
      ['Lyssna', 'Användare och kunder: intervjuer, demos'], ['Planera', 'Krav och omfattning, tidigt överens'],
      ['Bygg', 'Små steg, granskade med teamet'], ['Verifiera', 'Tester och granskning mot behovet'], ['Förbättra', 'Lärdomar in i nästa runda']] }
  };
  function defaults(lg) {
    var d = DEF[String(lg || 'en').slice(0, 2)] || DEF.en;
    return { head: d.head, model: { kind: 'cycle', name: d.hub, note: d.note, steps: d.steps.map(function (s) { return { label: s[0], detail: s[1] }; }) } };
  }

  // ── stored CV: find / put the cycle (pure on a CV list) ──
  function findCycle(cv) {
    if (!Array.isArray(cv)) return null;
    for (var si = 0; si < cv.length; si++) {
      var s = cv[si];
      if (!s || s.type !== 'rich_block' || !Array.isArray(s.items)) continue;
      for (var ii = 0; ii < s.items.length; ii++) { var m = cycleModel(s.items[ii]); if (m) return { si: si, ii: ii, sec: s, model: m }; }
    }
    return null;
  }
  // a CV list with a cv_cycle section appended (the last main block); the same list when one exists or the model is broken
  function putCycle(cv, model, lg, head) {
    if (!Array.isArray(cv) || findCycle(cv)) return cv;
    var l = L(); if (!l || !l.toText) return cv;
    var row = l.toText({ kind: 'cycle', name: model.name, steps: (model.steps || []).slice(0, MAXN), note: model.note }, lg);
    if (!cycleModel(row)) return cv;
    var sec = { id: SECTION_ID, title: (norm(head) || defaults(lg).head).toUpperCase(), type: 'rich_block', loc: 'main', on: true, leadColon: false, auto: true, items: [row] };
    return cv.concat([sec]);
  }

  // ── LLM suggestion for both diagrams (one call); numbers only when they stand in the source ──
  function cvText(cv) {
    var out = [];
    (cv || []).forEach(function (s) {
      if (!s || s.on === false) return;
      if (typeof s.content === 'string') out.push(s.content);
      (s.items || []).forEach(function (r) { out.push(r && typeof r === 'object' ? (r.b || '') + ' ' + (r.t || '') : String(r || '')); });
      (s.rows || []).forEach(function (r) { if (Array.isArray(r)) out.push(r.join(' ')); });
      (s.roles || []).forEach(function (r) {
        if (!r) return;
        out.push([r.title, r.company, r.results].filter(Boolean).join(' '));
        (r.bullets || []).forEach(function (b) { out.push(typeof b === 'string' ? b : (b && b.t) || ''); });
      });
    });
    return norm(out.join(' \n')).slice(0, 5000);
  }
  function numbersOk(obj, source) {
    var src = norm(source).replace(/[\s,.]/g, '');
    var nums = JSON.stringify(obj || {}).match(/\d+(?:[.,]\d+)?/g) || [];
    return nums.every(function (x) { return src.indexOf(x.replace(/[,.]/g, '')) >= 0; });
  }
  function clean(s, max) { var l = L(); var v = norm(s).replace(/[()|→]/g, ' ').replace(/\s*[–—]\s*/g, ', ').replace(/\s+/g, ' ').trim(); return v.slice(0, max); }
  function prompt(needCl, needCv, lg) {
    var names = { en: 'English', da: 'Danish', sv: 'Swedish', es: 'Spanish', zh: 'Chinese' };
    var parts = [];
    if (needCl) parts.push('"letter": {"kind": "flow" | "loop" | "layers", "name": string, "steps": [{"label": string, "detail": string}], "note": string} = ONE small diagram for the cover letter of what the candidate would do for THIS employer in this job: 3 to 5 steps in order; label 1-3 words (max 18 characters); detail 2-5 words (max 34 characters); name 2-5 words; note empty or one short line');
    if (needCv) parts.push('"cycle": {"hub": string, "hubLine": string, "nodes": [{"title": string, "detail": string}]} = a FIVE-step cycle for the CV of how the candidate works in a role like this one: hub 1-2 words (max 12 characters) naming what drives the cycle, hubLine 3-5 words; each node title 1-2 words (max 14 characters) and detail 4-8 words (max 46 characters) with a real method, tool or result that stands in the CV');
    return 'You design small diagrams for one job application. Return JSON only with ' + (parts.length > 1 ? 'two keys' : 'one key') + ': ' + parts.join('; ') + '. ' +
      'Concrete to the job ad and to the CV; use only numbers that appear in the CV or the job ad; no invented numbers, tools, employers or results; no buzzwords; no dashes, arrows or parentheses inside the strings. Write in ' + (names[lg] || 'English') + '.';
  }
  function ask(secs, needCl, needCv) {
    var lg = lang(), l = L();
    var fb = { letter: needCl && l ? l.template('flow') : null, cycle: needCv ? defaults(lg).model : null, msg: 'template' };
    if (typeof root.__antcvLLM !== 'function') return Promise.resolve(fb);
    var jd = raw('antcv:lastJdText').slice(0, 6000);
    if (norm(jd).length < 120) return Promise.resolve(fb);
    try { if (typeof root.__antcvOverCost === 'function' && root.__antcvOverCost()) return Promise.resolve(fb); } catch (_) {}
    var meta = readJSON('meta') || {}, cvt = cvText(secs.cv);
    var user = 'JOB (' + norm(meta.role) + ', ' + norm(meta.company) + '):\n' + jd + '\n\nTHE CV:\n' + cvt;
    function jparse(r) { try { return JSON.parse(String(r).replace(/^[^{]*/, '').replace(/[^}]*$/, '')); } catch (_) { try { return typeof root.__antcvJsonRepair === 'function' ? root.__antcvJsonRepair(r) : null; } catch (_) { return null; } } }
    // bounded: an init or a call that never settles must not hold the insert (it falls back to the templates)
    function within(p, ms, ok) { return Promise.race([p, new Promise(function (res, rej) { setTimeout(function () { ok ? res() : rej(new Error('timeout')); }, ms); })]); }
    var init = Promise.resolve();
    try { if (typeof root.__antcvLLMInit === 'function') init = within(Promise.resolve(root.__antcvLLMInit()), 8000, true); } catch (_) {}
    return init.then(function () { return within(Promise.resolve(root.__antcvLLM([{ role: 'user', content: user }], prompt(needCl, needCv, lg), { task: 'enrich' })), 60000, false); }).then(function (r) {
      var o = jparse(r) || {}, out = { letter: fb.letter, cycle: fb.cycle, msg: 'llm' }, source = cvt + ' ' + jd;
      var lt = o.letter;
      if (needCl && lt && Array.isArray(lt.steps) && numbersOk(lt, source)) {
        var st = lt.steps.map(function (s) { return { label: clean(s && s.label, 28), detail: clean(s && s.detail, 60) }; }).filter(function (s) { return s.label; }).slice(0, 5);
        if (st.length >= 3) out.letter = { kind: ['flow', 'loop', 'layers'].indexOf(lt.kind) >= 0 ? lt.kind : 'flow', name: clean(lt.name, 60), steps: st, note: clean(lt.note, 90) };
      }
      var cy = o.cycle;
      if (needCv && cy && Array.isArray(cy.nodes) && numbersOk(cy, source)) {
        var nd = cy.nodes.map(function (s) { return { label: clean(s && s.title, 18), detail: clean(s && s.detail, 52) }; }).filter(function (s) { return s.label; }).slice(0, MAXN);
        if (nd.length >= 3 && clean(cy.hub, 14))   /* owner 2026-12-26: 3-5 boxes */ out.cycle = { kind: 'cycle', name: clean(cy.hub, 14), note: clean(cy.hubLine, 40), steps: nd };
      }
      return out;
    }, function () { return fb; });
  }

  // ── writes ──
  function store(fn, action) {
    var secs = readJSON('sections');
    if (!secs || typeof secs !== 'object') return false;
    if (!fn(secs)) return false;
    try { if (root.__antcvPushUndo) root.__antcvPushUndo('Diagrams'); } catch (_) {}
    try { ls().setItem('sections', JSON.stringify(secs)); } catch (_) { return false; }
    try { root.dispatchEvent(new CustomEvent('antcv:sections-updated', { detail: { reason: 'diagrams-default', source: 'diagrams-default', action: action } })); } catch (_) {}
    return true;
  }
  function marginOn() {
    try { if (typeof root.__antcvCvLayoutIs === 'function') return !!root.__antcvCvLayoutIs('margin'); } catch (_) {}
    var v = raw('antcv:cvLayout').replace(/"/g, '');
    return !v || v === 'margin';
  }
  // GEN-SCREEN-001 (owner 2026-12-26, D2): the per-run choice from the upload screen (antcv-gen-screen.js).
  // It only decides whether a run INSERTS a diagram; unlike the kill flags it never hides one that exists.
  // antcv:gen:cv-cycle = 'on' | 'off' (absent: on for the margin layout, off elsewhere);
  // antcv:gen:letter-diagram = 'off' (absent: on).
  function genPref(k) { var v = raw('antcv:gen:' + k).replace(/"/g, ''); return v === 'on' ? true : v === 'off' ? false : null; }
  function cycleWanted() { var p = genPref('cv-cycle'); return p === null ? marginOn() : p; }
  function needs(secs) {
    var l = L();
    var cl = !!(l && !flag('antcv:disable-letter-diagram') && genPref('letter-diagram') !== false && Array.isArray(secs.cl) && l.missing(secs.cl));
    var cv = !!(!cycleOff() && cycleWanted() && Array.isArray(secs.cv) && secs.cv.length && !findCycle(secs.cv));
    return { cl: cl, cv: cv };
  }
  function apply(r, nd, action) {
    var l = L(), lg = lang();
    return store(function (secs) {
      var ch = false;
      if (nd.cl && r.letter && Array.isArray(secs.cl) && !l.findIn(secs.cl)) { var c2 = l.putDiagram(secs.cl, r.letter, null, lg); if (c2 !== secs.cl) { secs.cl = c2; ch = true; } }
      if (nd.cv && r.cycle && Array.isArray(secs.cv) && !findCycle(secs.cv)) { var v2 = putCycle(secs.cv, r.cycle, lg); if (v2 !== secs.cv) { secs.cv = v2; ch = true; } }
      return ch;
    }, action);
  }
  var busy = false;
  function idle(maxMs) {
    var t0 = Date.now();
    return new Promise(function (res) {
      (function poll() {
        var b = false;
        try { b = !!(root._antcvKernelBusy || root._antcvConsensusBusy); } catch (_) {}
        if ((!b && Date.now() - t0 >= 2500) || Date.now() - t0 > maxMs) return res();
        setTimeout(poll, 500);
      })();
    });
  }
  function autoRun() {
    if (busy || autoOff() || !root.document) return Promise.resolve(null);
    busy = true;
    return idle(45000).then(function () {
      var secs = readJSON('sections');
      if (!secs) return null;
      var nd = needs(secs);
      if (!nd.cl && !nd.cv) return null;
      return ask(secs, nd.cl, nd.cv).then(function (r) {
        apply(r, nd, 'auto');
        try { console.info('[diagrams-default] inserted', { letter: nd.cl, cycle: nd.cv, source: r.msg }); } catch (_) {}
        // a stale writer that lands after us drops the rows: put them back once, same content, no new call
        setTimeout(function () { var s2 = readJSON('sections'); if (s2) { var n2 = needs(s2); if ((nd.cl && n2.cl) || (nd.cv && n2.cv)) apply(r, { cl: nd.cl && n2.cl, cv: nd.cv && n2.cv }, 'reapply'); } }, 6000);
        [1500, 4000, 9000].forEach(function (ms) { setTimeout(checkFull, ms); });
        return r;
      });
    }).then(function (r) { busy = false; return r; }, function () { busy = false; return null; });
  }

  // CV-CYCLE-001 "omitted only when page 2 is full": an AUTO cycle the preview puts on page 3+ is switched off once
  var lastFull = 0;
  function checkFull() {
    try {
      if (cycleOff() || raw('doc').replace(/"/g, '') !== 'cv' || !root.document) return;
      var node = root.document.querySelector('[data-antcv-cv-cycle]');
      var pr = node && node.closest ? node.closest('.antcv-page-row') : null;
      if (!pr || !pr.parentNode) { lastFull = 0; return; }
      var rows = Array.prototype.filter.call(pr.parentNode.children, function (c) { return c.classList && c.classList.contains('antcv-page-row'); });
      if (rows.indexOf(pr) < 2) { lastFull = 0; return; }
      if (!lastFull) { lastFull = Date.now(); setTimeout(checkFull, 1200); return; }   // twice, a second apart: a settled layout
      if (Date.now() - lastFull < 1000) return;
      lastFull = 0;
      store(function (secs) {
        var f = findCycle(secs.cv);
        if (!f || f.sec.auto !== true || f.sec.on === false) return false;
        var s = Object.assign({}, f.sec, { on: false, fullOff: true }); delete s.auto;
        secs.cv = secs.cv.slice(); secs.cv[f.si] = s;
        return true;
      }, 'page2-full');
    } catch (_) {}
  }

  // ── export: one PNG per cycle row (same SVG as the preview); bounded, never fails the export ──
  function toPng(svg, scale) {
    return new Promise(function (res) {
      try {
        var d = root.document, img = new root.Image(), done = false;
        var stop = setTimeout(function () { if (!done) { done = true; res(null); } }, 4000);
        img.onload = function () {
          try {
            var c = d.createElement('canvas'); c.width = Math.round(W * scale); c.height = Math.round(H * scale);
            var g = c.getContext('2d'); g.fillStyle = '#ffffff'; g.fillRect(0, 0, c.width, c.height); g.drawImage(img, 0, 0, c.width, c.height);
            var u = c.toDataURL('image/png'); done = true; clearTimeout(stop); res(u.indexOf('base64,') > 0 ? u.split('base64,')[1] : null);
          } catch (_) { done = true; clearTimeout(stop); res(null); }
        };
        img.onerror = function () { done = true; clearTimeout(stop); res(null); };
        img.src = dataUri(svg);
      } catch (_) { res(null); }
    });
  }
  function attachPngs(payload) {
    try {
      if (!payload || !Array.isArray(payload.sections)) return Promise.resolve(payload);
      var st = payload.style || {}, acc = st.mainHeadColor || st.accent || '00746E';
      var jobs = [];
      payload.sections.forEach(function (s) {
        if (!s || s.type !== 'rich_block' || !Array.isArray(s.items)) return;
        if (cycleOff()) { s.items = s.items.filter(function (it) { return !cycleModel(it); }); return; }
        s.items.forEach(function (it) {
          var m = cycleModel(it);
          if (!m || !root.document || !root.Image) return;
          jobs.push(toPng(cycleSvg(m, { accent: /^#/.test(acc) ? acc : '#' + acc }), 2.5).then(function (b64) { if (b64) { it.png = b64; it.pngW = W; it.pngH = H; } }));
        });
      });
      return Promise.race([Promise.all(jobs), new Promise(function (r) { setTimeout(r, 6000); })]).then(function () { return payload; }, function () { return payload; });
    } catch (_) { return Promise.resolve(payload); }
  }

  var API = { version: VERSION, W: W, H: H, SECTION_ID: SECTION_ID, cycleSvg: cycleSvg, render: render, defaults: defaults, findCycle: findCycle,
    putCycle: putCycle, splitTwo: splitTwo, numbersOk: numbersOk, needs: needs, ask: ask, autoRun: autoRun, checkFull: checkFull, attachPngs: attachPngs, prompt: prompt };
  if (root) root.AntcvDiagramsDefault = API;
  if (typeof module !== 'undefined' && module.exports) { module.exports = API; return; }
  if (!root || !root.document || root.__antcvDiagramsDefault === VERSION) return;
  root.__antcvDiagramsDefault = VERSION;
  root.addEventListener('antcv:generation-complete', function () { autoRun(); });
  var ft = null;
  root.addEventListener('antcv:sections-updated', function () { if (ft) clearTimeout(ft); ft = setTimeout(checkFull, 1500); });
})(typeof window !== 'undefined' ? window : (typeof globalThis !== 'undefined' ? globalThis : this));
