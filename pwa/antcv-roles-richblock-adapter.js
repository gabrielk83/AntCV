/* AntCV roles <-> rich_block adapter (ROLES-AS-RICHBLOCK-001)
 *
 * Owner 2026-07-14: "the roles were supposed to build as rich_block ... the only
 * difference is that rich_block has groups and the roles have a role line ... if
 * groups were split to 3 (role/company/years) each with individual colour, font
 * size and Bold/Italic control and a horizontal line, it was possible to handle
 * it in a similar way."
 *
 * OPTION 1 (adapt-in-place): the stored shape stays `section.roles[]` (history,
 * restore, kernel, gen, export all keep reading it). This adapter presents that
 * shape to the rich_block RENDER + EDITOR as a normal rich_block whose group
 * headings are 3-segment role lines, and maps edits back to roles[]. So roles
 * inherit the rich_block machinery (per-group CJLR, orphan/justify handling, the
 * rich_block editor) with no data migration.
 *
 * A role-group HEADING item carries:
 *   { grp:true, roleHead:true, seg:[seg0,seg1,seg2], hr:<bool>, _rid, page, on }
 * where each seg = { t:<text>, kind:'role'|'company'|'years',
 *                    color, size, bold, italic }  (style optional; render falls
 *                    back to the section defaults when a field is absent).
 * A bullet item:  { t:<bullet>, mk:true, _rid, _bi }
 * A results tail: { b:'Results:', t:<results>, _rid, _results:true }
 *
 * The `_rid/_bi/_results/roleHead` breadcrumbs let the WRITEBACK map a rich_block
 * edit-path (items.<i>.t etc.) back to the exact roles[] field, so editing the
 * rich_block view mutates roles[] (never the synthetic items[]).
 */
(function () {
  'use strict';
  var VERSION = '1.51.7508-full-cv-two-pages';

  // ROLE-LOCATION-001 (EXEC-LINEAR step 2, 2026-09-27): a role carries an optional
  // `location` (4th segment). The role LINE has two formats, stored in
  // localStorage['antcv:roleLineFormat'] (own key, read here + docx-client + the
  // antcv-role-line-format.js control; NOT React state, so no app.js surface):
  //   classic (absent/default)  title, company ........ years[ | location]
  //   meta                      title - company ....... (years | location)
  // classic shows the location ONLY when set, so existing CVs render byte-identically.
  var RLF_KEY = 'antcv:roleLineFormat';
  function roleLineFormat() {
    try { return localStorage.getItem(RLF_KEY) === 'meta' ? 'meta' : 'classic'; } catch (_) { return 'classic'; }
  }
  // ROLE-LINE-ONE-001 (owner 2026-11-08): in the margin (academy) CV the role line shows the PLACE, not the whole
  // stored location - the export does the same in AntcvAcademyFormat.apply(). Same gate as antcv-academy-preview.
  function placeOf(loc) {
    try {
      var af = window.AntcvAcademyFormat;
      if (!af || typeof af.place !== 'function' || localStorage.getItem('antcv:disable-academy-format') === '1') return loc;
      if (!document.body || document.body.getAttribute('data-antcv-cv-margin') !== '1') return loc;
      return af.place(loc);
    } catch (_) { return loc; }
  }

  // CPH-RENDER-FLAGS-001 flag 3 (spec COPENHAGEN_MODERN_NORDIC_PALETTE_SPEC.md,
  // OPEN item 3: "Role row draws a teal 1px bottom rule; mockup: NO per-role
  // rule"). Since ROLES-AS-RICHBLOCK-001 the role rows render HERE, not in the
  // app.js experience branch - which is why the rule survived a fix applied
  // there. Same package normalisation the app uses (empty / legacy
  // "scandinavian" => copenhagen-modern), same fail-open. An explicit row.hr is
  // still honoured on every other package.
  function cphPkg() {
    try {
      var pkg = '';
      try {
        var p = JSON.parse(localStorage.getItem('stylePackage') || '""');
        pkg = (typeof p === 'string' ? p : '').toLowerCase().trim();
      } catch (_) {}
      if (pkg === 'scandinavian' || pkg === '') pkg = 'copenhagen-modern';
      return pkg === 'copenhagen-modern';
    } catch (_) { return true; }
  }
  var FLAG = 'antcv:roles-richblock';

  // CUTOVER (owner 2026-07-14 "E is approved — do it"): rich_block is the DEFAULT render +
  // editor for professional experience. Roles are a universal rich_block whose group is a
  // 3-segment role line. The stored roles[] shape is preserved by the adapter, so EXPORT
  // reads roles[]. NOTE (AUTOPAGES-ITEM-TO-ROLE-001): when this is on, the autoPages
  // measurer keys experience page-breaks by the FLATTENED rich_block item index (role heads
  // + bullets), so the export payload builder (antcv-docx-client.js experience case) MUST
  // translate those item-index breaks back to ROLE indices via the adapter item→role _key
  // mapping — else roles don't split, the "(Cont.)" heading is lost, and the columns
  // collapse to an 8-page sequential PDF. The flag stays as a ROLLBACK escape hatch only:
  // localStorage['antcv:roles-richblock']='0' falls back to the legacy chimera render.
  function isOn() {
    try { return localStorage.getItem(FLAG) !== '0'; } catch (_) { return true; }
  }

  // AUTOPAGES-ITEM-TO-ROLE-001: given a section's autoPages sub-map keyed by FLATTENED
  // rich_block item index (what the measurer writes when isOn()), return an equivalent map
  // keyed by ROLE index (what the export payload builder reads). Each break at item I moves
  // the ROLE that contains item I to that page; a bullet break pulls its whole role. Uses
  // the adapter's own item._key ('roles.R' / 'roles.R.bullets.B') so it matches exactly how
  // the preview flattened the roles. Returns the input unchanged if it already looks
  // role-indexed (all keys < role count) or on any error (safe no-op).
  // Caller gates on isOn() — when rich_block is on the measurer ALWAYS keys experience by
  // the flattened item index, so translate unconditionally (no maxKey heuristic, which
  // would mis-handle a short experience whose item breaks fall below the role count).
  function itemAutoPagesToRoleAutoPages(section, autoR) {
    try {
      if (!autoR || typeof autoR !== 'object') return autoR;
      var keys = Object.keys(autoR);
      if (!keys.length) return autoR;
      var adapted = adapt(section, { raw: true });
      var items = adapted && Array.isArray(adapted.items) ? adapted.items : [];
      if (!items.length) return autoR;
      var roleAutoR = {};
      keys.forEach(function (k) {
        var itemIdx = parseInt(k, 10);
        var pageN = parseInt(autoR[k], 10);
        if (!Number.isFinite(itemIdx) || !Number.isFinite(pageN) || pageN < 1) return;
        var it = items[itemIdx];
        var m = it && it._key ? String(it._key).match(/roles\.(\d+)/) : null;
        if (!m) return;
        var R = parseInt(m[1], 10);
        if (!Number.isFinite(R)) return;
        roleAutoR[R] = Math.max(roleAutoR[R] || 1, pageN);
      });
      return Object.keys(roleAutoR).length ? roleAutoR : autoR;
    } catch (_) { return autoR; }
  }

  // A role's own per-segment style, if the role carries one (roleLineStyle is the
  // NEW optional field the 3-segment editor writes; absent => section defaults).
  function segStyle(role, kind) {
    var st = role && role.roleLineStyle && typeof role.roleLineStyle === 'object'
      ? role.roleLineStyle[kind] : null;
    return st && typeof st === 'object' ? st : {};
  }

  // Chimera drop-rule helpers (app.src.js:6850) — mirror them so flag-on preview
  // parity holds: a fully-bracketed "[Role title]" placeholder, an empty string,
  // or the literal "<unused slot>" marker all count as "blank".
  function isBlank(x) {
    var t = String(x == null ? '' : x).trim();
    return !t || /^\[[^\]]*\]$/.test(t) || t.toLowerCase() === '<unused slot>';
  }
  function isPlaceholderRole(role) {
    var bl = Array.isArray(role.bullets) ? role.bullets : [];
    return isBlank(role.title) && isBlank(role.company) && (!bl.length || bl.every(isBlank));
  }
  function isUnusedSlot(role) {
    var bl = Array.isArray(role.bullets) ? role.bullets : [];
    return bl.length > 0 && bl.every(function (b) { return String(b == null ? '' : b).trim().toLowerCase() === '<unused slot>'; });
  }

  // PREVIEW-RESULTS-EXPORT-001 (row 160, owner 2026-12-29 "Match the export"): the export fills every role's
  // Results line (role outcomes, proof points, the SELECTED OUTCOMES pool, else the role's own strongest
  // bullet) and hides the bullet that says the same thing. The preview drew stored results only. It now runs the
  // export's own applyOutcomesMode on the stored CV. Each bullet carries its index through that call, so the
  // hidden ones are known exactly. View only: stored sections and the editor are not touched.
  // Kill: antcv:disable-preview-results=1.
  var RESULTS_LABEL = { da: 'Resultater:', es: 'Resultados:', zh: '\u6210\u679C\uFF1A' };   // = docx-worker __RESULTS
  function lsGet(k) { try { return localStorage.getItem(k) || ''; } catch (_) { return ''; } }
  function outLang() {
    var l = lsGet('language');
    try { var p = JSON.parse(l); if (typeof p === 'string') l = p; } catch (_) {}
    l = String(l || 'en').toLowerCase();
    return /^da/.test(l) ? 'da' : /^es/.test(l) ? 'es' : /^zh/.test(l) ? 'zh' : 'en';   // = buildPayload
  }
  // the margin (academy) export: same gate as docx-client _academyFormatOn
  function academyOn() {
    try {
      var af = window.AntcvAcademyFormat;
      return !!(af && typeof af.apply === 'function') && lsGet('antcv:disable-academy-format') !== '1' &&
        typeof window.__antcvCvLayout === 'function' && window.__antcvCvLayout() === 'margin';
    } catch (_) { return false; }
  }
  function roleSig(r) { return [r && r.title, r && r.company, r && r.years].join('|').toLowerCase(); }
  // index of `role` in the stored roles: by id when that id is unique, else by an unique role line; -1 = unknown
  function storedIndex(stored, role) {
    var byId = [], bySig = [], sig = roleSig(role);
    for (var i = 0; i < stored.length; i++) {
      var r = stored[i];
      if (!r || typeof r !== 'object') continue;
      if (role.id != null && r.id === role.id) byId.push(i);
      if (roleSig(r) === sig) bySig.push(i);
    }
    return byId.length === 1 ? byId[0] : (bySig.length === 1 ? bySig[0] : -1);
  }
  var RV_KEYS = ['outcomesMode', 'antcv:lastJdText', 'antcv:outcomeRoleMap', 'language', 'stylePackage', 'styleConfig', 'personalInfo'];
  var rvMemo = null;
  // Pure apart from the reads: cv (stored sections) -> [{ results, drop: { bulletIndex: 1 } } | null] per stored role,
  // or null when the export function is not loaded / nothing applies.
  function exportRolesView(cv) {
    try {
      var apply = window.AntcvApplyOutcomesMode;
      if (typeof apply !== 'function' || !Array.isArray(cv) || lsGet('antcv:disable-preview-results') === '1') return null;
      var isExp = function (s) { return s && s.type === 'experience'; };
      var src = cv.find(isExp);
      if (!src || !Array.isArray(src.roles)) return null;
      var margin = academyOn();
      var key = [JSON.stringify(cv), margin].concat(RV_KEYS.map(lsGet));
      if (rvMemo && rvMemo.fn === apply && rvMemo.key.every(function (v, i) { return v === key[i]; })) return rvMemo.view;
      var tagged = JSON.parse(key[0]);
      tagged.find(isExp).roles.forEach(function (r) {
        if (!r || !Array.isArray(r.bullets)) return;
        r.bullets = r.bullets.map(function (b, i) {
          return b == null ? b : (typeof b === 'object' ? Object.assign({}, b, { __bi: i }) : { b: String(b), __bi: i });
        });
      });
      var out = apply(tagged, 'cv', { language: outLang(), forceResults: margin });
      var exp = (Array.isArray(out) ? out : []).find(isExp);
      var af = window.AntcvAcademyFormat;
      var view = src.roles.map(function (r, i) {
        var o = exp && Array.isArray(exp.roles) ? exp.roles[i] : null;
        if (!r || !o || r.on === false) return null;
        var kept = {}, drop = {};
        (Array.isArray(o.bullets) ? o.bullets : []).forEach(function (b) { if (b && b.__bi != null) kept[b.__bi] = 1; });
        (Array.isArray(r.bullets) ? r.bullets : []).forEach(function (b, bi) { if (b != null && !kept[bi]) drop[bi] = 1; });
        var res = typeof o.results === 'string' ? o.results.trim() : '';
        if (res && margin && typeof af.finishResults === 'function') res = af.finishResults(res);
        return { results: res, drop: drop };
      });
      rvMemo = { fn: apply, key: key, view: view };
      return view;
    } catch (_) { return null; }
  }
  // The roles being drawn can be newer than storage, or one page's part of them: they replace their stored copies.
  function viewForRoles(roles) {
    try {
      if (typeof window === 'undefined' || typeof window.AntcvApplyOutcomesMode !== 'function') return null;
      var cv = (JSON.parse(lsGet('sections') || '{}') || {}).cv;
      if (!Array.isArray(cv)) return null;
      var x = cv.findIndex(function (s) { return s && s.type === 'experience' && Array.isArray(s.roles); });
      if (x < 0) return null;
      var stored = cv[x].roles, merged = stored.slice();
      var at = roles.map(function (r) {
        var i = r && typeof r === 'object' ? storedIndex(stored, r) : -1;
        if (i >= 0) merged[i] = r;
        return i;
      });
      cv[x] = Object.assign({}, cv[x], { roles: merged });
      var view = exportRolesView(cv);
      return view ? at.map(function (i) { return i >= 0 ? view[i] : null; }) : null;
    } catch (_) { return null; }
  }

  // roles[] -> rich_block section (forward). Does not mutate `sec`.
  // opts.raw: the roles as given, without the export's Results (callers that already hold export sections).
  // opts.forEditor: include ALL roles (no drop) + stamp on-state, so the EDITOR
  // reconstructs the full roles[] with zero data loss. Default (preview) drops
  // hidden/placeholder roles for Ce parity.
  function adapt(sec, opts) {
    if (!sec || !Array.isArray(sec.roles)) return sec;
    var forEditor = !!(opts && opts.forEditor);
    var roles = sec.roles;
    // hasRealRole gates the placeholder drop so a FRESH me() skeleton (all roles
    // bracketed) keeps its roles visible/editable (matches CV-GHOST-...-002).
    var hasRealRole = roles.some(function (r) { return r && typeof r === 'object' && !isPlaceholderRole(r); });
    var items = [];
    var view = (forEditor || (opts && opts.raw)) ? null : viewForRoles(roles);
    var ec = null;
    try { ec = (!forEditor && !(opts && opts.raw) && window.AntcvAcademyPreview && typeof window.AntcvAcademyPreview.earlier === 'function') ? window.AntcvAcademyPreview.earlier() : null; } catch (_) {}
    var storedRoles = null;
    var storedRi = function (r) {
      if (!storedRoles) {
        storedRoles = [];
        try { storedRoles = (JSON.parse(lsGet('sections') || '{}').cv || []).filter(function (s) { return s && s.type === 'experience' && Array.isArray(s.roles); })[0].roles; } catch (_) {}
      }
      return storedIndex(storedRoles, roles[r]);
    };
    var label = sec._resultsLabel || (!forEditor && RESULTS_LABEL[outLang()]) || 'Results:';
    for (var r = 0; r < roles.length; r++) {
      var role = roles[r];
      if (!role || typeof role !== 'object') continue;
      // Preview parity: the chimera preview (Ce/6832) renders null for on:false,
      // <unused slot>, hasRealRole+placeholder, and export-hidden (targeted app)
      // roles. _ri keeps the TRUE roles[] index, so writeback survives skips.
      // The EDITOR (forEditor) shows ALL roles so itemsToRoles rebuilds the full
      // list with no data loss.
      if (!forEditor) {
        if (role.on === false) continue;
        if (isUnusedSlot(role)) continue;
        if (hasRealRole && isPlaceholderRole(role)) continue;
        try { if (typeof window !== 'undefined' && window.AntcvExportHiddenRole && window.AntcvExportHiddenRole(role)) continue; } catch (_) {}
      }
      var on = role.on !== false;
      var seg = [
        Object.assign({ t: role.title || '', kind: 'role' }, segStyle(role, 'role')),
        Object.assign({ t: role.company || '', kind: 'company' }, segStyle(role, 'company')),
        Object.assign({ t: role.years || '', kind: 'years' }, segStyle(role, 'years')),
        // ROLE-LOCATION-001: seg[3]. Always present so the editor can set it; renderRoleHead
        // hides an empty one in classic format.
        Object.assign({ t: role.location || '', kind: 'location' }, segStyle(role, 'location'))
      ];
      items.push({
        grp: true, roleHead: true, seg: seg,
        intro: typeof role.intro === 'string' ? role.intro : '',   // ROLE-INTRO-001: one line under the role head
        hr: role.roleLineHr !== false,       // horizontal line under role line (default on)
        _rid: role.id != null ? role.id : ('r' + r), _ri: r,
        _key: 'roles.' + r,                  // stable roles-path key for CJLR (worker honours it)
        page: role.page || 1, on: on
      });
      var bl = Array.isArray(role.bullets) ? role.bullets : [];
      var meta = Array.isArray(role.bulletMeta) ? role.bulletMeta : [];
      for (var b = 0; b < bl.length; b++) {
        if (bl[b] == null) continue;
        var bhidden = !!(meta[b] && meta[b].hidden);
        if (!forEditor && bhidden) continue;   // preview drops hidden bullets (parity)
        if (view && view[r] && view[r].drop[b]) continue;   // the export shows it as the Results line
        items.push({ t: String(bl[b]), mk: true, _rid: role.id, _ri: r, _bi: b,
          _key: 'roles.' + r + '.bullets.' + b, hidden: bhidden });
      }
      var results = view && view[r] ? view[r].results : (typeof role.results === 'string' ? role.results.trim() : '');
      if (results) {
        items.push({ b: label, t: results,
          _rid: role.id, _ri: r, _results: true, _key: 'roles.' + r + '.results' });
      }
      // EARLIER-CAREER-PREVIEW-001: the export folds the roles past the page budget into one summary entry after
      // the last full role. Drawn here as one read-only row (no head marker: it travels with the role above it).
      if (ec && storedRi(r) === ec.after) items.push({ grp: true, roleHead: true, _earlier: ec, seg: [], _key: 'earlier-career' });
    }
    // Preserve the section identity/props; only swap the shape the renderer reads.
    var out = {};
    for (var k in sec) if (Object.prototype.hasOwnProperty.call(sec, k)) out[k] = sec[k];
    out.type = 'rich_block';
    out.items = items;
    out.__fromRoles = true;   // marker: editor writeback routes back to roles[]
    out.roles = sec.roles;    // keep the source visible for writeback
    return out;
  }

  // Reverse adapter: rich_block items[] -> roles[]. Used by the EDITOR wiring so
  // RichBlockEditor's structural ops (add/delete/reorder row, add group, edit)
  // rebuild roles[] with NO data loss. Walks items: each roleHead/grp starts a
  // new role (reusing the orig role's non-role-line fields via _rid so pins,
  // outcomes, proofPointIds etc. survive); following body rows are that role's
  // bullets; a Results row sets role.results. Pure.
  function itemsToRoles(items, origRoles) {
    items = Array.isArray(items) ? items : [];
    origRoles = Array.isArray(origRoles) ? origRoles : [];
    var byId = {};
    for (var q = 0; q < origRoles.length; q++) {
      var or = origRoles[q];
      if (or && or.id != null) byId[or.id] = or;
    }
    var out = [];
    var cur = null;
    // Fields the role LINE / bullets own here — everything else on the orig role
    // is carried through untouched.
    var OWNED = { title: 1, company: 1, years: 1, location: 1, bullets: 1, bulletMeta: 1, results: 1, intro: 1, roleLineStyle: 1, roleLineHr: 1, page: 1, on: 1 };
    function startRole(it) {
      var base = (it && it._rid != null && byId[it._rid]) ? byId[it._rid] : null;
      var role = {};
      if (base) for (var k in base) if (Object.prototype.hasOwnProperty.call(base, k) && !OWNED[k]) role[k] = base[k];
      var seg = Array.isArray(it.seg) ? it.seg : null;
      if (seg) {
        role.title = (seg[0] && seg[0].t) || '';
        role.company = (seg[1] && seg[1].t) || '';
        role.years = (seg[2] && seg[2].t) || '';
        // ROLE-LOCATION-001: only write the key when set, so untouched roles keep their shape.
        var __loc = (seg[3] && seg[3].t) || '';
        if (__loc) role.location = __loc;
        var style = {};
        ['role', 'company', 'years', 'location'].forEach(function (kind, idx) {
          var sg = seg[idx] || {}, st = {};
          if (sg.color != null) st.color = sg.color;
          if (sg.bold != null) st.bold = sg.bold;
          if (sg.italic != null) st.italic = sg.italic;
          if (Object.keys(st).length) style[kind] = st;
        });
        if (Object.keys(style).length) role.roleLineStyle = style;
      } else {
        // plain group row (e.g. "+ Group" added a role with just a heading)
        role.title = (it && it.t) || '';
        role.company = '';
        role.years = '';
      }
      // ROLE-INTRO-001: written only when set, so a role without one keeps its shape. An item that does not
      // know the field (an older caller) leaves the stored line alone.
      if (it && typeof it.intro === 'string') { if (it.intro) role.intro = it.intro; }
      else if (base && base.intro) role.intro = base.intro;
      if (it && it.hr === false) role.roleLineHr = false;
      if (it && it.page) role.page = it.page;
      role.on = !(it && it.on === false);
      role.id = (base && base.id != null) ? base.id
        : (it && it._rid != null) ? it._rid
        : ('r' + out.length + '_' + String(role.title || '').replace(/\s+/g, '').slice(0, 6));
      role.bullets = [];
      return role;
    }
    for (var i = 0; i < items.length; i++) {
      var it = items[i];
      if (!it || typeof it !== 'object') continue;
      if (it.roleHead || it.grp) { cur = startRole(it); out.push(cur); continue; }
      if (!cur) { cur = startRole({ seg: [] }); out.push(cur); }   // orphan-body safety
      if (it._results || (typeof it.b === 'string' && /^results?:/i.test(it.b.trim()))) {
        cur.results = it.t != null ? it.t : '';
        continue;
      }
      cur.bullets.push(it.t != null ? it.t : (it.b || ''));
      if (it.hidden) { if (!cur.bulletMeta) cur.bulletMeta = []; cur.bulletMeta[cur.bullets.length - 1] = { hidden: true }; }
    }
    return out;
  }

  // Map a rich_block edit-path ["items", i, field] on an adapted section back to
  // the roles[] mutation. Returns { roles:<new roles[]> } to feed onChange, or
  // null if the path is not writable (e.g. a synthetic label). Pure.
  function writeBack(sec, itemIndex, field, value) {
    if (!sec || !sec.__fromRoles || !Array.isArray(sec.items) || !Array.isArray(sec.roles)) return null;
    var it = sec.items[itemIndex];
    if (!it) return null;
    var ri = it._ri;
    if (ri == null || ri < 0 || ri >= sec.roles.length) return null;
    var roles = sec.roles.slice();
    var role = Object.assign({}, roles[ri]);
    if (it.roleHead) {
      // Heading edit: field is the segment kind (role/company/years) OR a style.
      if (field === 'role') role.title = value;
      else if (field === 'company') role.company = value;
      else if (field === 'years') role.years = value;
      else if (field === 'location') role.location = value;   // ROLE-LOCATION-001
      else if (field === 'intro') role.intro = value;         // ROLE-INTRO-001
      else return null;
    } else if (it._results) {
      role.results = value;
    } else if (it._bi != null) {
      var bl = Array.isArray(role.bullets) ? role.bullets.slice() : [];
      bl[it._bi] = value;
      role.bullets = bl;
    } else {
      return null;
    }
    roles[ri] = role;
    return { roles: roles };
  }

  // Translate a rich_block edit-path ["items", i, field] on an adapted section
  // to the roles[] leaf-path the app's inline editor `p` already understands
  // (the chimera uses ["roles", ri, "title"] etc.). Returns the roles path array
  // or null. This is what makes the adapted rich_block view edit back into
  // roles[] through the UNCHANGED onEdit handler — no writeBack array rebuild.
  function rolesPathFor(sec, itemIndex, field) {
    if (!sec || !sec.__fromRoles || !Array.isArray(sec.items)) return null;
    var it = sec.items[itemIndex];
    if (!it) return null;
    var ri = it._ri;
    if (ri == null) return null;
    if (it.roleHead) {
      if (field === 'role') return ['roles', ri, 'title'];
      if (field === 'company') return ['roles', ri, 'company'];
      if (field === 'years') return ['roles', ri, 'years'];
      if (field === 'location') return ['roles', ri, 'location'];   // ROLE-LOCATION-001
      if (field === 'intro') return ['roles', ri, 'intro'];         // ROLE-INTRO-001
      return null;
    }
    // the label is not content: an edit on it must not overwrite the Results text
    if (it._results) return ['roles', ri, field === 'b' ? 'resultsLabel' : 'results'];
    if (it._bi != null) return ['roles', ri, 'bullets', it._bi];
    return null;
  }

  // Render the 3-segment role line (role · company · years) + optional hr,
  // matching the current chimera by default (owner "match current chimera"):
  //   seg role    = bold + italic, mainSubHeadColor
  //   seg company = normal weight + italic, mainCompanyColor
  //   seg years   = italic, mainYearColor, right-aligned
  //   hr          = 1px mainSubHeadColor under the role line
  // Per-segment {color,bold,italic} overrides win when present (stage-2 editor).
  // Kept in the sidecar so app.js only calls it (minimal minified-mirror surface).
  // ctx = { B, P, T, k, s, exp, C }. React passed explicitly.
  function renderRoleHead(React, ctx, row, i) {
    var h = React.createElement;
    var B = ctx.B, T = ctx.T, k = ctx.k || {}, s = ctx.s, exp = ctx.exp;
    if (row._earlier) {
      var ec = row._earlier, ink = k.mainSubHeadColor || s;
      return h('div', { 'data-antcv-row-path': 'items.' + i, 'data-antcv-rowkey': 'earlier-career', 'data-antcv-earlier-career': '1',
        title: 'Older roles, summarised as in the export. Edit them in the experience panel.',
        style: { marginTop: 6, marginBottom: 2, fontFamily: T, fontSize: exp } },
        ec.title ? h('div', { style: { display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', borderBottom: cphPkg() ? undefined : '1px solid ' + ink, marginBottom: 2 } },
          h('span', { style: { fontWeight: 700, color: ink } }, ec.title),
          h('span', { style: { color: k.mainYearColor || '#595959', whiteSpace: 'nowrap' } }, ec.years)) : null,
        ec.lines.map(function (t, n) {
          return h('p', { key: n, style: { margin: '4px 0 3px', paddingLeft: k.bulletIndent || 24, textIndent: -((k.bulletIndent || 24) - 3), lineHeight: 1.35 } }, (k.bulletChar || '\u25AA') + '\u2002', t);
        }));
    }
    var segs = Array.isArray(row.seg) ? row.seg : [];
    var roleSeg = segs[0] || {}, compSeg = segs[1] || {}, yearSeg = segs[2] || {}, locSeg = segs[3] || {};
    var subColor = k.mainSubHeadColor || s;
    // ROLE-LOCATION-001: 'meta' = "title - company ... (years | location)" (hyphen, owner 2026-09-29); classic unchanged.
    var meta = roleLineFormat() === 'meta';
    var hasLoc = !!(locSeg.t && String(locSeg.t).trim());
    var locLeft = !meta && hasLoc && !!(compSeg.t && String(compSeg.t).trim());
    var left = h('span', {
      style: {
        // Owner 2026-07-14: role line = seg0 BOLD (not italic), seg1 italic, seg2 normal.
        fontSize: exp, fontStyle: roleSeg.italic ? 'italic' : 'normal',
        color: roleSeg.color || subColor, fontWeight: roleSeg.bold === false ? 400 : 700, fontFamily: T
      }
    },
      h(B, { path: ['items', i, 'role'], value: roleSeg.t || '', placeholder: '[Role title]' }),
      compSeg.t ? (meta ? ' - ' : ', ') : '',
      h('span', {
        style: {
          fontWeight: compSeg.bold ? 700 : 400,
          color: compSeg.color || (k.mainCompanyColor || '#333333'),
          // meta: company upright (the v2 reference); classic keeps the italic default.
          fontStyle: compSeg.italic === false || (meta && compSeg.italic == null) ? 'normal' : 'italic'
        }
      }, h(B, { path: ['items', i, 'company'], value: compSeg.t || '', placeholder: '[Company]' })),
      // ROLE-LOCATION-002 (owner 2026-11-14): classic puts the place WITH the company ("company · place"); the
      // right side holds the years alone, so title, company, place and years read as ONE line.
      locLeft ? ' \u00B7 ' : '',
      locLeft ? h(B, { path: ['items', i, 'location'], value: placeOf(locSeg.t || ''), placeholder: '[Location]' }) : null
    );
    var locNode = (meta || (hasLoc && !locLeft)) ? [
      ' | ',
      h(B, { path: ['items', i, 'location'], value: placeOf(locSeg.t || ''), placeholder: '[Location]' })
    ] : [];
    var align = ['left', 'center', 'right', 'justify'].indexOf(ctx.align) >= 0 ? ctx.align : 'justify';
    // The role line is ALWAYS a flex row (role+company | years); a flex row ignores
    // textAlign, so the "Groups" control drives its justifyContent instead:
    //   justify → space-between (role left, years right — the default layout)
    //   left/center/right → the whole line grouped and pushed that way.
    // Keeping the structure stable (always flex) lets antcv-item-align toggle it live
    // via data-antcv-role-line WITHOUT waiting for a React re-render.
    var JC = { left: 'flex-start', center: 'center', right: 'flex-end', justify: 'space-between' }[align] || 'space-between';
    // ROLE-LINE-ONE-001 (owner 2026-11-08): in the default (justify) line the years wrap like the export's right
    // tab - the title keeps its natural width (one line while it fits the column) and the years move to the next
    // line, still on the right, only when they do not fit beside it. The never-wrapping years used to squeeze the
    // title into a narrow column of 2-5 lines. Grouped lines (left / center / right) keep the single flex row.
    var wrap = JC === 'space-between';
    var right = h('span', {
      style: {
        fontSize: exp, color: yearSeg.color || (k.mainYearColor || '#595959'),
        fontStyle: yearSeg.italic ? 'italic' : 'normal', fontFamily: T, whiteSpace: 'nowrap',
        fontWeight: meta && yearSeg.bold == null ? 700 : (yearSeg.bold ? 700 : 400),
        marginLeft: wrap ? 'auto' : undefined
      }
    },
      meta ? '(' : '',
      h(B, { path: ['items', i, 'years'], value: yearSeg.t || '', placeholder: '[Years]' }),
      locNode[0] || null, locNode[1] || null,
      meta ? ')' : ''
    );
    var hrNode = (row.hr !== false && !cphPkg()) ? h('div', { style: { borderBottom: '1px solid ' + subColor, margin: '2px 0 2px' } }) : null;
    // ROLE-INTRO-001 (owner 2027-01-01, the Elma CV): what the company does / what the job was, bold, one line.
    // Part of the head row: it moves to the next page with its role. = docx-worker renderExperience.
    var introNode = (row.intro && String(row.intro).trim()) ? h('div', {
      'data-antcv-role-intro': '1',
      style: { fontSize: exp, fontWeight: 700, fontFamily: T, color: ctx.O || '#111111', lineHeight: 1.25, margin: '1px 0 2px' }
    }, h(B, { path: ['items', i, 'intro'], value: row.intro, placeholder: '' })) : null;
    return h('div', {
      'data-antcv-row-path': 'items.' + i, 'data-antcv-role-head': '1',
      // stamp the role-head key so item-align / section-align can move it via the
      // Groups control (roles.R). Was missing → group CJLR couldn't target it.
      'data-antcv-rowkey': row._key || ('items.' + i),
      style: { marginTop: 0 === i ? 0 : 6, marginBottom: 2 }
    },
      h('div', { 'data-antcv-role-line': '1', style: { display: 'flex', justifyContent: JC, flexWrap: wrap ? 'wrap' : 'nowrap', gap: wrap ? '0 4px' : 4, alignItems: 'baseline' } }, left, right),
      hrNode,
      introNode
    );
  }

  // GENERAL rich_block group heading (Increment A): a group item may carry up to
  // 3 STYLED segments (row.seg = [{t,color,size,bold,italic,sep}]) + an under-group
  // rule (row.hr). Each segment's text is EDITABLE inline via the `B` inline editor
  // at path ["items", i, "seg", n, "t"] — the app's generic deep-path setter
  // commits it to section state, so the edit persists on blur / panel switch and
  // reverts ONLY on undo (owner acceptance criteria 1-2). Layout mirrors the worker
  // renderRichBlock Increment A exactly: inline segments in ONE block honouring the
  // group align (textAlign) — no per-segment padding/border that could reflow while
  // marking (criterion 3). The justify space-between (role-line) + RTL variants land
  // in Increment B (both preview + worker together, to keep parity). ctx = { B, T,
  // k, exp, s, C, align }.
  function renderGroupHead(React, ctx, row, i) {
    var h = React.createElement;
    var B = ctx.B, T = ctx.T, exp = ctx.exp, C = ctx.C;
    var segs = Array.isArray(row.seg) ? row.seg : [];
    // textAlign accepts left|center|right|justify directly — same value the worker
    // paragraph alignment uses, so preview == export.
    var align = ['left', 'center', 'right', 'justify'].indexOf(ctx.align) >= 0 ? ctx.align : 'center';
    var nodes = [];
    for (var n = 0; n < segs.length; n++) {
      var sg = segs[n] || {};
      nodes.push(h('span', {
        key: n,
        style: {
          fontFamily: T,
          fontSize: sg.size ? (sg.size + 'pt') : exp,
          color: sg.color || C,
          fontWeight: sg.bold === false ? 400 : 700,
          fontStyle: sg.italic ? 'italic' : 'normal'
        }
      }, sg.sep || '', h(B, {
        path: ['items', i, 'seg', n, 't'], value: sg.t || '',
        placeholder: '[part ' + (n + 1) + ']'
      })));
    }
    var hrNode = (row.hr && !cphPkg()) ? h('div', { style: { borderBottom: '1px solid ' + C, margin: '2px 0 2px' } }) : null;
    // Increment B — JUSTIFY = role-line layout: first n-1 segments grouped left,
    // last segment right, space-between. Mirrors the chimera role line; the RTL
    // inversion (he/ar) comes free from the document `dir`, exactly as the chimera
    // relies on (no explicit direction here). L/C/R keep all segments inline.
    if (align === 'justify' && nodes.length >= 2) {
      return h('div', {
        'data-antcv-row-path': 'items.' + i, 'data-antcv-group-head': '1', 'data-antcv-rowalign': align, 'data-antcv-rowkey': row._key || ('items.' + i),
        style: { marginTop: 0 === i ? 0 : 6, marginBottom: 2, letterSpacing: 0.3 }
      },
        h('div', { style: { display: 'flex', justifyContent: 'space-between', flexWrap: 'nowrap', gap: 4, alignItems: 'baseline' } },
          h('span', { style: { overflowWrap: 'break-word', wordBreak: 'break-word' } }, nodes.slice(0, -1)),
          h('span', { style: { whiteSpace: 'nowrap' } }, nodes[nodes.length - 1])),
        hrNode);
    }
    return h('div', {
      'data-antcv-row-path': 'items.' + i, 'data-antcv-group-head': '1',
      style: {
        marginTop: 0 === i ? 0 : 6, marginBottom: 2,
        textAlign: align, fontWeight: 700, letterSpacing: 0.3,
        overflowWrap: 'break-word', wordBreak: 'break-word'
      }
    }, nodes, hrNode);
  }

  window.AntcvRolesRichBlock = {
    version: VERSION, isOn: isOn, adapt: adapt, writeBack: writeBack,
    itemsToRoles: itemsToRoles, rolesPathFor: rolesPathFor,
    renderRoleHead: renderRoleHead, renderGroupHead: renderGroupHead, FLAG: FLAG,
    itemAutoPagesToRoleAutoPages: itemAutoPagesToRoleAutoPages,
    exportRolesView: exportRolesView
  };
})();
