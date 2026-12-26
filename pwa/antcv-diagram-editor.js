/* antcv-diagram-editor.js — DIAGRAM-EDITOR-001 (owner 2026-12-26)
 * ============================================================================
 * Owner report: the letter workflow diagram and the CV cycle diagram "cannot" be edited, added to or changed
 * from the sidebar. Design approved 2026-12-26 (notes DESIGN_apptype-panels_diagram-editor):
 * one detail line per step that wraps (no row-grammar change), 3-5 boxes for both diagrams.
 *
 * An inline editor under each diagram's Extras row in the section list (✎ opens it):
 *  - letter: kind Workflow / Loop / Architecture, title, 3-5 steps (title + detail), note;
 *  - cycle:  hub label, hub line, 3-5 steps (title + detail);
 *  - steps: drag (or ↑ ↓) to reorder, − remove, ＋ add, ↻ regenerate this step with AI;
 *  - "Regenerate all with AI" (AntcvDiagramsDefault.ask), "Reset to template";
 *  - NO-ORPHAN-001 check on every text field: a wrapped line that ends on one word or
 *    under 60 % of the line above gets a warning (letter: measured in a full-width mini
 *    preview; cycle: the same two-line split the drawing uses);
 *  - a live mini preview drawn by the same functions as the paper.
 *
 * Save writes ONLY the diagram row's owned fields (b, t, dg) through AntcvLetterDiagram.toText:
 * preview, DOCX (worker renderLetterDiagram / cycle PNG) and PDF all read that row. A hidden
 * diagram stays hidden after Save (the switch owns visibility).
 *
 * WRITES. Only on Save: one sections write, one antcv:sections-updated
 * { source: 'diagram-editor' }, an undo step. Typing writes nothing.
 * Kill switch: localStorage['antcv:disable-diagram-editor'] = '1'.
 */
(function () {
  'use strict';
  var VERSION = '1.51.7349-diagram-editor';
  if (typeof window === 'undefined') return;
  try { if (localStorage.getItem('antcv:disable-diagram-editor') === '1') return; } catch (_) { return; }

  var MIN = 3, MAX = 5;
  var LIM = { letter: { label: 28, detail: 60, name: 60, note: 90 }, cycle: { label: 18, detail: 52, name: 14, note: 40 } };
  var T = {
    edit: { en: 'Edit', da: 'Redigér', sv: 'Redigera', no: 'Rediger', es: 'Editar', zh: '编辑' },
    kind: { en: 'Kind', da: 'Type', sv: 'Typ', no: 'Type', es: 'Tipo', zh: '类型' },
    title: { en: 'Title', da: 'Titel', sv: 'Titel', no: 'Tittel', es: 'Título', zh: '标题' },
    note: { en: 'Note under the diagram', da: 'Note under diagrammet', sv: 'Not under diagrammet', no: 'Merknad under diagrammet', es: 'Nota bajo el diagrama', zh: '图下注释' },
    hub: { en: 'Hub (centre)', da: 'Midte (hub)', sv: 'Mitt (nav)', no: 'Midten (nav)', es: 'Centro', zh: '中心' },
    hubLine: { en: 'Hub line', da: 'Hub-linje', sv: 'Navrad', no: 'Navlinje', es: 'Línea central', zh: '中心说明' },
    steps: { en: 'Steps (3–5) · drag to reorder', da: 'Trin (3–5) · træk for at flytte', sv: 'Steg (3–5) · dra för att flytta', no: 'Trinn (3–5) · dra for å flytte', es: 'Pasos (3–5) · arrastra para ordenar', zh: '步骤（3–5）· 拖动排序' },
    stepTitle: { en: 'Step title', da: 'Trinnets titel', sv: 'Stegets titel', no: 'Trinnets tittel', es: 'Título del paso', zh: '步骤标题' },
    detail: { en: 'Detail (wraps to two lines)', da: 'Detalje (brydes på to linjer)', sv: 'Detalj (bryts på två rader)', no: 'Detalj (brytes på to linjer)', es: 'Detalle (dos líneas)', zh: '详情（两行）' },
    add: { en: '＋ Step', da: '＋ Trin', sv: '＋ Steg', no: '＋ Trinn', es: '＋ Paso', zh: '＋ 步骤' },
    remove: { en: 'Remove step', da: 'Fjern trin', sv: 'Ta bort steg', no: 'Fjern trinn', es: 'Quitar paso', zh: '删除步骤' },
    up: { en: 'Move up', da: 'Flyt op', sv: 'Flytta upp', no: 'Flytt opp', es: 'Subir', zh: '上移' },
    down: { en: 'Move down', da: 'Flyt ned', sv: 'Flytta ned', no: 'Flytt ned', es: 'Bajar', zh: '下移' },
    regen1: { en: 'Regenerate this step with AI', da: 'Generér dette trin med AI', sv: 'Generera steget med AI', no: 'Generer trinnet med AI', es: 'Regenerar este paso con IA', zh: '用AI重写此步' },
    regenAll: { en: '↻ Regenerate all with AI', da: '↻ Generér alle med AI', sv: '↻ Generera alla med AI', no: '↻ Generer alle med AI', es: '↻ Regenerar todo con IA', zh: '↻ 用AI全部重写' },
    reset: { en: '⟲ Reset to template', da: '⟲ Nulstil til skabelon', sv: '⟲ Återställ till mall', no: '⟲ Tilbakestill til mal', es: '⟲ Volver a la plantilla', zh: '⟲ 恢复模板' },
    save: { en: 'Save', da: 'Gem', sv: 'Spara', no: 'Lagre', es: 'Guardar', zh: '保存' },
    cancel: { en: 'Cancel', da: 'Annullér', sv: 'Avbryt', no: 'Avbryt', es: 'Cancelar', zh: '取消' },
    orphan: { en: 'the last line is one word or very short: shorten or ↻', da: 'sidste linje er ét ord eller meget kort: forkort eller ↻', sv: 'sista raden är ett ord eller mycket kort: korta eller ↻', no: 'siste linje er ett ord eller svært kort: forkort eller ↻', es: 'la última línea es una palabra o muy corta: acorta o ↻', zh: '末行只有一个词或过短：请缩短或↻' },
    saved: { en: 'Saved: preview, DOCX and PDF use it.', da: 'Gemt: forhåndsvisning, DOCX og PDF bruger det.', sv: 'Sparat: förhandsvisning, DOCX och PDF använder det.', no: 'Lagret: forhåndsvisning, DOCX og PDF bruker det.', es: 'Guardado: vista previa, DOCX y PDF lo usan.', zh: '已保存：预览、DOCX和PDF均使用。' },
    needSteps: { en: 'Fill in at least 3 step titles.', da: 'Udfyld mindst 3 trin-titler.', sv: 'Fyll i minst 3 stegtitlar.', no: 'Fyll inn minst 3 trinntitler.', es: 'Rellena al menos 3 títulos de paso.', zh: '请至少填写3个步骤标题。' },
    working: { en: 'Asking the AI…', da: 'Spørger AI…', sv: 'Frågar AI…', no: 'Spør AI…', es: 'Consultando la IA…', zh: '正在询问AI…' },
    aiDone: { en: 'AI suggestion loaded: check it, then Save.', da: 'AI-forslag hentet: tjek det, og tryk Gem.', sv: 'AI-förslag hämtat: kontrollera och spara.', no: 'AI-forslag hentet: sjekk det, og lagre.', es: 'Sugerencia de IA cargada: revísala y guarda.', zh: '已载入AI建议：检查后保存。' },
    noAi: { en: 'AI is not available (no model or no job ad): the template was used.', da: 'AI er ikke tilgængelig (ingen model eller intet jobopslag): skabelonen blev brugt.', sv: 'AI är inte tillgänglig: mallen användes.', no: 'AI er ikke tilgjengelig: malen ble brukt.', es: 'La IA no está disponible: se usó la plantilla.', zh: 'AI不可用：已使用模板。' },
    aiFail: { en: 'The AI answer was not usable: nothing changed.', da: 'AI-svaret kunne ikke bruges: intet blev ændret.', sv: 'AI-svaret gick inte att använda.', no: 'AI-svaret kunne ikke brukes.', es: 'La respuesta de la IA no sirvió.', zh: 'AI回答不可用，未更改。' },
    resetDone: { en: 'Template loaded: Save to keep it.', da: 'Skabelon hentet: tryk Gem for at beholde den.', sv: 'Mall laddad: spara för att behålla.', no: 'Mal lastet: lagre for å beholde.', es: 'Plantilla cargada: guarda para mantenerla.', zh: '已载入模板：保存以保留。' }
  };
  var KIND_NAMES = { flow: { en: 'Workflow', da: 'Arbejdsgang' }, loop: { en: 'Loop', da: 'Kredsløb' }, layers: { en: 'Architecture', da: 'Arkitektur' } };

  function raw(k) { try { return String(localStorage.getItem(k) || ''); } catch (_) { return ''; } }
  function readJSON(k) { try { return JSON.parse(localStorage.getItem(k) || 'null'); } catch (_) { return null; } }
  function lang() { var v = raw('language').replace(/["']/g, '').toLowerCase().slice(0, 2); return v || 'en'; }
  function tr(k, L) { var e = T[k] || {}; L = L || lang(); return e[L] || ((L === 'sv' || L === 'no') ? null : null) || e.en || k; }
  function LD() { return window.AntcvLetterDiagram || null; }
  function DD() { return window.AntcvDiagramsDefault || null; }
  function DC() { return window.AntcvDiagramControls || null; }
  function norm(s) { return String(s == null ? '' : s).replace(/\s+/g, ' ').trim(); }
  function words(s) { return norm(s).split(' ').filter(Boolean); }
  function kindName(k, L) { var l = LD(); var x = l && l.LEADS && l.LEADS[k]; return (x && (x[L] || x.en)) || (KIND_NAMES[k] && (KIND_NAMES[k][L] || KIND_NAMES[k].en)) || k; }

  // ── state ────────────────────────────────────────────────────────────────────────────
  var open = null;          // 'letter' | 'cycle' | null
  var draft = null;         // { kind, name, note, steps: [{label, detail}] }
  var status = '';          // a status line (already in the UI language)
  var busy = false;
  var stats = { writes: 0, opens: 0, builds: 0 };

  function cur(doc) { var s = readJSON('sections'); return s && Array.isArray(s[doc]) ? s[doc] : []; }
  function stored(which) {
    var c = DC(); if (!c) return null;
    var f = which === 'letter' ? c.findLetter(cur('cl')) : c.findCycle(cur('cv'));
    return f ? f.model : null;
  }
  function template(which) {
    if (which === 'letter') { var l = LD(); return l && l.template ? l.template('flow') : { kind: 'flow', name: '', note: '', steps: [] }; }
    var d = DD(); return d && d.defaults ? d.defaults(lang()).model : { kind: 'cycle', name: '', note: '', steps: [] };
  }
  function copy(m, which) {
    m = m || {};
    var lim = LIM[which];
    return { kind: which === 'cycle' ? 'cycle' : (['flow', 'loop', 'layers'].indexOf(m.kind) >= 0 ? m.kind : 'flow'),
      name: norm(m.name).slice(0, lim.name), note: norm(m.note).slice(0, lim.note),
      steps: (m.steps || []).slice(0, MAX).map(function (s) { return { label: norm(s && s.label).slice(0, lim.label), detail: norm(s && s.detail).slice(0, lim.detail) }; }) };
  }
  function model() {
    var steps = draft.steps.map(function (s) { return { label: norm(s.label), detail: norm(s.detail) }; }).filter(function (s) { return s.label; });
    return { kind: draft.kind, name: norm(draft.name), note: norm(draft.note), steps: steps };
  }

  function toggle(which) {
    if (open === which) { open = null; draft = null; status = ''; }
    else { open = which; draft = copy(stored(which) || template(which), which); status = ''; stats.opens++; }
    refreshList();
  }
  function refreshList() { var X = window.AntcvSectionListExtras; try { if (X && X.run) X.run(); } catch (_) {} }

  // ── save (owned row fields only) ─────────────────────────────────────────────────────
  function rowFor(m, lg) { var l = LD(); return l.toText(m, lg); }
  function save() {
    var l = LD(), d = DD(), c = DC(); if (!l || !c) return false;
    var m = model(), lg = lang();
    if (m.steps.length < MIN) { status = tr('needSteps'); redraw(); return false; }
    var doc = open === 'letter' ? 'cl' : 'cv';
    var secs = readJSON('sections');
    if (!secs || !Array.isArray(secs[doc])) return false;
    var list = secs[doc], next = null, row = rowFor(m, lg);
    if (!l.parse(row)) { status = tr('needSteps'); redraw(); return false; }
    var f = open === 'letter' ? c.findLetter(list) : c.findCycle(list);
    if (f) {
      var old = f.sec.items[f.ii] || {};
      if (norm(old.b) === norm(row.b) && norm(old.t) === norm(row.t) && old.dg === row.dg) { status = tr('saved'); redraw(); return true; }
      var items = f.sec.items.slice(); items[f.ii] = Object.assign({}, old, row);
      var sec = Object.assign({}, f.sec, { items: items }); if (open === 'cycle') delete sec.auto;
      next = list.slice(); next[f.si] = sec;
    } else if (open === 'letter') {
      next = l.putDiagram(list, m, null, lg); if (next === list) next = null;
    } else if (d && d.putCycle) {
      next = d.putCycle(list, m, lg); if (next === list) next = null;
      if (next) { var last = Object.assign({}, next[next.length - 1]); delete last.auto; next = next.slice(); next[next.length - 1] = last; }
    }
    if (!next) return false;
    try { if (window.__antcvPushUndo) window.__antcvPushUndo('Diagram'); } catch (_) {}
    secs[doc] = next;
    try { localStorage.setItem('sections', JSON.stringify(secs)); } catch (_) { return false; }
    stats.writes++;
    try { window.dispatchEvent(new CustomEvent('antcv:sections-updated', { detail: { reason: 'diagram-editor', source: 'diagram-editor', action: open } })); } catch (_) {}
    status = tr('saved'); redraw();
    return true;
  }

  // ── AI ───────────────────────────────────────────────────────────────────────────────
  function within(p, ms) { return Promise.race([p, new Promise(function (_, rej) { setTimeout(function () { rej(new Error('timeout')); }, ms); })]); }
  function llmReady() { return typeof window.__antcvLLM === 'function' && norm(raw('antcv:lastJdText')).length >= 120; }
  function regenAll() {
    var d = DD(); if (!d || !d.ask || busy) return;
    var secs = readJSON('sections') || {}, which = open;
    busy = true; status = tr('working'); redraw();
    d.ask(secs, which === 'letter', which === 'cycle').then(function (r) {
      busy = false; if (open !== which) return;
      var m = which === 'letter' ? r && r.letter : r && r.cycle;
      if (m) draft = copy(m, which);
      status = r && r.msg === 'llm' ? tr('aiDone') : tr('noAi');
      redraw();
    }, function () { busy = false; status = tr('aiFail'); redraw(); });
  }
  function sourceText() {
    var out = [raw('antcv:lastJdText').slice(0, 5000)];
    var s = readJSON('sections') || {};
    (s.cv || []).forEach(function (sec) {
      if (!sec || sec.on === false) return;
      (sec.items || []).forEach(function (r) { out.push(r && typeof r === 'object' ? (r.b || '') + ' ' + (r.t || '') : String(r || '')); });
      (sec.roles || []).forEach(function (r) { if (r) { out.push([r.title, r.company, r.results].join(' ')); (r.bullets || []).forEach(function (b) { out.push(typeof b === 'string' ? b : (b && b.t) || ''); }); } });
    });
    return norm(out.join(' \n')).slice(0, 9000);
  }
  function regenStep(i) {
    if (busy || !draft || !draft.steps[i]) return;
    var which = open, lim = LIM[which], L = lang();
    if (!llmReady()) { status = tr('noAi'); redraw(); return; }
    var names = { en: 'English', da: 'Danish', sv: 'Swedish', no: 'Norwegian', es: 'Spanish', zh: 'Chinese' };
    var m = model();
    var sys = 'You rewrite ONE step of a small diagram in a job application. Return JSON only: {"label": string, "detail": string}. ' +
      'label at most ' + lim.label + ' characters, detail at most ' + lim.detail + ' characters and it must wrap into two balanced lines (never one word alone on the last line). ' +
      'Concrete to the job ad and the CV; use only numbers that appear in them; no buzzwords; no dashes, arrows or parentheses. Write in ' + (names[L] || 'English') + '.';
    var user = 'DIAGRAM (' + (which === 'cycle' ? 'cycle, hub "' + m.name + '"' : m.kind + ', "' + m.name + '"') + '):\n' +
      draft.steps.map(function (s, k) { return (k + 1) + '. ' + s.label + ' | ' + s.detail + (k === i ? '   <- REWRITE THIS STEP' : ''); }).join('\n') +
      '\n\nSOURCE (job ad and CV):\n' + sourceText();
    busy = true; status = tr('working'); redraw();
    var init = Promise.resolve();
    try { if (typeof window.__antcvLLMInit === 'function') init = within(Promise.resolve(window.__antcvLLMInit()), 8000).catch(function () {}); } catch (_) {}
    init.then(function () { return within(Promise.resolve(window.__antcvLLM([{ role: 'user', content: user }], sys, { task: 'enrich' })), 60000); }).then(function (r) {
      busy = false; if (open !== which || !draft) return;
      var o = null; try { o = JSON.parse(String(r).replace(/^[^{]*/, '').replace(/[^}]*$/, '')); } catch (_) {}
      var d = DD(), ok = o && norm(o.label) && (!d || !d.numbersOk || d.numbersOk(o, sourceText() + ' ' + JSON.stringify(m)));
      if (!ok) { status = tr('aiFail'); redraw(); return; }
      draft.steps[i] = { label: norm(o.label).replace(/[()|→]/g, ' ').slice(0, lim.label).trim(), detail: norm(o.detail).replace(/[()|→]/g, ' ').slice(0, lim.detail).trim() };
      status = tr('aiDone'); redraw();
    }, function () { busy = false; status = tr('aiFail'); redraw(); });
  }
  function reset() { if (!open) return; draft = copy(template(open), open); status = tr('resetDone'); redraw(); }

  // ── NO-ORPHAN-001 ────────────────────────────────────────────────────────────────────
  function splitOrphan(lines) {   // [a, b] from the cycle's own two-line split
    if (!lines || !lines[1]) return false;
    return words(lines[1]).length < 2 || lines[1].length < 0.6 * lines[0].length;
  }
  function cycleWarnings(m) {
    var d = DD(), out = {}; if (!d || !d.splitTwo) return out;
    m.steps.forEach(function (s, i) { if (splitOrphan(d.splitTwo(s.detail || '', 24))) out['detail-' + i] = 1; });
    if (splitOrphan(d.splitTwo(m.note || '', 17))) out.note = 1;
    return out;
  }
  // letter: measure each wrapped text node of the full-width mini preview
  function lastLineOrphan(node) {
    var tn = node.firstChild; if (!tn || tn.nodeType !== 3) return false;
    var txt = tn.textContent, n = txt.length; if (n < 2) return false;
    var r = document.createRange();
    function top(i) { r.setStart(tn, i); r.setEnd(tn, i + 1); var b = r.getClientRects()[0]; return b ? Math.round(b.top) : null; }
    var tops = {}, firstTop = top(0), lastTop = top(n - 1);
    if (firstTop == null || lastTop == null || firstTop === lastTop) return false;
    var start = n - 1; while (start > 0 && top(start - 1) === lastTop) start--;
    var prevStart = start - 1; var prevTop = top(prevStart); while (prevStart > 0 && top(prevStart - 1) === prevTop) prevStart--;
    var last = txt.slice(start).trim(), prev = txt.slice(prevStart, start).trim();
    tops = null;
    return words(last).length < 2 || (prev && last.length < 0.6 * prev.length);
  }

  // ── DOM ──────────────────────────────────────────────────────────────────────────────
  function h(tag, attrs, kids) {
    var e = document.createElement(tag);
    if (attrs) Object.keys(attrs).forEach(function (k) {
      var v = attrs[k]; if (v == null || v === false) return;
      if (k === 'on') Object.keys(v).forEach(function (ev) { e.addEventListener(ev, v[ev]); });
      else if (k === 'text') e.textContent = v;
      else e.setAttribute(k, v === true ? '' : String(v));
    });
    (kids || []).forEach(function (c) { if (c) e.appendChild(c); });
    return e;
  }
  function toDom(n) {
    var el = document.createElement('div');
    for (var p in n.style) { var v = n.style[p]; el.style[p] = typeof v === 'number' && !/^(opacity|fontWeight|lineHeight|flex|order|zIndex)$/.test(p) ? v + 'px' : v; }
    if (n.text != null) el.textContent = n.text; else (n.kids || []).forEach(function (c) { el.appendChild(toDom(c)); });
    if (n.k === 'l' || n.k === 'd') el.setAttribute('data-dg-t', n.k);
    return el;
  }
  function previewEnv() {
    var env = { accent: '#00746E', size: 13 };
    try {
      var live = document.querySelector('[data-antcv-preview-paper] [data-antcv-letter-diagram-row]');
      var head = live && live.firstChild;
      if (head) { var cs = getComputedStyle(head); env.accent = cs.color; env.font = cs.fontFamily; env.size = parseFloat(cs.fontSize) || 13; }
      else {
        // the paper's cycle <img>: its card stroke is the accent the app passed in
        var img = document.querySelector('[data-antcv-preview-paper] [data-antcv-cv-cycle] img, [data-antcv-preview-paper] img[data-antcv-cv-cycle]');
        var src = img ? decodeURIComponent(img.getAttribute('src') || '') : '';
        var m = /stroke="(#[0-9a-fA-F]{6})" stroke-width="1\.4"/.exec(src);
        if (m) env.accent = m[1];
      }
    } catch (_) {}
    return env;
  }
  function paperWidth() {
    try {
      var live = document.querySelector('[data-antcv-preview-paper] [data-antcv-letter-diagram-row]');
      if (live && live.getBoundingClientRect().width > 200) return live.getBoundingClientRect().width;
      var main = document.querySelector('[data-antcv-preview-paper] [data-antcv-document-main]') || document.querySelector('[data-antcv-preview-paper]');
      var w = main ? main.getBoundingClientRect().width - 40 : 0;
      return w > 300 ? w : 640;
    } catch (_) { return 640; }
  }

  var root = null, timer = 0;
  function redraw() { if (root && root.isConnected) fill(root); else refreshList(); }
  function field(key, label, value, max, onInput, warnKey, warns) {
    return h('label', { 'data-dg-field': key }, [
      h('span', { 'data-dg-lab': '1', text: label }),
      h('span', { 'data-dg-cnt': '1', text: String(value || '').length + '/' + max }),
      h('input', { type: 'text', value: value || '', maxlength: String(max), 'data-dg-key': key, on: { input: function (e) {
        onInput(e.target.value); var c = e.target.parentNode.querySelector('[data-dg-cnt]'); if (c) c.textContent = e.target.value.length + '/' + max; schedulePreview();
      } } }),
      h('span', { 'data-dg-warn': warnKey || key, hidden: !(warns && warns[warnKey || key]), text: '⚠ ' + tr('orphan') })
    ]);
  }
  var dragFrom = -1;
  function move(from, to) {
    if (from === to || from < 0 || to < 0 || from >= draft.steps.length || to >= draft.steps.length) return;
    var s = draft.steps.splice(from, 1)[0]; draft.steps.splice(to, 0, s); redraw();
  }
  function fill(box) {
    stats.builds++;
    var L = lang(), which = open, lim = LIM[which];
    var keep = document.activeElement && box.contains(document.activeElement) ? document.activeElement.getAttribute('data-dg-key') : null;
    var caret = keep ? document.activeElement.selectionStart : null;
    while (box.firstChild) box.removeChild(box.firstChild);
    var warns = which === 'cycle' ? cycleWarnings(model()) : {};
    if (which === 'letter') {
      var seg = h('div', { 'data-dg-seg': '1', role: 'radiogroup', 'aria-label': tr('kind', L) });
      ['flow', 'loop', 'layers'].forEach(function (k) {
        seg.appendChild(h('button', { type: 'button', role: 'radio', 'aria-checked': String(draft.kind === k), 'data-kind': k, text: kindName(k, L),
          on: { click: function () { draft.kind = k; redraw(); } } }));
      });
      box.appendChild(h('div', { 'data-dg-lab': '1', text: tr('kind', L) }));
      box.appendChild(seg);
      box.appendChild(field('name', tr('title', L), draft.name, lim.name, function (v) { draft.name = v; }));
    } else {
      box.appendChild(field('name', tr('hub', L), draft.name, lim.name, function (v) { draft.name = v; }));
      box.appendChild(field('note', tr('hubLine', L), draft.note, lim.note, function (v) { draft.note = v; }, 'note', warns));
    }
    box.appendChild(h('div', { 'data-dg-lab': '1', text: tr('steps', L) }));
    draft.steps.forEach(function (s, i) {
      var card = h('div', { 'data-dg-step': String(i), draggable: 'true', on: {
        dragstart: function (e) { dragFrom = i; try { e.dataTransfer.effectAllowed = 'move'; e.dataTransfer.setData('text/plain', String(i)); } catch (_) {} },
        dragover: function (e) { e.preventDefault(); }, drop: function (e) { e.preventDefault(); move(dragFrom, i); dragFrom = -1; } } }, [
        h('span', { 'data-dg-num': '1', 'aria-hidden': 'true', text: '⠿ ' + (i + 1) }),
        h('div', { 'data-dg-fields': '1' }, [
          field('label-' + i, tr('stepTitle', L), s.label, lim.label, function (v) { draft.steps[i].label = v; }),
          field('detail-' + i, tr('detail', L), s.detail, lim.detail, function (v) { draft.steps[i].detail = v; }, 'detail-' + i, warns)
        ]),
        h('div', { 'data-dg-tools': '1' }, [
          h('button', { type: 'button', title: tr('up', L), 'aria-label': tr('up', L) + ' ' + (i + 1), disabled: i === 0, text: '↑', on: { click: function () { move(i, i - 1); } } }),
          h('button', { type: 'button', title: tr('down', L), 'aria-label': tr('down', L) + ' ' + (i + 1), disabled: i === draft.steps.length - 1, text: '↓', on: { click: function () { move(i, i + 1); } } }),
          h('button', { type: 'button', title: tr('regen1', L), 'aria-label': tr('regen1', L) + ' ' + (i + 1), disabled: busy, text: '↻', on: { click: function () { regenStep(i); } } }),
          h('button', { type: 'button', title: tr('remove', L), 'aria-label': tr('remove', L) + ' ' + (i + 1), disabled: draft.steps.length <= MIN, text: '−', on: { click: function () { draft.steps.splice(i, 1); redraw(); } } })
        ])
      ]);
      box.appendChild(card);
    });
    box.appendChild(h('div', { 'data-dg-row': '1' }, [
      h('button', { type: 'button', disabled: draft.steps.length >= MAX, text: tr('add', L), on: { click: function () { draft.steps.push({ label: '', detail: '' }); redraw(); } } }),
      h('button', { type: 'button', disabled: busy, text: tr('regenAll', L), on: { click: regenAll } }),
      h('button', { type: 'button', text: tr('reset', L), on: { click: reset } })
    ]));
    if (which === 'letter') box.appendChild(field('note', tr('note', L), draft.note, lim.note, function (v) { draft.note = v; }));
    box.appendChild(h('div', { 'data-dg-mini': which }));
    box.appendChild(h('div', { 'data-dg-row': '1' }, [
      h('button', { type: 'button', 'data-dg-main': '1', disabled: busy, text: tr('save', L), on: { click: save } }),
      h('button', { type: 'button', text: tr('cancel', L), on: { click: function () { toggle(which); } } })
    ]));
    box.appendChild(h('div', { 'data-dg-status': '1', role: 'status', 'aria-live': 'polite', text: status }));
    drawPreview(box);
    if (keep) setTimeout(function () { var x = box.querySelector('[data-dg-key="' + keep + '"]'); if (x) { x.focus(); try { if (caret != null) x.setSelectionRange(caret, caret); } catch (_) {} } }, 0);
  }
  function schedulePreview() { clearTimeout(timer); timer = setTimeout(function () { if (root && root.isConnected) drawPreview(root); }, 160); }
  function setWarn(box, key, on) { var w = box.querySelector('[data-dg-warn="' + key + '"]'); if (w) { if (on) w.removeAttribute('hidden'); else w.setAttribute('hidden', ''); } }
  function drawPreview(box) {
    var mini = box.querySelector('[data-dg-mini]'); if (!mini || !draft) return;
    while (mini.firstChild) mini.removeChild(mini.firstChild);
    var m = model(), env = previewEnv();
    if (m.steps.length < MIN) return;
    if (open === 'cycle') {
      var d = DD(); if (!d || !d.cycleSvg) return;
      mini.appendChild(h('img', { alt: '', src: 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(d.cycleSvg(m, { accent: env.accent })) }));
      var w = cycleWarnings(m);
      m.steps.forEach(function (_, i) { setWarn(box, 'detail-' + i, !!w['detail-' + i]); });
      setWarn(box, 'note', !!w.note);
      return;
    }
    var l = LD(); if (!l || !l.tree) return;
    var full = paperWidth(), avail = Math.max(200, (mini.getBoundingClientRect().width || 320) - 2), k = Math.min(1, avail / full);
    var stage = h('div', { 'data-dg-stage': '1' }); stage.style.width = full + 'px'; stage.style.transform = 'scale(' + k + ')'; stage.style.transformOrigin = '0 0';
    stage.appendChild(toDom(l.tree(m, env)));
    mini.appendChild(stage);
    mini.style.height = Math.ceil(stage.getBoundingClientRect().height) + 4 + 'px';
    // measure: the first [data-dg-t=d] under the i-th step cell is step i's detail
    var cells = stage.querySelectorAll('[data-dg-t="d"]'), labels = stage.querySelectorAll('[data-dg-t="l"]');
    var withDetail = m.steps.map(function (s, i) { return s.detail ? i : -1; }).filter(function (i) { return i >= 0; });
    var map = {}; withDetail.forEach(function (stepI, n) { map[stepI] = cells[n]; });
    draft.steps.forEach(function (s, i) {
      var vis = m.steps.indexOf(m.steps.filter(function (x) { return x.label === norm(s.label) && x.detail === norm(s.detail); })[0]);
      setWarn(box, 'detail-' + i, vis >= 0 && map[vis] ? lastLineOrphan(map[vis]) : false);
    });
    void labels;
  }

  function panel(which, L) {
    if (open !== which || !draft) return null;
    var box = h('div', { 'data-antcv-dg-editor': which, role: 'group', 'aria-label': tr('edit', L) });
    root = box;
    fill(box);
    return box;
  }
  function css() {
    if (document.getElementById('antcv-dg-editor-css')) return;
    var s = document.createElement('style'); s.id = 'antcv-dg-editor-css';
    s.textContent = [
      '[data-antcv-dg-editor]{margin:-2px 0 8px;padding:8px;border:1px solid #01777b;border-top:0;border-radius:0 0 9px 9px;background:#fff;font:12px/1.35 "Segoe UI",Calibri,Arial,sans-serif;color:#16302f}',
      '[data-antcv-dg-editor] [data-dg-lab]{font-size:11px;color:#55706f;margin:6px 0 2px;display:inline-block}',
      '[data-antcv-dg-editor] label{display:block;position:relative}',
      '[data-antcv-dg-editor] [data-dg-cnt]{position:absolute;right:2px;top:6px;font-size:10px;color:#8aa}',
      '[data-antcv-dg-editor] input{display:block;width:100%;box-sizing:border-box;border:1px solid #c9dcdb;border-radius:6px;padding:4px 7px;font:inherit;background:#fff;color:inherit}',
      '[data-antcv-dg-editor] input:focus{outline:2px solid #01777b;outline-offset:0}',
      '[data-antcv-dg-editor] [data-dg-warn]{display:block;color:#a35f00;font-size:11px;margin-top:2px}',
      '[data-antcv-dg-editor] [data-dg-warn][hidden]{display:none}',
      '[data-antcv-dg-editor] [data-dg-seg]{display:flex;border:1px solid #c9dcdb;border-radius:7px;overflow:hidden}',
      '[data-antcv-dg-editor] [data-dg-seg] button{flex:1;border:0;background:#fff;padding:4px 6px;font:inherit;cursor:pointer;color:inherit}',
      '[data-antcv-dg-editor] [data-dg-seg] button[aria-checked="true"]{background:#01777b;color:#fff}',
      '[data-antcv-dg-editor] [data-dg-step]{display:grid;grid-template-columns:28px 1fr 24px;gap:6px;align-items:start;border:1px solid #e1e9e9;border-radius:8px;padding:5px;margin:4px 0;background:#fbfdfd}',
      '[data-antcv-dg-editor] [data-dg-num]{font-weight:700;color:#01777b;cursor:grab;padding-top:22px;font-size:11px}',
      '[data-antcv-dg-editor] [data-dg-tools]{display:flex;flex-direction:column;gap:2px;padding-top:18px}',
      '[data-antcv-dg-editor] [data-dg-tools] button{border:1px solid #d5e2e2;background:#fff;border-radius:5px;font-size:11px;line-height:1;padding:3px 0;cursor:pointer;color:#16302f}',
      '[data-antcv-dg-editor] button:disabled{opacity:.45;cursor:default}',
      '[data-antcv-dg-editor] [data-dg-row]{display:flex;gap:6px;flex-wrap:wrap;margin-top:7px}',
      '[data-antcv-dg-editor] [data-dg-row] button{border:1px solid #c9dcdb;background:#fff;border-radius:7px;padding:4px 9px;font:inherit;cursor:pointer;color:inherit}',
      '[data-antcv-dg-editor] [data-dg-row] button[data-dg-main]{background:#01777b;border-color:#01777b;color:#fff}',
      '[data-antcv-dg-editor] [data-dg-mini]{margin-top:8px;background:#eef6f6;border-radius:6px;padding:4px;overflow:hidden;min-height:20px}',
      '[data-antcv-dg-editor] [data-dg-mini] img{display:block;width:100%;height:auto}',
      '[data-antcv-dg-editor] [data-dg-status]{margin-top:6px;font-size:11px;color:#55706f;min-height:14px}',
      '[data-antcv-sl-extras] button[data-antcv-sl-edit]{border:1px solid #c9dcdb;background:#fff;border-radius:6px;padding:2px 7px;margin-right:6px;cursor:pointer;color:#01777b;font-size:12px}',
      '[data-antcv-sl-extras] button[data-antcv-sl-edit][aria-expanded="true"]{background:#01777b;color:#fff;border-color:#01777b}'
    ].join('\n');
    (document.head || document.documentElement).appendChild(s);
  }

  window.AntcvDiagramEditor = { version: VERSION, toggle: toggle, isOpen: function (w) { return open === w; }, panel: panel, save: save, reset: reset,
    regenAll: regenAll, regenStep: regenStep, draft: function () { return draft; }, stats: stats,
    _cycleWarnings: cycleWarnings, _splitOrphan: splitOrphan, _labels: T, MIN: MIN, MAX: MAX, LIM: LIM };
  css();
  refreshList();
})();
