/* DIAGNOSTIC — PREVIEW-RESULTS-EXPORT-001 (row 160, owner 2026-12-29 "Match the export"); Band E4.
 * The per-role Results lines and bullets DRAWN in the CV preview must equal what the export sends.
 * Preview side: text read from the rendered page. Export side: the real buildPayload() output for the same
 * stored state. Runs the margin layout (default), the band layout, a Danish CV and outcomesMode 'section'.
 * (Until 2026-12-29 this file compared applyOutcomesMode with itself and never read the page.) */
import { chromium } from 'playwright';
import http from 'node:http';
import { readFile, stat } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import path from 'node:path';
const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const MIME = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.css': 'text/css', '.json': 'application/json', '.png': 'image/png', '.svg': 'image/svg+xml' };
const server = http.createServer(async (req, res) => {
  try {
    let rel = decodeURIComponent((req.url || '/').split('?')[0]); if (rel === '/') rel = '/index.html';
    const fp = path.join(ROOT, rel); const s = await stat(fp).catch(() => null);
    if (!s || !s.isFile()) { res.writeHead(404); res.end('nf'); return; }
    res.writeHead(200, { 'content-type': MIME[path.extname(fp)] || 'application/octet-stream' }); res.end(await readFile(fp));
  } catch (_) { res.writeHead(500); res.end('e'); }
});
await new Promise((r) => server.listen(0, r));
const base = `http://127.0.0.1:${server.address().port}`;

const EN = [
  { id: 'rA', title: 'Change Control Lead', company: 'Innoviz', years: '2022-2025', on: true, bullets: ['Owned the governance loop.', 'Ran the weekly board with suppliers.'], results: 'Explicit role A result.' },
  { id: 'rB', title: 'Optics Engineer', company: 'Sirin', years: '2014-2017', on: true, bullets: ['Led the optics stack.', 'Ran supplier audits at two sites.'], proofPointIds: ['ppB1'] },
  { id: 'rC', title: 'R&D Engineer', company: 'Meprolight', years: '2010-2014', on: true, bullets: ['Wrote the firmware for the sight.', 'Cut the calibration cycle from 250 to 10 days.', 'Built the thermal test bench.', 'Documented the assembly line.', 'Trained the production team.'] },
  { id: 'rD', title: 'Computer Administrator', company: 'IDF', years: '2001-2003', on: true, bullets: ['Supported 300 users on the help desk.', 'Kept the backup routine running.', 'Wrote the user guide.'] },
];
const DA = [
  { id: 'rA', title: 'Projektleder', company: 'Nordlys', years: '2022-2025', on: true, bullets: ['Leder det ugentlige møde med leverandørerne.', 'Reducerede ventetiden fra 40 til 12 dage i produktionen.', 'Skriver planen for test og levering.'] },
  { id: 'rB', title: 'Optikingeniør', company: 'Lysværk', years: '2014-2020', on: true, bullets: ['Byggede testbænken til kameraet.', 'Uddannede 25 medarbejdere i målemetoden.'] },
];
const JD = 'Wanted: engineer for hardware development with suppliers, test and documentation. '.repeat(4);
const CASES = [
  { name: 'margin (default)', roles: EN, lang: 'en', layout: null, mode: null, jd: JD, minDerived: 2 },
  { name: 'band', roles: EN, lang: 'en', layout: 'two_column', mode: 'results', jd: JD, minDerived: 2 },
  { name: 'margin, no JD', roles: EN, lang: 'en', layout: null, mode: null, jd: '', minDerived: 2 },
  { name: 'margin, Danish', roles: DA, lang: 'da', layout: null, mode: null, jd: JD, minDerived: 2 },
  { name: 'band, section mode', roles: EN, lang: 'en', layout: 'two_column', mode: 'section', jd: JD, minDerived: 0 },
];
const LABEL = { en: 'Results:', da: 'Resultater:' };

async function runCase(browser, c) {
  const page = await browser.newPage({ viewport: { width: 1400, height: 1600 } });
  const errs = []; page.on('pageerror', (e) => errs.push(String(e && e.message)));
  // these two rewrite SELECTED OUTCOMES after the render: a moving target, not the subject here
  await page.route('**/antcv-outcome-role-select.js*', (r) => r.fulfill({ status: 200, contentType: 'text/javascript', body: '' }));
  await page.addInitScript(({ c }) => {
    const S = (k, v) => localStorage.setItem(k, JSON.stringify(v));
    localStorage.setItem('antcv:auth:token', 't'); localStorage.setItem('antcv:auth:email', 'd@e.com'); localStorage.setItem('antcv:auth:expires_at', '4102444800');
    S('session', { email: 'd@e.com', ts: 1717000000000 }); S('step', 'editor'); S('doc', 'cv'); S('wizardCompleted', true);
    S('language', c.lang); S('stylePackage', 'copenhagen-modern');
    S('personalInfo', { name: 'Bo Tester', proofPointsByRole: [{ id: 'ppB1', text: 'Shipped the camera module on time for 3 products.' }] });
    if (c.jd) { localStorage.setItem('antcv:lastJdText', c.jd); S('meta', { role: 'Engineer', company: 'Testfirma' }); }
    if (c.layout) localStorage.setItem('antcv:cvLayout', c.layout);
    if (c.mode) S('outcomesMode', c.mode);
    S('sections', { cl: [], cv: [
      { id: 'profile', title: 'PROFILE', loc: 'main', on: true, type: 'text', content: 'Engineer.' },
      { id: 'outcomes', title: 'SELECTED OUTCOMES', loc: 'main', on: true, type: 'bullets', items: [{ b: 'Unrelated', t: 'zebra quality lantern improvement' }] },
      { id: 'experience', title: 'PROFESSIONAL EXPERIENCE', loc: 'main', on: true, type: 'experience', roles: c.roles },
      { id: 'tools', title: 'TOOLS & METHODS', loc: 'sidebar', on: true, type: 'labeled_list', items: [{ l: 'Tools', v: 'Jira, SQL' }] },
    ] });
  }, { c });
  await page.goto(base + '/index.html', { waitUntil: 'load', timeout: 60000 });
  await page.waitForTimeout(9000);
  const r = await page.evaluate(async () => {
    const src = [...document.querySelectorAll('script')].map((s) => s.textContent).join('\n').match(/\.\/antcv-docx-client\.js\?v=[^'"]+/)[0];
    const { buildPayload } = await import(src);
    const J = (k, d) => { try { const v = JSON.parse(localStorage.getItem(k)); return v == null ? d : v; } catch (_) { return d; } };
    const before = localStorage.getItem('sections');
    const p = buildPayload({ sections: J('sections', {}), meta: J('meta', {}), doc: 'cv', personalInfo: J('personalInfo', {}), styleConfig: J('styleConfig', {}) || {}, language: J('language', 'en') });
    const all = []; (function walk(x) { if (Array.isArray(x)) x.forEach(walk); else if (x && typeof x === 'object') { if (Array.isArray(x.roles)) all.push(x); else Object.values(x).forEach(walk); } })(p);
    const exp = {}; all.forEach((s) => s.roles.forEach((q) => { if (q && q.on !== false && q.title) (exp[q.title] = exp[q.title] || { results: '', bullets: 0 }, exp[q.title].results = String(q.results || '').replace(/\s+/g, ' ').trim(), exp[q.title].bullets += (q.bullets || []).length); }));
    const vis = (el) => el.getClientRects().length > 0;
    const prev = {}; let cur = null;
    document.querySelectorAll('.antcv-preview-paper [data-antcv-rowkey^="roles."]').forEach((el) => {
      if (!vis(el)) return;
      const k = el.getAttribute('data-antcv-rowkey'), t = (el.textContent || '').replace(/\s+/g, ' ').trim();
      if (el.hasAttribute('data-antcv-role-head')) { cur = prev[t] = { results: '', bullets: 0 }; return; }
      if (!cur) return;
      if (/\.results$/.test(k)) cur.results = t; else if (/\.bullets\.\d+$/.test(k)) { cur.bullets++; cur.text = (cur.text || '') + '\n' + t; }
    });
    return { exp, prev, stored: before === localStorage.getItem('sections'), results: (J('sections', {}).cv.find((s) => s.type === 'experience').roles || []).filter((q) => q.results).length };
  });
  await page.close();
  return { ...r, errs };
}

const browser = await chromium.launch();
const out = []; const queue = CASES.slice();
await Promise.all([0, 1, 2].map(async () => { while (queue.length) { const c = queue.shift(); out.push([c, await runCase(browser, c)]); } }));
await browser.close(); await new Promise((r) => server.close(r));

let ok = true;
const check = (n, pass, d) => { if (!pass) ok = false; console.log(`${n}: ${pass ? 'OK' : 'FAIL ' + (d || '')}`); };
for (const [c, r] of out.sort((a, b) => CASES.indexOf(a[0]) - CASES.indexOf(b[0]))) {
  let same = 0, lines = 0; const diff = [];
  for (const [title, e] of Object.entries(r.exp)) {
    const key = Object.keys(r.prev).find((k) => k.startsWith(title));
    if (!key) { if (!/^(Earlier career|Tidligere karriere)/i.test(title)) diff.push('no preview role: ' + title); continue; }
    const want = e.results ? LABEL[c.lang] + ' ' + e.results : '';
    if (e.results) lines++;
    if (r.prev[key].results !== want) diff.push(`${title}: preview "${r.prev[key].results}" export "${want}"`);
    // the band preview does not mirror the export's own bullet cap; the margin preview does (ELMA-PREVIEW-001)
    else if (!c.layout && r.prev[key].bullets !== e.bullets) diff.push(`${title}: preview ${r.prev[key].bullets} bullets, export ${e.bullets}`);
    else if (want && (r.prev[key].text || '').includes(e.results)) diff.push(`${title}: the Results line is also shown as a bullet`);
    else same++;
  }
  check(`${c.name}: preview = export on ${same} role(s), ${lines} Results line(s)`, !diff.length && same > 0, diff.join(' | '));
  check(`${c.name}: at least ${c.minDerived} derived line(s), stored sections unchanged, no page errors`, lines - r.results >= c.minDerived && r.stored && !r.errs.length, JSON.stringify({ lines, storedResults: r.results, unchanged: r.stored, errs: r.errs.slice(0, 2) }));
}
console.log(ok ? 'RESULTS-PREVIEW-EXPORT-PARITY OK' : 'RESULTS-PREVIEW-EXPORT-PARITY FAIL');
process.exit(ok ? 0 : 1);
