/* antcv-ad-lang.js — DANISH-AD-CV-001 (owner 2026-12-24 "in the tab we opened
 * in Danish, we get the CV in English").
 *
 * House rule DANISH-AD (2026-10): a Danish job ad means the CV and the cover
 * letter default to Danish, unless the user switches the language by hand.
 *
 * Before this file the in-app generate path never read the ad's language: the
 * prompt language was the tab's global output setting alone, so a Danish ad
 * under an English setting produced an English CV. The job-tracker runner
 * (scripts/job-tracker/gen-runner.py detect_language) already followed the
 * rule; this detector uses the SAME stopword lists and threshold, so both
 * paths agree on the same ad.
 *
 *   AntcvAdLang.detect(text)            -> 'da' | 'en'
 *   AntcvAdLang.markManual(lang)        -> the user picked a language by hand
 *   AntcvAdLang.pick(current, jdText)   -> { lang, reason }
 *
 * A hand pick is kept in sessionStorage (THIS tab only — every desktop pane
 * shares one localStorage profile, so a pick in another tab must not count).
 * It binds to the first ad generated after it and stays honoured for that ad's
 * regenerations; a different ad goes back to the ad-language default.
 */
(function (root) {
  'use strict';

  // Mirror of gen-runner.py _DA_STOPWORDS / _EN_STOPWORDS. Keep in step.
  var DA = [' og ', ' til ', ' for ', ' med ', ' som ', ' er ', ' på ', ' af ',
    ' ved ', ' ikke ', ' har ', ' vil ', ' skal ', ' du ', ' dig ',
    ' vi ', ' vores ', ' en ', ' et ', ' den ', ' det '];
  var EN = [' the ', ' and ', ' you ', ' your ', ' we ', ' our ', ' to ', ' for ',
    ' with ', ' of ', ' will ', ' a ', ' in ', ' on ', ' is ', ' are ',
    ' as ', ' at ', ' that ', ' this '];
  var KEY = 'antcv:lang-manual', PENDING = 'antcv:pending-editor-translate';

  function count(t, w) {
    // Non-overlapping, like Python str.count, so both paths score an ad alike.
    var n = 0, i = t.indexOf(w);
    while (i >= 0) { n++; i = t.indexOf(w, i + w.length); }
    return n;
  }

  function detect(text) {
    // Same normalisation as gen-runner: lower-case, pad with one space each side.
    var t = ' ' + String(text || '').toLowerCase() + ' ';
    var da = 0, en = 0, k;
    for (k = 0; k < DA.length; k++) da += count(t, DA[k]);
    for (k = 0; k < EN.length; k++) en += count(t, EN[k]);
    return (da > en * 1.15 && da >= 5) ? 'da' : 'en';
  }

  function fp(text) {
    // Short, stable fingerprint of the ad text (whitespace-insensitive).
    var s = String(text || '').replace(/\s+/g, ' ').trim().slice(0, 4000), h = 5381;
    for (var i = 0; i < s.length; i++) h = ((h << 5) + h + s.charCodeAt(i)) | 0;
    return s ? String(h >>> 0) + ':' + s.length : '';
  }

  function ss() { try { return root.sessionStorage; } catch (_) { return null; } }

  function readManual() {
    try { var v = JSON.parse((ss() && ss().getItem(KEY)) || 'null'); return v && v.lang ? v : null; } catch (_) { return null; }
  }
  function writeManual(v) {
    try { var s = ss(); if (!s) return; v ? s.setItem(KEY, JSON.stringify(v)) : s.removeItem(KEY); } catch (_) {}
  }

  function norm(l) { return String(l || '').toLowerCase().replace(/[^a-z]/g, '').slice(0, 2); }

  function markManual(lang) {
    var L = norm(lang);
    if (!L) return;
    writeManual({ lang: L, at: Date.now(), jd: '' });
  }

  // current: the tab's output-language setting; jdText: the ad being generated.
  function pick(current, jdText) {
    var cur = norm(current) || 'en';
    var text = String(jdText || '');
    if (text.replace(/\s+/g, '').length < 50) return { lang: cur, reason: 'no-ad' };
    var adLang = detect(text), f = fp(text), m = readManual();
    if (m) {
      if (!m.jd) { m.jd = f; writeManual(m); }          // bind the pick to this ad
      if (m.jd === f) return { lang: cur, reason: 'manual' };
      writeManual(null);                                 // a different ad: the pick expires
    }
    if (adLang === 'da' && cur !== 'da') {
      // An expired hand pick may have left the upload view's deferred "translate on editor open"
      // offer (UPLOAD-LANG-DEFER-001) for another language; it would ask to undo the Danish CV.
      try { var s = ss(), p = s && s.getItem(PENDING); if (p && norm(p) !== 'da') s.removeItem(PENDING); } catch (_) {}
      return { lang: 'da', reason: 'danish-ad' };
    }
    return { lang: cur, reason: 'setting' };
  }

  var api = { version: '1.0.0', detect: detect, pick: pick, markManual: markManual, _fp: fp, _readManual: readManual, DA: DA, EN: EN };
  try { root.AntcvAdLang = api; } catch (_) {}
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
})(typeof window !== 'undefined' ? window : globalThis);
