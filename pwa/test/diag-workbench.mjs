/* DIAGNOSTIC: WORKBENCH-001, Chromium, the real app with the Anita persona, phone and desktop.
 * 0 a person (not an automated browser) gets it by default, with a bar to go back; a shared job link opens the intake
 * 1 classic by choice: no host, no body class; the phone gear is tappable
 * 2 on: native bars hidden, Read/Page/Sections/Assistant open, no sidecar markup inside, no 360 px overflow, 44 px targets
 * 3 hide, move, edit and an AI edit each reach the stored sections AND come back on Undo
 * 4 a job with a saved application activates that application; print sees the classic layout
 * 5 back to classic leaves nothing behind
 * Run: node pwa/test/diag-workbench.mjs [phone|desk]   (cloud: see scripts/cloud-cdn-preload.mjs) */
import { chromium } from 'playwright';
import http from 'node:http';
import { readFileSync, existsSync, statSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import path from 'node:path';
const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const MIME = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.png': 'image/png', '.svg': 'image/svg+xml' };
const raw = JSON.parse(readFileSync(path.join(ROOT, '../docs/personas/anita/personalInfo.json'), 'utf8'));
const pi = { ...(raw.personalInfo || raw), wizardCompleted: true };
const S = { cv: [
  { id: 'profile', title: 'PROFILE', loc: 'main', on: true, type: 'text', content: 'Forager lead. Plans routes, stores and crews for a colony of 500+.' },
  { id: 'core_comp', title: 'CORE COMPETENCIES', loc: 'main', on: true, type: 'table', rows: [['Focus Area', 'Strategic Expertise'], ['Route planning', 'Trail mapping']] },
  { id: 'languages', title: 'LANGUAGES', loc: 'sidebar', on: true, type: 'labeled_list', items: [{ l: 'English', v: 'fluent' }] }],
cl: [{ id: 'opening', title: '', loc: 'body', on: true, type: 'rich_block', items: [{ b: '', t: 'Your team plans routes the way my crew does.', bullets: [] }] }] };
const TRACKER = { rev: 1, doc: { rows: [[1, 'Hive', 'Planner', 'Aarhus', '', '', '', '', '', '', '', 'a', 'DDEBF7'], [2, 'Old', 'Clerk', '', '', '', '', '', '', '', '', 'z', 'D9D9D9']], artifacts: { a: { application_id: 77 } } } };
const AI = { reply: 'Done.', edits: [{ sid: 'profile', find: 'Plans routes, stores', replace: 'Plans winter stores, routes', why: 'The ad asks for it.' }], style: [] };
const server = http.createServer((q, r) => { let p = decodeURIComponent(q.url.split('?')[0]); if (p === '/') p = '/index.html'; const f = path.join(ROOT, p); if (!existsSync(f) || !statSync(f).isFile()) { r.writeHead(404); return r.end(); } r.writeHead(200, { 'content-type': MIME[path.extname(f)] || 'application/octet-stream' }); r.end(readFileSync(f)); });
await new Promise((r) => server.listen(0, r));
const base = 'http://127.0.0.1:' + server.address().port;
const browser = await chromium.launch();
let bad = 0, total = 0;
for (const [n, width, height] of [['phone', 390, 844], ['desk', 1440, 900]].filter((x) => !process.argv[2] || process.argv[2] === x[0])) {
  const ok = (t, c, x) => { total++; if (!c) bad++; console.log((c ? 'PASS ' : 'FAIL ') + n + ' ' + t + (c || x === undefined ? '' : '  ' + JSON.stringify(x))); };
  const page = await browser.newPage({ viewport: { width, height }, hasTouch: n === 'phone', isMobile: n === 'phone' });
  const errors = [], active = []; page.on('pageerror', (e) => errors.push(String(e))); page.on('dialog', (d) => d.dismiss().catch(() => {}));
  await page.route(/relay\.test/, (r) => {
    const q = r.request(), u = new URL(q.url()).pathname;
    const send = (json) => r.fulfill({ json, headers: { 'access-control-allow-origin': base, 'access-control-allow-credentials': 'true', 'access-control-allow-headers': 'content-type,x-provider,authorization', 'access-control-allow-methods': 'GET,POST,PUT' } });
    if (q.method() === 'OPTIONS') return send({});
    if (u === '/api/job-tracker') return send(TRACKER);
    if (u === '/api/active') { if (q.method() === 'POST') active.push(q.postDataJSON().application_id); return send({ ok: true }); }
    if (u === '/') return send({ content: [{ text: JSON.stringify(AI) }] });
    return r.abort();
  });
  await page.addInitScript(([s, p]) => {
    if (navigator.serviceWorker) navigator.serviceWorker.register = () => Promise.reject(new Error('off'));
    const d = { 'antcv:disable-loading-gate': '1', 'antcv:auth:token': 't', 'antcv:auth:email': 'demo@e.com', 'antcv:auth:expires_at': '4102444800', session: { email: 'demo@e.com', ts: 1717000000000 }, step: '"editor"', doc: '"cv"', sections: s, personalInfo: p, language: '"en"', proxyUrl: '"https://relay.test"', wizardCompleted: 'true', stylePackage: '"copenhagen-modern"' };
    for (const k in d) if (localStorage.getItem(k) == null) localStorage.setItem(k, typeof d[k] === 'string' ? d[k] : JSON.stringify(d[k]));
  }, [S, pi]);
  // First visit as a person: navigator.webdriver is what keeps the older diags on classic.
  await page.addInitScript(() => Object.defineProperty(Navigator.prototype, 'webdriver', { get: () => false }));
  await page.goto(base + '/?shared_url=' + encodeURIComponent('https://example.com/job/9'), { waitUntil: 'load' });
  await page.waitForFunction(() => document.body.classList.contains('awb-intake'), null, { timeout: 12000 }).catch(() => {});
  await page.waitForFunction(() => [...document.querySelectorAll('input[type=url]')].some((e) => e.value.includes('job/9')), null, { timeout: 8000 }).catch(() => {});
  ok('a shared job link lands in the visible intake field', await page.evaluate(() => { const e = [...document.querySelectorAll('input[type=url]')].find((x) => x.value.includes('job/9')); if (!e || !document.body.classList.contains('awb-intake')) return false; const r = e.getBoundingClientRect(); return document.elementFromPoint(r.left + 20, r.top + r.height / 2) === e; }));
  await page.locator('#antcv-workbench').getByRole('button', { name: 'Back' }).click();
  await page.locator('#antcv-workbench').getByRole('button', { name: 'Use classic' }).click(); await page.waitForTimeout(400);
  await page.evaluate(() => localStorage.setItem('step', '"editor"'));
  await page.goto(base + '/', { waitUntil: 'load' });
  await page.waitForSelector('.antcv-react-bottom-nav'); await page.waitForTimeout(2500);
  const wait = (t) => page.waitForTimeout(t);
  const cv = () => page.evaluate(() => JSON.parse(localStorage.sections).cv);
  const sec = async (id) => (await cv()).find((s) => s.id === id) || {};
  const txt = async (id) => JSON.stringify(await sec(id));
  const state = () => page.evaluate(() => ({ host: !!document.getElementById('antcv-workbench'), cls: /awb-/.test(document.body.className) }));

  ok('the choice of classic survives a reload', JSON.stringify(await state()) === '{"host":false,"cls":false}', await state());
  if (n === 'phone') for (const w of [360, 390]) {
    await page.setViewportSize({ width: w, height }); await wait(500);
    const tap = await page.evaluate(() => { const e = document.querySelector('.antcv-top-settings'), r = e.getBoundingClientRect(); let k = 0; for (let x = r.left + 0.5; x < r.right; x++) { const t = document.elementFromPoint(x, r.top + r.height / 2); if (t && e.contains(t)) k++; } return [k, Math.round(r.width)]; });
    ok('classic Settings gear is fully tappable at ' + w, tap[0] >= tap[1] - 1, tap);
  }
  await page.evaluate(() => window._antcvOpenSettingsRoute({ tier: 'standard', subtab: 'personal' }));
  await page.locator('[data-awb-entry="settings"]').click({ timeout: 6000 }); await wait(900);
  ok('the Settings button turns it on', (await state()).host);

  const W = page.locator('#antcv-workbench'), B = (name) => W.getByRole('button', { name, exact: true }).first();
  const go = async (t) => { await W.locator('.awb-tabs button,.awb-rail button').filter({ hasText: new RegExp('^' + t) }).first().click(); await wait(400); };
  await go('Document');
  ok('native bars are hidden', await page.evaluate(() => getComputedStyle(document.querySelector('.antcv-react-bottom-nav')).visibility === 'hidden'));
  if (n === 'phone') {
    await page.setViewportSize({ width: 360, height }); await wait(300);
    for (const v of ['Read', 'Page', 'Assistant', 'Sections']) {
      await B(v).click(); await wait(450);
      const r = await page.evaluate(() => { const root = document.getElementById('antcv-workbench').shadowRoot, all = [...root.querySelectorAll('button')].map((b) => [b.textContent || b.ariaLabel, b.getBoundingClientRect()]).filter((x) => x[1].width); return { wide: all.filter((x) => x[1].right > innerWidth + 0.5).map((x) => x[0]), small: all.filter((x) => Math.min(x[1].width, x[1].height) < 43.5).map((x) => x[0]), page: document.body.classList.contains('awb-page') }; });
      ok(v + ': fits 360 px, every button 44 px, page shown when it should be', !r.wide.length && !r.small.length && r.page === (v === 'Page' || v === 'Sections'), r);
    }
    await page.setViewportSize({ width, height }); await wait(300);
  } else ok('wide: page in the centre, Sections beside it', await page.evaluate(() => document.body.classList.contains('awb-page')) && await W.locator('.awb-side [data-awb-view=sections]').count() === 1);
  ok('no sidecar markup inside', await page.evaluate(() => !/⇤|⇥/.test(document.getElementById('antcv-workbench').shadowRoot.textContent)));

  await W.getByRole('switch', { name: 'Show Core competencies' }).click(); await wait(300);
  const hid = (await sec('core_comp')).on === false; await B('Undo').click(); await wait(500);
  ok('hide and undo', hid && (await sec('core_comp')).on !== false);
  const ids = async () => (await cv()).map((s) => s.id).join();
  const a = await ids(); await W.getByRole('button', { name: 'Move down: Profile' }).click(); await wait(500); const b = await ids(); await B('Undo last change').click(); await wait(500);
  ok('move and undo', a !== b && a === await ids(), [a, b, await ids()]);

  await W.locator('.awb-item button', { hasText: 'Profile' }).first().click(); await B('Edit text').click();
  await W.locator('textarea.awb-t').last().fill('Forager lead. Plans routes, stores and crews. Edited.'); await B('Save').click(); await wait(900);
  const inPage = await page.evaluate(() => document.querySelector('.antcv-preview-paper').textContent.includes('Edited.')); await B('Undo').click(); await wait(500);
  ok('an edit reaches the page, and undo takes it back', inPage && !(await txt('profile')).includes('Edited.'));

  const t = W.locator('.awb-ask textarea').last(); await t.fill('Lead with winter stock'); await t.press('Enter'); await B('Accept').waitFor();
  ok('nothing changes before Accept', !(await txt('profile')).includes('winter'));
  await B('Accept').click(); await wait(500); const ai = (await txt('profile')).includes('winter stores');
  await W.locator('.awb-diff').getByRole('button', { name: 'Undo' }).click(); await wait(500);
  ok('AI edit: accept, then undo', ai && !(await txt('profile')).includes('winter'));
  if (n === 'phone') await B('Close').click();

  await page.emulateMedia({ media: 'print' });
  ok('print sees the classic layout', await page.evaluate(() => getComputedStyle(document.getElementById('antcv-workbench')).display === 'none' && getComputedStyle(document.querySelector('.antcv-preview-scroll')).position !== 'fixed'));
  await page.emulateMedia({ media: 'screen' });

  await go('Jobs'); await W.locator('[data-awb-job=a]').waitFor();
  ok('Archive is off by default', await W.locator('[data-awb-job=z]').count() === 0);
  await Promise.all([page.waitForNavigation(), W.locator('[data-awb-job=a]').click()]);
  await page.waitForSelector('#antcv-workbench', { state: 'attached' }); await page.waitForSelector('.antcv-react-bottom-nav', { state: 'attached' }); await wait(1500);
  ok('a saved application opens in Document', active.includes(77) && await W.locator('[data-awb-place=doc]').count() === 1, active);
  await B('More').click(); await W.locator('.awb-item', { hasText: 'Classic layout' }).click(); await wait(500);
  ok('classic again, nothing left behind', JSON.stringify(await state()) === '{"host":false,"cls":false}', await state());
  ok('no page errors', errors.length === 0, errors);
  await page.close();
}
await browser.close(); server.close();
console.log(bad ? `${bad} of ${total} FAILED` : `ALL ${total} PASS`);
process.exit(bad ? 1 : 0);
