/* DIAGNOSTIC — PREVIEW-RESULTS-EXPORT-001: editing a role's Results line in the CV preview.
 * A click without a change saves nothing; an edit (stored or derived line, page 1 or a later page, inline or in
 * text-edit mode) lands in THAT role's results and nowhere else; the label is not content; no event storm. */
import { chromium } from 'playwright';
import http from 'node:http';
import { readFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import path from 'node:path';
const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const MIME = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.css': 'text/css' };
const server = http.createServer(async (q, r) => {
  let u = decodeURIComponent(q.url.split('?')[0]); if (u === '/') u = '/index.html';
  try { const b = await readFile(path.join(ROOT, u)); r.writeHead(200, { 'content-type': MIME[path.extname(u)] || 'application/octet-stream' }); r.end(b); } catch { r.writeHead(404); r.end(); }
});
await new Promise((r) => server.listen(0, r));
const long = (n) => `Bullet ${n} describes ordinary duty work with suppliers, records and daily planning in the team over time.`;
const role = (id, title, y, extra) => ({ id, title, company: 'Co ' + id, years: y, on: true, bullets: [long(1), `Reduced waiting time from ${40 + y.length} to 1${id.charCodeAt(0) % 9} days in line ${id}.`, long(2)], ...extra });
const ROLES = [role('a', 'Lead', '2022 - 2025'), role('h', 'Hidden role', '2021', { on: false }), role('b', 'Engineer', '2018 - 2022', { results: 'Stored line.' }), role('c', 'Tester', '2014 - 2018'), role('d', 'Planner', '2010 - 2014')];
const browser = await chromium.launch();
let ok = true; const check = (n, pass, d) => { if (!pass) ok = false; console.log(`${n}: ${pass ? 'OK' : 'FAIL ' + (d || '')}`); };

async function session(name, breakAt) {
  const page = await browser.newPage({ viewport: { width: 1500, height: 1400 } });
  const errs = []; page.on('pageerror', (e) => errs.push(e.message));
  await page.addInitScript(({ ROLES, breakAt }) => {
    const S = (k, v) => localStorage.setItem(k, JSON.stringify(v));
    localStorage.setItem('antcv:auth:token', 't'); localStorage.setItem('antcv:auth:email', 'd@e.com'); localStorage.setItem('antcv:auth:expires_at', '4102444800');
    S('session', { email: 'd@e.com', ts: 1717000000000 }); S('step', 'editor'); S('doc', 'cv'); S('wizardCompleted', true); S('personalInfo', { name: 'Bo Tester' });
    localStorage.setItem('antcv:lastJdText', 'Engineer wanted for hardware development. '.repeat(6)); S('meta', { role: 'Engineer', company: 'Testfirma' });
    const roles = JSON.parse(JSON.stringify(ROLES)); if (breakAt) roles.forEach((r, i) => { if (i >= breakAt) r.page = 2; });
    S('sections', { cl: [], cv: [
      { id: 'profile', title: 'PROFILE', loc: 'main', on: true, type: 'text', content: 'Engineer.' },
      { id: 'outcomes', title: 'SELECTED OUTCOMES', loc: 'main', on: true, type: 'bullets', items: [{ b: 'Zebra', t: 'lantern unrelated' }] },
      { id: 'experience', title: 'PROFESSIONAL EXPERIENCE', loc: 'main', on: true, type: 'experience', roles },
      { id: 'tools', title: 'TOOLS', loc: 'sidebar', on: true, type: 'labeled_list', items: [{ l: 'Tools', v: 'Jira, SQL' }] }] });
  }, { ROLES, breakAt });
  await page.goto(`http://127.0.0.1:${server.address().port}/`, { waitUntil: 'load', timeout: 60000 });
  await page.waitForTimeout(8000);
  const stored = () => page.evaluate(() => Object.fromEntries(JSON.parse(localStorage.sections).cv.find((s) => s.type === 'experience').roles.map((r) => [r.id, { r: r.results || '', n: r.bullets.length }])));
  // the Results text span that currently shows `text`
  const line = (text) => page.locator('.antcv-preview-paper [data-antcv-rowkey$=".results"] > [data-antcv-editable-text]').filter({ hasText: text }).first();
  const type = async (loc, text) => { await loc.click(); await page.waitForTimeout(250); await page.keyboard.press('Control+A'); await page.keyboard.type(text); await page.evaluate(() => document.activeElement.blur()); await page.waitForTimeout(1500); };
  return { name, page, errs, stored, line, type };
}

async function inline() {
  const s = await session('page 1');
  const s0 = await s.stored();
  await s.line('in line a').click(); await s.page.evaluate(() => document.activeElement.blur()); await s.page.waitForTimeout(800);
  check('click without a change saves nothing', JSON.stringify(await s.stored()) === JSON.stringify(s0));
  await s.type(s.line('in line a'), 'EDITED a.');
  await s.type(s.line('Stored line.'), 'EDITED b.');
  await s.type(s.line('in line d'), 'EDITED d.');
  const a = await s.stored();
  check('derived and stored lines save to their own role only', a.a.r === 'EDITED a.' && a.b.r === 'EDITED b.' && a.d.r === 'EDITED d.' && !a.c.r && !a.h.r && Object.values(a).every((x) => x.n === 3), JSON.stringify(a));
  check('the preview shows the edits', await s.line('EDITED a.').count() === 1 && await s.line('EDITED b.').count() === 1 && await s.line('EDITED d.').count() === 1);
  const label = s.page.locator('.antcv-preview-paper [data-antcv-rowkey$=".results"] > span [data-antcv-editable-text]').first();
  await s.type(label, 'Outcome'); 
  check('an edit on the label changes no role', JSON.stringify(await s.stored()) === JSON.stringify(a), JSON.stringify(await s.stored()));
  const n = await s.page.evaluate(() => new Promise((r) => { let n = 0; addEventListener('antcv:sections-updated', () => n++); setTimeout(() => r(n), 5000); }));
  check('at rest after the edits', n <= 1 && !s.errs.length, JSON.stringify({ n, errs: s.errs }));
  await s.page.close();
}
async function laterPage() {
  const s = await session('page 2', 3);
  const wrapped = await s.page.evaluate(() => [...document.querySelectorAll('.antcv-preview-paper [data-antcv-role-index] [data-antcv-rowkey$=".results"]')].map((e) => e.textContent));
  await s.type(s.line('in line d'), 'EDITED d2.');
  const a = await s.stored();
  check('a role on a later page saves to its own role', wrapped.length > 0 && a.d.r === 'EDITED d2.' && !a.a.r && !a.c.r && a.b.r === 'Stored line.', JSON.stringify({ wrapped, a }));
  await s.page.close();
}
async function textMode() {
  const s = await session('text mode');
  await s.line('in line c').dblclick(); await s.page.waitForTimeout(1200);
  await s.type(s.line('in line c'), 'EDITED c.');
  await s.page.waitForTimeout(1500);
  const a = await s.stored();
  check('text-edit mode saves to the same role', a.c.r === 'EDITED c.' && !a.a.r && !a.d.r && a.b.r === 'Stored line.' && !s.errs.length, JSON.stringify({ a, errs: s.errs }));
  await s.page.close();
}
await Promise.all([inline(), laterPage(), textMode()]);
await browser.close(); server.close();
console.log(ok ? 'PREVIEW-RESULTS-EDIT OK' : 'PREVIEW-RESULTS-EDIT FAIL');
process.exit(ok ? 0 : 1);
