/* antcv-gen-screen.js — GEN-SCREEN-001 (owner 2026-12-26)
 * ============================================================================
 * Owner: "the boxes in the generation screen need to be modernised and fit to new formats of cv and
 * cover letter ... all per application type". Decision D1 the same day: "no type keep spread by the
 * settings - but change the controls pending on the selected settings"; D2: the CV cycle is off by
 * default outside the margin layout.
 *
 * Three parts, no write to `sections`:
 *   1. Upload screen: a "Format for this run" box under Brand fit. It reads the settings the app
 *      already has (CV layout, visual package, writing style, research job) and shows only the
 *      switches those settings make relevant:
 *        Proof points (CV)            antcv:disable-proof-points   (the section list's own switch)
 *        House format                 antcv:disable-academy-format (margin layout only)
 *        Letter workflow diagram      antcv:gen:letter-diagram = 'off'  (skip the auto insert only)
 *        CV cycle diagram (page 2)    antcv:gen:cv-cycle = 'on' | 'off' (default: on for margin, off
 *                                     elsewhere; read by AntcvDiagramsDefault.needs)
 *      A research job adds a note that publications and patents stay in the export.
 *      The gen: prefs never hide a diagram that exists (unlike the kill flags, which turn a row
 *      into plain text): they only decide whether the run inserts one (DIAGRAM-SWITCH-001 lesson).
 *   2. Generating screen: the live-preview cards (app.js component Ue) carry data-antcv-gen-card /
 *      data-status (GEN-SCREEN-001 edit). Blocks that sidecars build AFTER the text (proof points,
 *      the letter diagram, the CV cycle) had no card; a sidecar-owned "Built after the text" row
 *      under the grid lists the ones this run will build.
 *   3. excerpt(section): the card excerpt for the types app.js does not know (rich_block,
 *      list_italic, any items/content), with [placeholder] text dropped.
 * API: window.AntcvGenScreen = { version, settings, prefs, plan, excerpt, run, stats, _labels }.
 * Kill: antcv:disable-gen-screen = '1' (the box and the row; excerpt() keeps working).
 */
(function () {
  'use strict';
  var VERSION = '1.51.7468-preview-results';
  if (typeof window === 'undefined') return;
  if (window.AntcvGenScreen && window.AntcvGenScreen.version === VERSION) return;

  var BOX_ID = 'antcv-gen-format', ROW_ID = 'antcv-gen-after', CSS_ID = 'antcv-gen-screen-css';
  var stats = { builds: 0, writes: 0, rows: 0 };

  function ls(k) { try { return localStorage.getItem(k); } catch (_) { return null; } }
  function readJSON(k) { try { return JSON.parse(ls(k) || 'null'); } catch (_) { return null; } }
  function setLs(k, v) { try { if (v == null) localStorage.removeItem(k); else localStorage.setItem(k, v); stats.writes++; } catch (_) {} }
  function killed() { return ls('antcv:disable-gen-screen') === '1'; }
  function lang() { var l = readJSON('language'); l = typeof l === 'string' ? l.toLowerCase() : 'en'; return /^(en|da|sv|no|es|zh)$/.test(l) ? l : 'en'; }

  var T = {
    box:        { en: 'Format for this run', da: 'Format for denne kørsel', sv: 'Format för den här körningen', no: 'Format for denne kjøringen', es: 'Formato de esta generación', zh: '本次生成的格式' },
    layout:     { en: 'Layout', da: 'Layout', sv: 'Layout', no: 'Layout', es: 'Diseño', zh: '版式' },
    margin:     { en: 'Margin (house)', da: 'Margin (hus)', sv: 'Marginal (hus)', no: 'Marg (hus)', es: 'Margen (casa)', zh: '边栏（机构）' },
    two_column: { en: 'Two-column band', da: 'To kolonner, bånd', sv: 'Två kolumner, band', no: 'To kolonner, bånd', es: 'Dos columnas', zh: '双栏' },
    linear:     { en: 'Linear (executive)', da: 'Lineær (executive)', sv: 'Linjär (executive)', no: 'Lineær (executive)', es: 'Lineal (ejecutivo)', zh: '线性（高管）' },
    pkg:        { en: 'Package', da: 'Pakke', sv: 'Paket', no: 'Pakke', es: 'Paquete', zh: '视觉包' },
    style:      { en: 'Style', da: 'Stil', sv: 'Stil', no: 'Stil', es: 'Estilo', zh: '写作风格' },
    research:   { en: 'Research job', da: 'Forskningsjob', sv: 'Forskningsjobb', no: 'Forskningsjobb', es: 'Puesto de investigación', zh: '研究岗位' },
    pubsKept:   { en: 'Publications and patents stay in the export', da: 'Publikationer og patenter bliver i eksporten', sv: 'Publikationer och patent stannar i exporten', no: 'Publikasjoner og patenter blir i eksporten', es: 'Las publicaciones y patentes se mantienen', zh: '出版物与专利保留在导出中' },
    proof:      { en: 'Proof points (CV)', da: 'Bevispunkter (CV)', sv: 'Belägg (CV)', no: 'Bevispunkter (CV)', es: 'Puntos de prueba (CV)', zh: '佐证要点（简历）' },
    house:      { en: 'House format', da: 'Husformat', sv: 'Husformat', no: 'Husformat', es: 'Formato de la casa', zh: '机构版式' },
    letterDg:   { en: 'Workflow diagram in the letter', da: 'Arbejdsgangsdiagram i brevet', sv: 'Arbetsflödesdiagram i brevet', no: 'Arbeidsflytdiagram i brevet', es: 'Diagrama de flujo en la carta', zh: '求职信中的流程图' },
    cycle:      { en: 'Cycle diagram (CV page 2)', da: 'Cyklusdiagram (CV side 2)', sv: 'Cykeldiagram (CV sida 2)', no: 'Syklusdiagram (CV side 2)', es: 'Diagrama de ciclo (CV pág. 2)', zh: '循环图（简历第 2 页）' },
    offHere:    { en: 'off by default on this layout', da: 'fra som standard på dette layout', sv: 'av som standard i den här layouten', no: 'av som standard på dette oppsettet', es: 'desactivado por defecto en este diseño', zh: '此版式默认关闭' },
    proofShort: { en: 'Proof points', da: 'Bevispunkter', sv: 'Belägg', no: 'Bevispunkter', es: 'Puntos de prueba', zh: '佐证要点' },
    cycleShort: { en: 'Cycle diagram', da: 'Cyklusdiagram', sv: 'Cykeldiagram', no: 'Syklusdiagram', es: 'Diagrama de ciclo', zh: '循环图' },
    letterShort:{ en: 'Letter diagram', da: 'Brevdiagram', sv: 'Brevdiagram', no: 'Brevdiagram', es: 'Diagrama de la carta', zh: '信件图' },
    after:      { en: 'Built after the text', da: 'Bygges efter teksten', sv: 'Byggs efter texten', no: 'Bygges etter teksten', es: 'Se crea después del texto', zh: '正文完成后生成' },
    next:       { en: 'after the text', da: 'efter teksten', sv: 'efter texten', no: 'etter teksten', es: 'después del texto', zh: '正文之后' },
    building:   { en: 'building', da: 'bygges', sv: 'byggs', no: 'bygges', es: 'creando', zh: '生成中' },
    yes:        { en: 'yes', da: 'ja', sv: 'ja', no: 'ja', es: 'sí', zh: '是' },
    no:         { en: 'no', da: 'nej', sv: 'nej', no: 'nei', es: 'no', zh: '否' },
    diagram:    { en: 'Diagram', da: 'Diagram', sv: 'Diagram', no: 'Diagram', es: 'Diagrama', zh: '图' }
  };
  function t(k, L) { var e = T[k] || {}; return e[L || lang()] || e.en || k; }

  var PKG = { 'copenhagen-modern': 'Copenhagen Modern', 'navy-executive': 'Navy Executive', 'warm-terracotta': 'Warm Terracotta',
    'nordic-frost': 'Nordic Frost', 'pampas-contemporary': 'Pampas Contemporary', 'tokyo-precision': 'Tokyo Precision',
    'delhi-technical': 'Delhi Technical', custom: 'Custom' };
  var RESEARCH = /\b(?:research|patent|publication|r&d|phd|ph\.d|scientist|academ|postdoc|peer[- ]review)\b/;

  // ── settings (the same readers the app uses) ──
  function settings() {
    var lay = 'margin';
    try { lay = typeof window.__antcvCvLayout === 'function' ? String(window.__antcvCvLayout() || 'margin') : (ls('antcv:cvLayout') || 'margin'); } catch (_) {}
    if (lay !== 'linear' && lay !== 'two_column') lay = 'margin';
    var pi = readJSON('personalInfo') || {};
    var pkg = String(pi.stylePackage || 'copenhagen-modern');
    var style = readJSON('toneRegister'); if (typeof style !== 'string' || !style) style = (pi.writingPrefs && pi.writingPrefs.style) || '';
    var jd = String(ls('antcv:lastJdText') || '');
    try { if (typeof document !== 'undefined') Array.prototype.forEach.call(document.querySelectorAll('textarea'), function (a) { if (a && a.value) jd += ' ' + a.value; }); } catch (_) {}
    var research = style === 'research-formal' || RESEARCH.test(jd.toLowerCase());
    return { layout: lay, pkg: pkg, style: style, research: research };
  }
  function prefs(st) {
    st = st || settings();
    var cy = ls('antcv:gen:cv-cycle');
    return {
      proof: ls('antcv:disable-proof-points') !== '1',
      house: st.layout === 'margin' && ls('antcv:disable-academy-format') !== '1',
      letter: ls('antcv:gen:letter-diagram') !== 'off' && ls('antcv:disable-letter-diagram') !== '1',
      cycle: ls('antcv:disable-cv-cycle') !== '1' && (cy === 'on' ? true : cy === 'off' ? false : st.layout === 'margin'),
      cycleDefault: st.layout === 'margin'
    };
  }
  function setPref(key, on, st) {
    st = st || settings();
    if (key === 'proof') setLs('antcv:disable-proof-points', on ? null : '1');
    else if (key === 'house') setLs('antcv:disable-academy-format', on ? null : '1');
    else if (key === 'letter') setLs('antcv:gen:letter-diagram', on ? null : 'off');
    else if (key === 'cycle') setLs('antcv:gen:cv-cycle', on === (st.layout === 'margin') ? null : (on ? 'on' : 'off'));
  }
  // what this run builds after the text
  function plan(st) {
    st = st || settings(); var p = prefs(st), out = [];
    if (p.proof) out.push({ id: 'proof_points', doc: 'cv', label: 'proofShort' });
    if (p.cycle) out.push({ id: 'cv_cycle', doc: 'cv', label: 'cycleShort' });
    if (p.letter) out.push({ id: 'letter_diagram', doc: 'cl', label: 'letterShort' });
    return out;
  }

  // ── 3. excerpt for the card types app.js does not know ──
  // [placeholders] can nest ([A ... [Company] ...]): strip innermost first, then any unclosed tail
  function clean(s) {
    var x = String(s == null ? '' : s).replace(/<[^>]+>/g, ''), prev;
    do { prev = x; x = x.replace(/\[[^\[\]]*\]/g, ''); } while (x !== prev);
    return x.replace(/\[[^\]]*$/, '').replace(/\s+/g, ' ').replace(/\s+([.,:;])/g, '$1').trim();
  }
  function excerpt(sec) {
    try {
      if (!sec) return '';
      var L = lang(), parts = [];
      var items = Array.isArray(sec.items) ? sec.items : [];
      if (sec.type === 'rich_block') {
        items.forEach(function (it) {
          if (!it || parts.length >= 3) return;
          if (it.dg) { parts.push('◇ ' + t('diagram', L) + ': ' + clean(it.b || '').replace(/^[^:]*:\s*/, '')); return; }
          var b = clean(it.b), x = clean(it.t);
          if (b || x) parts.push((b && x ? b + ': ' + x : b || x).slice(0, 90));
        });
      } else if (items.length) {
        items.slice(0, 3).forEach(function (it) {
          var s = typeof it === 'string' ? clean(it) : it ? clean(it.t || it.v || it.text || it.b || it.l || '') : '';
          if (s) parts.push(s.slice(0, 70));
        });
      } else if (typeof sec.content === 'string') parts.push(clean(sec.content));
      return parts.join(' · ').slice(0, 200);
    } catch (_) { return ''; }
  }

  // ── DOM helpers ──
  function el(tag, attrs, text) {
    var e = document.createElement(tag);
    if (attrs) Object.keys(attrs).forEach(function (k) { e.setAttribute(k, attrs[k]); });
    if (text != null) e.textContent = text;
    return e;
  }
  function chip(label, value) { var c = el('span', { 'data-gs-chip': '1' }); c.appendChild(el('b', null, label + ': ')); c.appendChild(document.createTextNode(value)); return c; }
  function sw(key, label, on, note) {
    var row = el('label', { 'data-gs-switch': key });
    var b = el('button', { type: 'button', role: 'switch', 'aria-checked': on ? 'true' : 'false', 'data-on': on ? '1' : '0', 'aria-label': label });
    b.addEventListener('click', function (ev) { ev.preventDefault(); setPref(key, !on); run(); });
    row.appendChild(b);
    var tx = el('span', null, label); row.appendChild(tx);
    if (note) row.appendChild(el('small', null, note));
    return row;
  }

  // ── 1. upload screen box ──
  function boxSig(st, p, L) { return [VERSION, L, st.layout, st.pkg, st.style, st.research ? 1 : 0, p.proof ? 1 : 0, p.house ? 1 : 0, p.letter ? 1 : 0, p.cycle ? 1 : 0].join('|'); }
  function buildBox(st, p, L) {
    stats.builds++;
    var box = el('div', { id: BOX_ID, role: 'group', 'aria-label': t('box', L), 'data-gs-sig': boxSig(st, p, L) });
    box.appendChild(el('div', { 'data-gs-head': '1' }, t('box', L)));
    var chips = el('div', { 'data-gs-chips': '1' });
    chips.appendChild(chip(t('layout', L), t(st.layout, L)));
    chips.appendChild(chip(t('pkg', L), PKG[st.pkg] || st.pkg));
    if (st.style) chips.appendChild(chip(t('style', L), st.style));
    chips.appendChild(chip(t('research', L), st.research ? t('yes', L) : t('no', L)));
    box.appendChild(chips);
    var grid = el('div', { 'data-gs-switches': '1' });
    grid.appendChild(sw('proof', t('proof', L), p.proof));
    if (st.layout === 'margin') grid.appendChild(sw('house', t('house', L), p.house));
    grid.appendChild(sw('letter', t('letterDg', L), p.letter));
    grid.appendChild(sw('cycle', t('cycle', L), p.cycle, st.layout === 'margin' ? null : t('offHere', L)));
    box.appendChild(grid);
    if (st.research) box.appendChild(el('div', { 'data-gs-note': '1' }, '✓ ' + t('pubsKept', L)));
    return box;
  }
  function placeBox() {
    var input = document.querySelector('input[data-antcv-brandfit]');
    var old = document.getElementById(BOX_ID);
    if (!input) { if (old) old.remove(); return; }
    var label = input.closest('label') || input.parentElement;
    if (!label || !label.parentNode) return;
    var L = lang(), st = settings(), p = prefs(st), sig = boxSig(st, p, L);
    if (old && old.getAttribute('data-gs-sig') === sig && old.previousSibling === label) return;
    var box = buildBox(st, p, L);
    if (old) old.remove();
    label.parentNode.insertBefore(box, label.nextSibling);
  }

  // ── 2. generating screen row ──
  function placeRow() {
    var card = document.querySelector('[data-antcv-gen-card]');
    var old = document.getElementById(ROW_ID);
    if (!card) { if (old) old.remove(); return; }
    var grid = card.parentNode && card.parentNode.parentNode;
    if (!grid || !grid.parentNode) return;
    var L = lang(), items = plan();
    var cards = document.querySelectorAll('[data-antcv-gen-card]'), working = 0;
    for (var i = 0; i < cards.length; i++) if (cards[i].getAttribute('data-status') === 'working') working++;
    var state = working ? 'next' : 'building';
    var sig = [VERSION, L, state, items.map(function (x) { return x.id; }).join(',')].join('|');
    if (old && old.getAttribute('data-gs-sig') === sig && old.previousSibling === grid) return;
    if (old) old.remove();
    if (!items.length) return;
    stats.rows++;
    var row = el('div', { id: ROW_ID, 'data-gs-sig': sig });
    row.appendChild(el('div', { 'data-gs-after-head': '1' }, t('after', L)));
    var list = el('div', { 'data-gs-after-list': '1' });
    items.forEach(function (x) {
      var c = el('div', { 'data-antcv-gen-card': x.id, 'data-status': state, 'data-gs-planned': x.doc });
      c.appendChild(el('span', { 'data-gs-title': '1' }, (x.doc === 'cl' ? '✉ ' : '📄 ') + t(x.label, L)));
      c.appendChild(el('span', { 'data-gs-state': '1' }, state === 'next' ? '◌ ' + t('next', L) : '⏳ ' + t('building', L)));
      list.appendChild(c);
    });
    row.appendChild(list);
    grid.parentNode.insertBefore(row, grid.nextSibling);
  }

  var CSS = [
    '#' + BOX_ID + '{margin:10px 0 4px;padding:10px 12px;border:1px solid rgba(255,255,255,.12);border-radius:10px;background:rgba(255,255,255,.04);text-align:left;font-family:system-ui,sans-serif;color:rgba(255,255,255,.85)}',
    '#' + BOX_ID + ' [data-gs-head]{font-size:10px;font-weight:700;letter-spacing:.08em;text-transform:uppercase;color:rgba(255,255,255,.55);margin-bottom:6px}',
    '#' + BOX_ID + ' [data-gs-chips]{display:flex;flex-wrap:wrap;gap:5px;margin-bottom:8px}',
    '#' + BOX_ID + ' [data-gs-chip]{font-size:10.5px;padding:2px 8px;border-radius:999px;background:rgba(255,255,255,.08);color:rgba(255,255,255,.8)}',
    '#' + BOX_ID + ' [data-gs-chip] b{font-weight:600;color:rgba(255,255,255,.55)}',
    '#' + BOX_ID + ' [data-gs-switches]{display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:6px 12px}',
    '#' + BOX_ID + ' label[data-gs-switch]{display:flex;align-items:center;gap:7px;font-size:12px;cursor:pointer;flex-wrap:wrap}',
    '#' + BOX_ID + ' label[data-gs-switch] small{flex-basis:100%;margin-left:37px;margin-top:-3px;font-size:9.5px;color:rgba(255,255,255,.45)}',
    '#' + BOX_ID + ' button[role=switch]{position:relative;width:30px;height:16px;border:none;border-radius:999px;padding:0;cursor:pointer;flex:none;background:rgba(255,255,255,.25)}',
    '#' + BOX_ID + ' button[role=switch][data-on="1"]{background:#2fb28a}',
    '#' + BOX_ID + ' button[role=switch]::after{content:"";position:absolute;top:2px;left:2px;width:12px;height:12px;border-radius:50%;background:#fff;transition:left .15s}',
    '#' + BOX_ID + ' button[role=switch][data-on="1"]::after{left:16px}',
    '#' + BOX_ID + ' button[role=switch]:focus-visible{outline:2px solid #8fd3ff;outline-offset:2px}',
    '#' + BOX_ID + ' [data-gs-note]{margin-top:8px;font-size:10.5px;color:#9fe0c4}',
    '#' + ROW_ID + '{margin-top:10px;padding-top:8px;border-top:1px dashed rgba(255,255,255,.12);text-align:left}',
    '#' + ROW_ID + ' [data-gs-after-head]{font-size:9px;font-weight:600;letter-spacing:.4px;color:rgba(255,255,255,.4);margin-bottom:6px;text-transform:uppercase}',
    '#' + ROW_ID + ' [data-gs-after-list]{display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:6px}',
    '#' + ROW_ID + ' [data-antcv-gen-card]{display:flex;flex-direction:column;align-items:flex-start;gap:3px;padding:7px 9px;border:1px dashed rgba(255,255,255,.22);border-radius:6px;font-size:10px}',
    '#' + ROW_ID + ' [data-status="building"]{border-style:solid;border-color:rgba(255,140,180,.55);background:rgba(255,180,200,.12)}',
    '#' + ROW_ID + ' [data-gs-title]{font-weight:600;color:rgba(255,255,255,.7);text-transform:uppercase;letter-spacing:.3px}',
    '#' + ROW_ID + ' [data-gs-state]{font-size:9px;color:rgba(255,255,255,.5);white-space:nowrap}',
    '#' + ROW_ID + ' [data-status="building"] [data-gs-state]{color:#ff9bb8}'
  ].join('\n');
  function ensureCss() { if (document.getElementById(CSS_ID)) return; var s = document.createElement('style'); s.id = CSS_ID; s.textContent = CSS; (document.head || document.documentElement).appendChild(s); }

  var timer = null;
  function run() {
    timer = null;
    if (typeof document === 'undefined') return;
    if (killed()) { var a = document.getElementById(BOX_ID), b = document.getElementById(ROW_ID); if (a) a.remove(); if (b) b.remove(); return; }
    ensureCss(); placeBox(); placeRow();
  }
  function schedule() { if (!timer) timer = setTimeout(run, 150); }

  window.AntcvGenScreen = { version: VERSION, settings: settings, prefs: prefs, plan: plan, excerpt: excerpt, setPref: setPref, run: run, stats: stats, _labels: T };

  if (typeof document === 'undefined' || typeof MutationObserver === 'undefined') return;
  function start() {
    run();
    // childList only: our own attribute writes never wake it; the sig checks make a re-run a no-op
    new MutationObserver(function (recs) {
      for (var i = 0; i < recs.length; i++) {
        var n = recs[i].target;
        if (n && n.id !== BOX_ID && n.id !== ROW_ID && !(n.closest && n.closest('#' + BOX_ID + ',#' + ROW_ID))) { schedule(); return; }
      }
    }).observe(document.body, { childList: true, subtree: true, attributes: true, attributeFilter: ['data-status'] });
    window.addEventListener('storage', schedule);
    document.addEventListener('input', function (e) { if (e.target && e.target.tagName === 'TEXTAREA') schedule(); }, true);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
})();
