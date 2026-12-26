// DANISH-AD-CV-001 (owner 2026-12-24 "in the tab we opened in Danish, we get the CV in English").
// House rule DANISH-AD: a Danish job ad means a Danish CV and letter, unless the user picks a
// language by hand. Covers the detector, its parity with the job-tracker runner, the hand-pick
// rule, Danish labels for the export projection, and the app.js wiring (prompt + selector state).
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { spawnSync } from 'node:child_process';
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

const require = createRequire(import.meta.url);
const HERE = path.dirname(fileURLToPath(import.meta.url));
const PWA = path.resolve(HERE, '..');
const ROOT = path.resolve(PWA, '..');
const DA_AD = readFileSync(path.join(HERE, 'fixtures', 'jd-danish-logistik.txt'), 'utf8');
const EN_AD = readFileSync(path.join(HERE, 'fixtures', 'jd-english-danish-chrome.txt'), 'utf8');

// A per-test sessionStorage (the hand pick is tab-scoped).
function freshAdLang() {
  const store = new Map();
  globalThis.sessionStorage = {
    getItem: (k) => (store.has(k) ? store.get(k) : null),
    setItem: (k, v) => store.set(k, String(v)),
    removeItem: (k) => store.delete(k),
  };
  delete require.cache[require.resolve(path.join(PWA, 'antcv-ad-lang.js'))];
  return require(path.join(PWA, 'antcv-ad-lang.js'));
}

test('detect: a Danish ad is Danish, an English ad with Danish site chrome is English', () => {
  const A = freshAdLang();
  assert.equal(A.detect(DA_AD), 'da');
  assert.equal(A.detect(EN_AD), 'en');
  assert.equal(A.detect(''), 'en');
});

test('detect matches scripts/job-tracker/gen-runner.py detect_language on the same ads', (t) => {
  const A = freshAdLang();
  const src = readFileSync(path.join(ROOT, 'scripts', 'job-tracker', 'gen-runner.py'), 'utf8');
  const start = src.indexOf('_DA_STOPWORDS = [');
  const end = src.indexOf('def guess_category');
  assert.ok(start > 0 && end > start, 'gen-runner.py detect_language block not found');
  const block = src.slice(start, end);
  const py = block + '\nimport sys, json\nprint(json.dumps([detect_language(open(p, encoding="utf-8").read()) for p in sys.argv[1:]]))\n';
  const files = [path.join(HERE, 'fixtures', 'jd-danish-logistik.txt'), path.join(HERE, 'fixtures', 'jd-english-danish-chrome.txt')];
  let r = null;
  for (const exe of ['python', 'python3', 'py']) {
    r = spawnSync(exe, ['-I', '-c', py, ...files], { encoding: 'utf8' });
    if (r.status === 0) break;
  }
  if (!r || r.status !== 0) { t.skip('no python interpreter'); return; }
  assert.deepEqual(JSON.parse(r.stdout.trim()), files.map((f) => A.detect(readFileSync(f, 'utf8'))));
  // The JS lists are a copy of the python lists: fail loudly when one side changes.
  const lists = (name) => JSON.parse(block.match(new RegExp(name + ' = (\\[[\\s\\S]*?\\])'))[1].replace(/\s+/g, ' '));
  assert.deepEqual(A.DA, lists('_DA_STOPWORDS'));
  assert.deepEqual(A.EN, lists('_EN_STOPWORDS'));
});

test('pick: a Danish ad under an English setting generates Danish', () => {
  const A = freshAdLang();
  assert.deepEqual(A.pick('en', DA_AD), { lang: 'da', reason: 'danish-ad' });
  assert.deepEqual(A.pick('da', DA_AD), { lang: 'da', reason: 'setting' });
  assert.deepEqual(A.pick('en', EN_AD), { lang: 'en', reason: 'setting' });
  assert.equal(A.pick('en', '').lang, 'en');           // no ad: the setting stands
});

test('pick: a hand pick in this tab wins for that ad, and expires on the next ad', () => {
  const A = freshAdLang();
  A.markManual('en');                                   // user chose English by hand
  assert.deepEqual(A.pick('en', DA_AD), { lang: 'en', reason: 'manual' });
  assert.deepEqual(A.pick('en', DA_AD), { lang: 'en', reason: 'manual' });  // regenerate: still English
  const otherAd = DA_AD.replace('Køge', 'Roskilde');
  assert.deepEqual(A.pick('en', otherAd), { lang: 'da', reason: 'danish-ad' }); // new ad: rule applies again
});

test('pick: a Danish-ad override clears a stale "translate to English on editor open" offer', () => {
  const A = freshAdLang();
  sessionStorage.setItem('antcv:pending-editor-translate', 'en');
  assert.equal(A.pick('en', DA_AD).lang, 'da');
  assert.equal(sessionStorage.getItem('antcv:pending-editor-translate'), null);
  sessionStorage.setItem('antcv:pending-editor-translate', 'en');
  A.markManual('en');                                   // a live hand pick keeps its offer
  assert.equal(A.pick('en', DA_AD).lang, 'en');
  assert.equal(sessionStorage.getItem('antcv:pending-editor-translate'), 'en');
});

test('the picked language gives Danish labels in the export projection (DOCX payload path)', () => {
  const A = freshAdLang();
  globalThis.window = globalThis;
  const AF = require(path.join(PWA, 'antcv-academy-format.js'));
  const lang = A.pick('en', DA_AD).lang;                // antcv-docx-client buildPayload({language}) -> apply({lang})
  const cv = [
    { id: 'core_comp', title: 'KERNEKOMPETENCER', loc: 'main', on: true, type: 'table',
      rows: [['The role needs', 'What I bring, with proof'], ['Planlægning af leverancer', 'Koordinerede leverancer for tre lagre']] },
    { id: 'languages', title: 'SPROG', loc: 'sidebar', on: true, type: 'list',
      items: [{ b: 'Danish', t: 'native' }, { b: 'English', t: 'fluent' }] },
  ];
  const out = AF.apply(cv, { lang, jdText: DA_AD, company: 'Testlager ApS', role: 'Logistikkoordinator', name: 'Anita Myre-Kornfeldt' }).sections;
  const table = out.find((s) => s.id === 'core_comp');
  assert.deepEqual(table.rows[0], ['Rollen kræver', 'Det bringer jeg, med belæg']);
  const langs = out.find((s) => s.id === 'languages');
  const txt = JSON.stringify(langs.items);
  assert.match(txt, /Dansk/);
  assert.match(txt, /Engelsk/);
  assert.doesNotMatch(txt, /"English"/);
});

test('app.js wiring: the prompt language and the Danish lock follow the ad', () => {
  const s = readFileSync(path.join(PWA, 'app.js'), 'utf8');
  assert.equal(s.split('window.AntcvAdLang.pick(Be,Qt&&tn&&tn.text||[sn||""].concat((dn||[]).map(e=>e&&e.text||"")).join("\\n"))').length - 1, 1, 'generate path asks AntcvAdLang (JD file, else the signals)');
  assert.equal(s.split('i="da"===__adl,l=__langPromptName(__adl)').length - 1, 1, 'Danish lock + LANGUAGE line read the picked language');
  assert.equal(s.split('const i="da"===Be,l=__langPromptName(Be)').length - 1, 0, 'old setting-only path is gone');
  assert.equal(s.split('window.AntcvAdLang.markManual(__l)').length - 1, 2, 'both language pickers record a hand pick');
});

test('app.js wiring: app load writes the language as JSON and moves the React selector', () => {
  const s = readFileSync(path.join(PWA, 'app.js'), 'utf8');
  assert.equal(s.split('localStorage.setItem("language",__al)').length - 1, 0, 'no raw write: u.get parsed a raw "da" to the "en" default');
  assert.equal(s.split('localStorage.setItem("language",JSON.stringify(__al))').length - 1, 2);
  assert.equal(s.split('window.__antcvLangState&&window.__antcvLangState(__al)').length - 1, 2);
  assert.equal(s.split('Vt=(window.__antcvLangState=$e,').length - 1, 1, 'selector state bridge');
  // The app reads the key with JSON.parse: a raw value falls back to English.
  const get = (v) => { try { return v ? JSON.parse(v) : 'en'; } catch (_) { return 'en'; } };
  assert.equal(get('da'), 'en');
  assert.equal(get(JSON.stringify('da')), 'da');
});

test('the plural "PUBLICATIONS & PATENTS" heading has a Danish (and es/zh) title', () => {
  // The template and antcv-publications-main-757.js title the section in the plural; the map only
  // had the singular key, so a Danish CV kept the English heading (owner 2026-12-26).
  const s = readFileSync(path.join(PWA, 'app.js'), 'utf8');
  assert.equal(s.split('"PUBLICATIONS & PATENTS":"PUBLIKATIONER & PATENTER"').length - 1, 1);
  assert.equal(s.split('"PUBLICATIONS & PATENTS":"PUBLICACIONES Y PATENTES"').length - 1, 1);
  assert.equal(s.split('"PUBLICATIONS & PATENTS":"出版物与专利"').length - 1, 1);
  assert.match(readFileSync(path.join(PWA, 'antcv-publications-main-757.js'), 'utf8'), /title: 'PUBLICATIONS & PATENTS'/);
});

test('sidecars: ribbon snap and lang bar write JSON and read either form', () => {
  const relang = readFileSync(path.join(PWA, 'antcv-babel-relang.js'), 'utf8');
  assert.match(relang, /localStorage\.setItem\('language', JSON\.stringify\(K\)\)/);
  assert.doesNotMatch(relang, /localStorage\.setItem\('language', K\)/);
  const ui = readFileSync(path.join(PWA, 'antcv-language-ui-429.js'), 'utf8');
  assert.match(ui, /localStorage\.setItem\('language', JSON\.stringify\(next\)\)/);
  assert.match(ui, /getItem\('language'\) \|\| ''\)\.toLowerCase\(\)\.replace\(\/\["'\]\/g, ''\)/);
  const html = readFileSync(path.join(PWA, 'index.html'), 'utf8');
  assert.match(html, /<script src="antcv-ad-lang\.js\?v=[^"]+" defer><\/script>/);
});
