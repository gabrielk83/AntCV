/* antcv-section-list-groups.js — SECTION-LIST-GROUPS-001 (owner 2026-12-24)
 * ============================================================================
 * Owner: "many sections added in recent updates are not visible in the preview editor's
 * sidebar section list" and "the sidebar editor needs modernising".
 *
 * Inventory (2026-12-24, every loaded sidecar + the export projection): the list
 * (app.src.js ~21508, rows from component Ie ~11881) shows STORED sections only, and it
 * DROPS any section window.AntcvExportHiddenSection hides (publications and patents on a
 * non-research targeted job). What the preview and the DOCX show besides those rows:
 *
 *   block in preview / DOCX           where it comes from                  list entry before
 *   ------------------------------    -----------------------------------  ----------------
 *   Requirement match table           stored core_comp (CV) / bring (CL)   as CORE COMPETENCIES
 *   Proof points                      stored proof_points (sidecar-made)   only when stored
 *   Communication row                 stored accessibility, retitled       under its stored title
 *   Foreningsarbejde row              a volunteer role / interests row     none (it is a row)
 *   Interests strip                   stored interests, capped             as INTERESTS
 *   Earlier career                    roles past 6, folded (academy)       none (synthesized)
 *   Patent (sidebar)                  the patent line in publications      none (synthesized)
 *   Publications / patents section    stored, export-hidden for this job   REMOVED from the list
 *   Sections the house format hides   academy projection (stylesheet)      shown as ON, not in preview
 *   CV cycle diagram (page 2)         diagrams session (DIAGRAMS-DEFAULT)  none: registers here
 *   Letter diagram (CL)               a row in a CL rich_block             none (it is a row)
 *   "Research page"                   not found in pwa/ on 2026-12-24      -
 *
 * This sidecar, with no write to `sections` and no event storm:
 *   1. Group headers read in the CV's language: Header / Side panel / Main column
 *      (DA Hoved / Sidepanel / Hovedkolonne, ES, ZH), with a row count.
 *   2. Each row: the ON/OFF button becomes a switch; a grip shows the existing long-press
 *      drag-to-reorder; a pill marks a section the house format hides in the preview
 *      ("hidden by house format") so ON no longer contradicts the page.
 *   3. An "Extras" group (own node, appended after the main rows) lists every block above
 *      that has no row of its own: where it is built from (click = open that section's
 *      editor), its state, and a switch where a real switch exists (house format, proof
 *      points, letter diagram). Export-hidden sections are listed with the reason.
 *   4. window.AntcvSectionListExtras.register(entry) lets another sidecar add a row
 *      (the CV cycle diagram plugs in here): { id, doc:'cv'|'cl', label:{en,da,es,zh},
 *      from:'<section id>' | null, isOn():bool, setOn(bool) | null, note:{en,da} | fn }.
 *
 * SECTION-LIST-BY-SETTINGS-001 (owner 2026-12-26, decision D1: "no type keep spread by the settings - but
 * change the controls pending on the selected settings"): settings() reads the CV layout
 * (antcv:cvLayout), the house format, the writing style and the job ad. Extras rows carry a group
 * (house / content / research / diagrams) and a when(settings) test: the house-format rows show only
 * on the margin layout, a Research group (publications, the side-panel patent) shows for a research
 * job or the research-formal style, Diagrams shows everywhere. The "hidden by house format" pill is
 * drawn only while the house format applies, and the empty Side panel header is hidden on Linear.
 *
 * React safety: rows and headers get data-attributes only (CSS draws labels, pills and
 * switches); the Extras node is a sidecar-owned sibling inserted before the panel's
 * DETAILS block and re-inserted if React drops it. Kill: antcv:disable-section-list-groups=1.
 */
(function () {
  'use strict';
  var VERSION = '1.51.7409-list-by-settings';
  if (window.__antcvSectionListGroups === VERSION) return;
  window.__antcvSectionListGroups = VERSION;

  var STYLE_ID = 'antcv-sl-groups-css';
  var stats = { runs: 0, rebuilds: 0, writes: 0, lastSigDiff: '' };
  var EXTRAS_ID = 'antcv-sl-extras';

  function ls(k) { try { return localStorage.getItem(k); } catch (_) { return null; } }
  function readJSON(k) { try { return JSON.parse(ls(k) || 'null'); } catch (_) { return null; } }
  function killed() { return ls('antcv:disable-section-list-groups') === '1'; }
  function lang() {
    var v = readJSON('language'); if (typeof v !== 'string') v = ls('language') || 'en';
    v = String(v || 'en').replace(/["']/g, '').slice(0, 2).toLowerCase();
    return (v === 'da' || v === 'es' || v === 'zh' || v === 'sv' || v === 'no') ? v : 'en';
  }
  function docKind() { var d = readJSON('doc'); return d === 'cl' ? 'cl' : 'cv'; }
  function settings() {
    var lay = 'margin';
    try { lay = typeof window.__antcvCvLayout === 'function' ? String(window.__antcvCvLayout() || 'margin') : (ls('antcv:cvLayout') || 'margin'); } catch (_) {}
    var style = '', tr = readJSON('toneRegister'); if (typeof tr === 'string') style = tr;
    if (!style) { var pi = readJSON('personalInfo'); style = (pi && pi.writingPrefs && pi.writingPrefs.style) || ''; }
    // the same job-ad test the export uses to keep publications (antcv-docx-client _jdIsResearch)
    var jd = String(ls('antcv:lastJdText') || '').toLowerCase();
    var research = style === 'research-formal' || /\b(?:research|patent|publication|r&d|phd|ph\.d|scientist|academ|postdoc|peer[- ]review)\b/.test(jd);
    return { layout: lay, house: lay === 'margin' && isOnFlag('antcv:disable-academy-format'), research: research, style: style };
  }
  function sections() { var s = readJSON('sections'); return (s && Array.isArray(s[docKind()])) ? s[docKind()] : []; }

  // ── labels (Nordic sv/no fall back to da where the word is shared, else en) ─────────
  var T = {
    header:   { en: 'Header', da: 'Hoved', sv: 'Huvud', no: 'Hode', es: 'Encabezado', zh: '页眉' },
    sidebar:  { en: 'Side panel', da: 'Sidepanel', sv: 'Sidopanel', no: 'Sidepanel', es: 'Panel lateral', zh: '侧栏' },
    main:     { en: 'Main column', da: 'Hovedkolonne', sv: 'Huvudkolumn', no: 'Hovedkolonne', es: 'Columna principal', zh: '主栏' },
    body:     { en: 'Letter body', da: 'Brevtekst', sv: 'Brevtext', no: 'Brevtekst', es: 'Cuerpo de la carta', zh: '信件正文' },
    extrasShort: { en: 'Extras', da: 'Ekstra', sv: 'Extra', no: 'Ekstra', es: 'Extras', zh: '附加' },
    extras:   { en: 'Extras · built from other sections', da: 'Ekstra · bygget af andre sektioner', sv: 'Extra · byggt av andra avsnitt', no: 'Ekstra · bygget av andre seksjoner', es: 'Extras · creados a partir de otras secciones', zh: '附加 · 由其他部分生成' },
    houseHidden: { en: 'hidden by house format', da: 'skjult af husformatet', sv: 'dold av husformatet', no: 'skjult av husformatet', es: 'oculta por el formato de la casa', zh: '版式已隐藏' },
    groupHouse: { en: 'House format', da: 'Husformat', sv: 'Husformat', no: 'Husformat', es: 'Formato de la casa', zh: '机构版式' },
    groupContent: { en: 'Built from sections', da: 'Bygget af sektioner', sv: 'Byggt av sektioner', no: 'Bygget av seksjoner', es: 'Creado a partir de secciones', zh: '由其他部分生成' },
    groupResearch: { en: 'Research', da: 'Forskning', sv: 'Forskning', no: 'Forskning', es: 'Investigación', zh: '研究' },
    groupDiagrams: { en: 'Diagrams', da: 'Diagrammer', sv: 'Diagram', no: 'Diagrammer', es: 'Diagramas', zh: '图表' },
    items: { en: 'items', da: 'poster', sv: 'poster', no: 'poster', es: 'elementos', zh: '项' },
    houseShort: { en: 'hidden', da: 'skjult', sv: 'dold', no: 'skjult', es: 'oculta', zh: '隐藏' },
    from:     { en: 'from', da: 'fra', sv: 'från', no: 'fra', es: 'de', zh: '来自' },
    notHere:  { en: 'not in this document', da: 'ikke i dette dokument', sv: 'inte i detta dokument', no: 'ikke i dette dokumentet', es: 'no está en este documento', zh: '本文档中没有' },
    edit:     { en: 'Edit', da: 'Redigér', sv: 'Redigera', no: 'Rediger', es: 'Editar', zh: '编辑' },
    jobHidden:{ en: 'hidden for this job (shown for research jobs)', da: 'skjult for dette job (vises ved forskningsjob)', sv: 'dold för detta jobb (visas för forskningsjobb)', no: 'skjult for denne jobben (vises for forskningsjobber)', es: 'oculta para este empleo (se muestra en empleos de investigación)', zh: '此职位隐藏（研究职位显示）' },
    on:       { en: 'on', da: 'til', sv: 'på', no: 'på', es: 'sí', zh: '开' },
    off:      { en: 'off', da: 'fra', sv: 'av', no: 'av', es: 'no', zh: '关' }
  };
  function t(key, L) { var e = T[key] || {}; return e[L || lang()] || e.en || key; }
  function pick(map, L) { if (!map) return ''; if (typeof map === 'string') return map; if (typeof map === 'function') { try { return String(map(L) || ''); } catch (_) { return ''; } } return map[L] || (L === 'sv' || L === 'no' ? map.da : null) || map.en || ''; }

  // ── state readers ────────────────────────────────────────────────────────────────────
  // Section ids the house (academy) format hides in the preview: the section-level
  // selectors of antcv-academy-preview's stylesheet ([data-sid="x"] with nothing after).
  function houseHiddenSids() {
    var el = document.getElementById('antcv-af-hide-css'); var out = {};
    if (!el || !el.textContent) return out;
    var re = /\[data-sid="([^"]+)"\]\s*(?=[,{])/g, m;
    while ((m = re.exec(el.textContent))) out[m[1]] = 1;
    return out;
  }
  function foldedRoles() {
    var el = document.getElementById('antcv-af-hide-css'); if (!el) return 0;
    var seen = {}, re = /\[data-antcv-role-index="(\d+)"\]/g, m, n = 0;
    while ((m = re.exec(el.textContent || ''))) { if (!seen[m[1]]) { seen[m[1]] = 1; n++; } }
    return n;
  }
  function findSec(pred) { var s = sections(); for (var i = 0; i < s.length; i++) if (s[i] && pred(s[i])) return s[i]; return null; }
  function secById(id) { return findSec(function (s) { return s.id === id; }); }
  function isOnFlag(key) { return ls(key) !== '1'; }
  function setFlag(key, on) {
    try { if (on) localStorage.removeItem(key); else localStorage.setItem(key, '1'); } catch (_) {}
    try { window.dispatchEvent(new CustomEvent('antcv:sections-updated', { detail: { source: 'section-list-groups', flag: key } })); } catch (_) {}
  }
  function volunteerRole() {
    var exp = secById('experience'); var roles = exp && Array.isArray(exp.roles) ? exp.roles : [];
    for (var i = 0; i < roles.length; i++) {
      var r = roles[i] || {}; var hay = (r.id || '') + ' ' + (r.title || '') + ' ' + (r.company || '');
      if (/foreningsarbejde|volunteer|frivillig|voluntari/i.test(hay)) return r;
    }
    var it = secById('interests'); var items = it && Array.isArray(it.items) ? it.items : [];
    for (var j = 0; j < items.length; j++) {
      var x = items[j] || {}; if (/foreningsarbejde|volunteer|rugby|frivillig/i.test((x.b || x.l || '') + ' ' + (x.t || x.v || ''))) return x;
    }
    return null;
  }
  function patentLine() {
    var p = findSec(function (s) { return /pub|patent/i.test(s.id || s.title || ''); });
    var items = p && Array.isArray(p.items) ? p.items : [];
    for (var i = 0; i < items.length; i++) if (/patent/i.test(typeof items[i] === 'string' ? items[i] : JSON.stringify(items[i]))) return true;
    return false;
  }

  // ── the Extras registry ──────────────────────────────────────────────────────────────
  var registry = [];
  function register(entry) {
    if (!entry || !entry.id) return false;
    for (var i = 0; i < registry.length; i++) if (registry[i].id === entry.id) { registry[i] = entry; schedule(); return true; }
    registry.push(entry); schedule(); return true;
  }
  var L5 = function (en, da, es, zh) { return { en: en, da: da, es: es || en, zh: zh || en }; };
  function onMargin(c) { return c.layout === 'margin'; }
  register({ id: 'house-format', doc: 'cv', order: 0, group: 'house', when: onMargin,
    label: L5('House format (two-column academy)', 'Husformat (to-kolonne akademi)', 'Formato de la casa (académico a dos columnas)', '机构版式（两栏）'),
    from: null, isOn: function () { return isOnFlag('antcv:disable-academy-format'); },
    setOn: function (on) { setFlag('antcv:disable-academy-format', on); },
    note: function (L) {
      var n = Object.keys(houseHiddenSids()).length, r = foldedRoles();
      if (L === 'da') return n + ' sektioner skjult, ' + r + ' roller samlet i Tidligere karriere';
      return n + ' sections hidden, ' + r + ' roles folded into Earlier career';
    } });
  register({ id: 'requirement-match', doc: 'cv', order: 1, group: 'content',
    label: L5('Requirement match table', 'Kravmatch-tabel', 'Tabla de requisitos', '要求匹配表'),
    from: 'core_comp', isOn: function () { var s = secById('core_comp'); return !!(s && s.on !== false); }, setOn: null });
  register({ id: 'proof-points', doc: 'cv', order: 2, group: 'content',
    label: L5('Proof points', 'Bevispunkter', 'Puntos de prueba', '佐证要点'),
    from: 'proof_points', isOn: function () { return isOnFlag('antcv:disable-proof-points') && !!secById('proof_points'); },
    setOn: function (on) { setFlag('antcv:disable-proof-points', on); } });
  register({ id: 'communication', doc: 'cv', order: 3, group: 'content',
    label: L5('Communication row', 'Kommunikation-række', 'Fila de comunicación', '沟通方式'),
    from: 'accessibility', isOn: function () { var s = secById('accessibility'); return !!(s && s.on !== false); }, setOn: null });
  register({ id: 'foreningsarbejde', doc: 'cv', order: 4, group: 'content',
    label: L5('Foreningsarbejde (volunteering) row', 'Foreningsarbejde-række', 'Fila de voluntariado', '志愿工作'),
    from: function () { var r = volunteerRole(); return r && r.company !== undefined ? 'experience' : 'interests'; },
    isOn: function () { var r = volunteerRole(); return !!(r && r.on !== false); }, setOn: null });
  register({ id: 'interests-strip', doc: 'cv', order: 5, group: 'content',
    label: L5('Interests strip', 'Interesse-linje', 'Línea de intereses', '兴趣'),
    from: 'interests', isOn: function () { var s = secById('interests'); return !!(s && s.on !== false); }, setOn: null });
  register({ id: 'earlier-career', doc: 'cv', order: 6, group: 'house', when: onMargin,
    label: L5('Earlier career', 'Tidligere karriere', 'Trayectoria inicial', '早期职业'),
    from: 'experience', isOn: function () { return isOnFlag('antcv:disable-academy-format') && foldedRoles() > 0; }, setOn: null });
  function pubSec() { return findSec(function (s) { return /pub|patent/i.test(s.id || s.title || ''); }); }
  register({ id: 'publications', doc: 'cv', order: 7, group: 'research', when: function (c) { return c.research; },
    label: L5('Publications & patents', 'Publikationer og patenter', 'Publicaciones y patentes', '出版物与专利'),
    from: function () { var p = pubSec(); return p ? p.id : null; },
    isOn: function () { var p = pubSec(); return !!(p && p.on !== false); }, setOn: null,
    note: function (L) { var p = pubSec(); if (!p) return t('notHere', L); var n = Array.isArray(p.items) ? p.items.length : 0; return t('from', L) + ' ' + (p.title || p.id) + ' · ' + n + ' ' + t('items', L); } });
  register({ id: 'patent', doc: 'cv', order: 8, group: 'research', when: function (c) { return c.research && c.layout === 'margin'; },
    label: L5('Patent (side panel)', 'Patent (sidepanel)', 'Patente (panel lateral)', '专利'),
    from: function () { var p = findSec(function (s) { return /pub|patent/i.test(s.id || s.title || ''); }); return p ? p.id : null; },
    isOn: function () { return isOnFlag('antcv:disable-academy-format') && patentLine(); }, setOn: null });
  // The two diagram entries (cycle-diagram, letter-diagram) are registered by
  // antcv-diagram-controls.js (DIAGRAM-SWITCH-001): their switches write the diagram row.

  // ── list decoration ──────────────────────────────────────────────────────────────────
  function rowSid(row) {
    var sid = row.getAttribute('data-antcv-align-sid');
    if (sid) return sid;
    var i = Number(row.getAttribute('data-section-row-index')); var s = sections();
    return (Number.isFinite(i) && s[i]) ? s[i].id : null;
  }
  function setAttr(el, k, v) { if (v == null) { if (el.hasAttribute(k)) { el.removeAttribute(k); stats.writes++; } } else if (el.getAttribute(k) !== v) { el.setAttribute(k, v); stats.writes++; } }
  function decorate(panel) {
    var L = lang(), st = settings(), hid = st.house ? houseHiddenSids() : {};
    var rows = panel.querySelectorAll('[data-section-row-index]'), counts = { sidebar: 0, main: 0 };
    for (var i = 0; i < rows.length; i++) {
      var row = rows[i], loc = row.getAttribute('data-section-row-loc'); if (counts[loc] != null) counts[loc]++;
      setAttr(row, 'data-antcv-sl-row', '1');
      var sid = rowSid(row);
      setAttr(row, 'data-antcv-sl-house', sid && hid[sid] && docKind() === 'cv' ? t('houseHidden', L) : null);
      var title = row.children[1];
      if (title) {
        var hh = row.getAttribute('data-antcv-sl-house');
        setAttr(title, 'data-antcv-sl-title', '1');
        setAttr(title, 'data-antcv-sl-house-label', hh ? t('houseShort', L) : null);
        setAttr(title, 'title', hh ? hh : null);
      }
      var btns = row.querySelectorAll('button');
      for (var b = 0; b < btns.length; b++) {
        var tx = (btns[b].textContent || '').trim();
        if (tx === 'ON' || tx === 'OFF') { setAttr(btns[b], 'data-antcv-sl-switch', tx === 'ON' ? 'on' : 'off'); setAttr(btns[b], 'aria-pressed', tx === 'ON' ? 'true' : 'false'); }
      }
    }
    var listEl = rows.length ? rows[0].parentElement : panel;
    var heads = listEl.querySelectorAll('[data-candidate-drop-loc]');
    for (var h = 0; h < heads.length; h++) {
      var hd = heads[h], loc2 = hd.getAttribute('data-candidate-drop-loc');
      var open = (hd.textContent || '').indexOf('▸') < 0;
      var key = loc2 === 'topbar' ? 'header' : loc2 === 'sidebar' ? 'sidebar' : (docKind() === 'cl' ? 'body' : 'main');
      var n = loc2 === 'topbar' ? '' : ' · ' + (counts[loc2] || 0);
      setAttr(hd, 'data-antcv-sl-head', (open ? '▾ ' : '▸ ') + t(key, L) + n);
      setAttr(hd, 'data-antcv-sl-head-empty', loc2 === 'sidebar' && st.layout === 'linear' && !counts.sidebar ? '1' : null);
    }
  }

  function el(tag, attrs, text) {
    var e = document.createElement(tag);
    if (attrs) Object.keys(attrs).forEach(function (k) { e.setAttribute(k, attrs[k]); });
    if (text != null) e.textContent = text;
    return e;
  }
  function openSection(sid) {
    var panel = findPanel(); if (!panel || !sid) return false;
    var rows = panel.querySelectorAll('[data-section-row-index]');
    for (var i = 0; i < rows.length; i++) if (rowSid(rows[i]) === sid) {
      var title = rows[i].children[1] || rows[i];
      try { rows[i].scrollIntoView({ block: 'center', behavior: 'smooth' }); } catch (_) {}
      try { title.click(); } catch (_) {}
      return true;
    }
    return false;
  }
  var GROUPS = ['house', 'content', 'research', 'diagrams'];
  function groupOf(e) { var g = e.group || (/diagram/.test(e.id) ? 'diagrams' : 'content'); return GROUPS.indexOf(g) >= 0 ? g : 'content'; }
  function entriesFor(doc, c) {
    c = c || settings();
    return registry.filter(function (e) {
      if ((e.doc || 'cv') !== doc) return false;
      if (typeof e.when !== 'function') return true;
      try { return !!e.when(c); } catch (_) { return true; }
    }).sort(function (a, b) {
      return (GROUPS.indexOf(groupOf(a)) - GROUPS.indexOf(groupOf(b))) || ((a.order != null ? a.order : 50) - (b.order != null ? b.order : 50));
    });
  }
  function buildExtras() {
    var L = lang(), doc = docKind();
    var box = el('div', { id: EXTRAS_ID, 'data-antcv-sl-extras': doc, role: 'group', 'aria-label': t('extras', L) });
    var lastGroup = null, multi = {};
    entriesFor(doc).forEach(function (e) { multi[groupOf(e)] = 1; });
    var showHeads = Object.keys(multi).length > 1;
    box.appendChild(el('div', { 'data-antcv-sl-extras-head': '1' }, t(showHeads ? 'extrasShort' : 'extras', L)));
    entriesFor(doc).forEach(function (e) {
      var g = groupOf(e);
      if (showHeads && g !== lastGroup) box.appendChild(el('div', { 'data-antcv-sl-extras-group': g }, t('group' + g.charAt(0).toUpperCase() + g.slice(1), L)));
      lastGroup = g;
      var on = false; try { on = !!e.isOn(); } catch (_) {}
      var from = typeof e.from === 'function' ? (function () { try { return e.from(); } catch (_) { return null; } })() : e.from;
      var fromSec = from ? secById(from) : null;
      var row = el('div', { 'data-antcv-sl-extra': e.id, 'data-on': on ? '1' : '0' });
      var main = el('div', { 'data-antcv-sl-extra-main': '1' });
      main.appendChild(el('div', { 'data-antcv-sl-extra-label': '1' }, pick(e.label, L)));
      var note = typeof e.note === 'function' ? (function () { try { return e.note(L); } catch (_) { return ''; } })() : pick(e.note, L);
      var sub = note || (from ? (fromSec ? t('from', L) + ' ' + (fromSec.title || from) : t('notHere', L)) : '');
      if (sub) main.appendChild(el('div', { 'data-antcv-sl-extra-sub': '1' }, sub));
      if (fromSec) {
        main.setAttribute('data-antcv-sl-jump', from);
        main.setAttribute('title', t('from', L) + ' ' + (fromSec.title || from));
        main.addEventListener('click', function () { openSection(from); });
      }
      row.appendChild(main);
      // DIAGRAM-EDITOR-001: an entry may carry an editor (✎ toggles it; the panel renders under the row)
      var edOpen = false; try { edOpen = typeof e.isEditing === 'function' && !!e.isEditing(); } catch (_) {}
      if (typeof e.edit === 'function') {
        var ed = el('button', { type: 'button', 'data-antcv-sl-edit': e.id, 'aria-expanded': edOpen ? 'true' : 'false', 'aria-label': t('edit', L) + ': ' + pick(e.label, L), title: t('edit', L) }, '✎');
        ed.addEventListener('click', function (ev) { ev.stopPropagation(); try { e.edit(); } catch (_) {} schedule(); });
        row.appendChild(ed);
      }
      if (typeof e.setOn === 'function') {
        var sw = el('button', { type: 'button', 'data-antcv-sl-switch': on ? 'on' : 'off', 'aria-pressed': on ? 'true' : 'false', 'aria-label': pick(e.label, L) }, on ? t('on', L) : t('off', L));
        sw.addEventListener('click', function (ev) { ev.stopPropagation(); try { e.setOn(!on); } catch (_) {} schedule(); });
        row.appendChild(sw);
      } else {
        row.appendChild(el('span', { 'data-antcv-sl-state': on ? 'on' : 'off' }, on ? t('on', L) : t('off', L)));
      }
      box.appendChild(row);
      if (edOpen && typeof e.panel === 'function') { var pn = null; try { pn = e.panel(L); } catch (_) {} if (pn) box.appendChild(pn); }
    });
    // stored sections the list drops for this job (AntcvExportHiddenSection)
    if (typeof window.AntcvExportHiddenSection === 'function') {
      sections().forEach(function (s) {
        var gone = false; try { gone = !!window.AntcvExportHiddenSection(s); } catch (_) {}
        if (!gone) return;
        var row = el('div', { 'data-antcv-sl-extra': 'job-hidden:' + s.id, 'data-on': '0' });
        var main = el('div', { 'data-antcv-sl-extra-main': '1' });
        main.appendChild(el('div', { 'data-antcv-sl-extra-label': '1' }, s.title || s.id));
        main.appendChild(el('div', { 'data-antcv-sl-extra-sub': '1' }, t('jobHidden', L)));
        row.appendChild(main);
        row.appendChild(el('span', { 'data-antcv-sl-state': 'off' }, t('off', L)));
        box.appendChild(row);
      });
    }
    return box;
  }
  function signature() {
    var L = lang(), doc = docKind();
    var st = settings();
    return [VERSION, L, doc, st.layout, st.house ? 1 : 0, st.research ? 1 : 0, JSON.stringify(Object.keys(houseHiddenSids())), foldedRoles(),
      entriesFor(doc).map(function (e) { var on = false; try { on = !!e.isOn(); } catch (_) {} var ed = false; try { ed = typeof e.isEditing === 'function' && !!e.isEditing(); } catch (_) {} return e.id + (on ? 1 : 0) + (ed ? 'E' : '') + pick(e.label, L); }).join(','),
      sections().map(function (s) { return s && (s.id + ':' + (s.on !== false ? 1 : 0) + ':' + (s.title || '')); }).join('|')].join('#');
  }
  var lastSig = '';
  function placeExtras(panel) {
    var list = panel.querySelector('[data-section-row-index]'); list = list && list.parentElement;
    if (!list) return;
    var cur = document.getElementById(EXTRAS_ID), sig = signature();
    if (cur && cur.parentElement === list && sig === lastSig) return;
    stats.rebuilds++; stats.lastSigDiff = (cur && cur.parentElement === list) ? 'sig' : 'missing';
    var box = buildExtras(); lastSig = sig;
    var anchor = null; for (var i = 0; i < list.children.length; i++) if (list.children[i].tagName === 'DETAILS') { anchor = list.children[i]; break; }
    if (cur && cur.parentNode) cur.parentNode.removeChild(cur);
    if (anchor) list.insertBefore(box, anchor); else list.appendChild(box);
  }
  function findPanel() { return document.querySelector('[data-antcv-app-panel]') || (function () { var r = document.querySelector('[data-section-row-index]'); return r && r.parentElement && r.parentElement.parentElement; })(); }

  var CSS = [
    '[data-antcv-sl-row]{position:relative;border-radius:8px;transition:background-color .12s;padding-left:14px!important}',
    '[data-antcv-sl-row]:hover{background-color:rgba(15,40,60,.045)}',
    '[data-antcv-sl-row]::before{content:"\\2807\\2807";position:absolute;left:2px;top:50%;transform:translateY(-50%);font-size:9px;letter-spacing:-3px;color:#b6c0c7;cursor:grab;pointer-events:none}',
    '[data-antcv-sl-row][data-dragging="1"]{box-shadow:0 4px 14px rgba(0,0,0,.14);background:#fff}',
    '[data-antcv-sl-house]>[data-antcv-sl-title]{opacity:.62}',
    '[data-antcv-sl-title][data-antcv-sl-house-label]::before{content:attr(data-antcv-sl-house-label);display:inline-block;margin-right:5px;vertical-align:1px;font:600 8px/1.3 system-ui,sans-serif;letter-spacing:0;text-transform:none;color:#8a6d1f;background:#fbf3dc;border-radius:6px;padding:1px 5px;white-space:nowrap}',
    'button[data-antcv-sl-switch]{font-size:0!important;width:30px!important;min-width:30px!important;height:16px!important;padding:0!important;border:none!important;border-radius:999px!important;position:relative;cursor:pointer;vertical-align:middle;transition:background-color .15s}',
    'button[data-antcv-sl-switch="on"]{background:#2f9e6b!important}',
    'button[data-antcv-sl-switch="off"]{background:#c5ccd2!important}',
    'button[data-antcv-sl-switch]::after{content:"";position:absolute;top:2px;left:2px;width:12px;height:12px;border-radius:50%;background:#fff;box-shadow:0 1px 2px rgba(0,0,0,.25);transition:left .15s}',
    'button[data-antcv-sl-switch="on"]::after{left:16px}',
    'button[data-antcv-sl-switch]:focus-visible{outline:2px solid #1b6fa8;outline-offset:2px}',
    '[data-antcv-sl-head]{font-size:0!important;letter-spacing:0!important}',
    '[data-antcv-sl-head]::before{font-size:13px;font-weight:700;letter-spacing:.06em;text-transform:uppercase}',
    /* beats antcv-section-panel-211 content:"CAND. ▾"!important (one attribute more) */
    '[data-antcv-sl-head][data-antcv-sl-head]::before{content:attr(data-antcv-sl-head)!important}',
    '#' + EXTRAS_ID + '{margin:12px 0 6px;padding:6px 6px 4px;border:1px dashed #c9d3da;border-radius:10px;background:#fafcfd}',
    '[data-antcv-sl-extras-head]{font:700 11px/1.2 system-ui,sans-serif;letter-spacing:.08em;text-transform:uppercase;color:#4b6475;margin:2px 4px 6px}',
    '[data-antcv-sl-extras-group]{font:700 9.5px/1.2 system-ui,sans-serif;letter-spacing:.07em;text-transform:uppercase;color:#7a8892;margin:8px 6px 2px;padding-top:6px;border-top:1px solid #e3e9ed}',
    '[data-antcv-sl-extras-head]+[data-antcv-sl-extras-group]{border-top:none;padding-top:0;margin-top:2px}',
    '[data-antcv-sl-head-empty]{display:none!important}',
    '[data-antcv-sl-extra]{display:flex;align-items:center;gap:8px;padding:4px 6px;border-radius:8px}',
    '[data-antcv-sl-extra]:hover{background:rgba(15,40,60,.045)}',
    '[data-antcv-sl-extra][data-on="0"] [data-antcv-sl-extra-label]{color:#8d99a3}',
    '[data-antcv-sl-extra-main]{flex:1;min-width:0}',
    '[data-antcv-sl-extra-main][data-antcv-sl-jump]{cursor:pointer}',
    '[data-antcv-sl-extra-label]{font:600 11px/1.25 system-ui,sans-serif;color:#22313b}',
    '[data-antcv-sl-extra-sub]{font:400 9.5px/1.25 system-ui,sans-serif;color:#7a8892;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}',
    '[data-antcv-sl-state]{font:600 9px/1 system-ui,sans-serif;text-transform:uppercase;color:#7a8892;padding:3px 6px;border-radius:6px;background:#eef2f5}',
    '[data-antcv-sl-state="on"]{color:#1f7a52;background:#e3f4ec}'
  ].join('\n');
  function ensureCss() {
    if (document.getElementById(STYLE_ID)) return;
    var s = document.createElement('style'); s.id = STYLE_ID; s.textContent = CSS;
    (document.head || document.documentElement).appendChild(s);
  }
  function removeAll() {
    var s = document.getElementById(STYLE_ID); if (s) s.remove();
    var x = document.getElementById(EXTRAS_ID); if (x) x.remove();
  }

  var busy = false, timer = null;
  function run() {
    timer = null;
    if (killed()) { removeAll(); return; }
    var panel = findPanel(); if (!panel || !panel.querySelector('[data-section-row-index]')) return;
    busy = true; stats.runs++;
    try { ensureCss(); decorate(panel); placeExtras(panel); } catch (e) { try { console.warn('[section-list-groups]', e && e.message); } catch (_) {} }
    busy = false;
  }
  function schedule() { if (timer) return; timer = setTimeout(run, 120); }

  try {
    new MutationObserver(function (recs) {
      if (busy) return;
      for (var i = 0; i < recs.length; i++) {
        var tg = recs[i].target;
        if (tg && tg.nodeType === 1 && tg.closest && tg.closest('#' + EXTRAS_ID)) continue;
        schedule(); return;
      }
    }).observe(document.body, { childList: true, subtree: true, characterData: true });
  } catch (_) {}
  window.addEventListener('antcv:sections-updated', schedule);
  window.addEventListener('storage', schedule);
  [300, 1200, 3000].forEach(function (ms) { setTimeout(schedule, ms); });

  window.AntcvSectionListExtras = {
    version: VERSION, register: register, run: run, stats: stats,
    entries: function (doc) { return entriesFor(doc || docKind()).map(function (e) { return e.id; }); },
    _houseHiddenSids: houseHiddenSids, _labels: T
  };
})();
