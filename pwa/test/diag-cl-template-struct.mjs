/* DIAGNOSTIC — TEMPLATE-STRUCT-DEFAULT-001 (owner 2026-07-03).
 * Boot the real PWA with NO toneRegister and EMPTY cl sections (the fresh/demo
 * state) on doc='cl'; the me() floor must provide the PROPER docx-matching CL
 * skeleton, not the legacy pre-Nordic shape the owner screenshotted.
 *
 * Row 152 (2026-12-07): the skeleton is checked in STORED sections.cl, not in rendered text.
 * CV-PLACEHOLDER-DROP-001 (owner 2026-07, mirrors the worker renderRichBlock) drops every
 * rich_block row whose body is still a full [..] placeholder, and every empty-body row of a
 * headlineOff section, so why / bring / who / foundation rows never reach the preview while
 * they hold template text. CL-V5-STRUCT-001 replaced the 'Need from JD' rows with role_view
 * employer priorities; the why lead reads 'Why this company and position' (owner reword).
 * Run: node pwa/test/diag-cl-template-struct.mjs */
import { chromium } from 'playwright';
import http from 'node:http';
import { readFile, stat } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import path from 'node:path';
const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const MIME = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.png': 'image/png' };
const server = http.createServer(async (req, res) => {
  try { let rel = decodeURIComponent((req.url || '/').split('?')[0]); if (rel === '/') rel = '/index.html'; const fp = path.join(ROOT, rel); const s = await stat(fp).catch(() => null); if (!s || !s.isFile()) { res.writeHead(404); res.end('nf'); return; } res.writeHead(200, { 'content-type': MIME[path.extname(fp)] || 'application/octet-stream' }); res.end(await readFile(fp)); } catch (e) { res.writeHead(500); res.end(String(e && e.message)); }
});
await new Promise((r) => server.listen(0, r));
const base = `http://127.0.0.1:${server.address().port}`;

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1400, height: 1600 } });
const errs = []; page.on('pageerror', (e) => errs.push(String(e && e.message)));
await page.addInitScript(() => {
  try { if (navigator.serviceWorker) navigator.serviceWorker.register = () => Promise.reject(new Error('sw-off')); } catch (_) {}
  localStorage.setItem('antcv:disable-loading-gate', '1');
  localStorage.setItem('antcv:auth:token', 't'); localStorage.setItem('antcv:auth:email', 'fresh@e.com'); localStorage.setItem('antcv:auth:expires_at', '4102444800');
  localStorage.setItem('session', JSON.stringify({ email: 'fresh@e.com', ts: 1717000000000 }));
  localStorage.setItem('step', JSON.stringify('editor')); localStorage.setItem('doc', JSON.stringify('cl'));
  localStorage.setItem('sections', JSON.stringify({ cv: [], cl: [] }));   // empty -> me() floor provides the skeleton
  localStorage.setItem('personalInfo', JSON.stringify({ name: '[Your Name]', wizardCompleted: true }));
  localStorage.setItem('language', JSON.stringify('en')); localStorage.setItem('wizardCompleted', JSON.stringify(true));
  // NO toneRegister — the exact fresh/demo condition that used to fall to legacy
});
await page.goto(base + '/index.html', { waitUntil: 'load', timeout: 30000 });
await page.waitForTimeout(6000);

const snap = await page.evaluate(() => {
  const txt = (document.body.innerText || '').replace(/\s+/g, ' ');
  const secs = (() => { try { return JSON.parse(localStorage.getItem('sections') || '{}'); } catch (_) { return {}; } })();
  const cl = Array.isArray(secs.cl) ? secs.cl : [];
  const by = (id) => cl.find((s) => s && s.id === id) || {};
  const items = (id) => (Array.isArray(by(id).items) ? by(id).items : []);
  const lead = (id) => String((items(id)[0] || {}).b || '');
  const mkRows = (id) => items(id).filter((it) => it && it.mk).length;
  const clJson = JSON.stringify(cl);
  return {
    order: cl.map((s) => s && s.id).join(','),
    types: ['opening', 'why', 'role_view', 'bring', 'contribute', 'who', 'foundation'].map((id) => id + ':' + by(id).type).join(' '),
    greetingStored: by('greeting').content,
    whyLead: lead('why'),
    roleViewLead: lead('role_view'),
    roleViewPriorities: mkRows('role_view'),
    bringLead: lead('bring'), bringRows: mkRows('bring'),
    contributeLead: lead('contribute'), contributeRows: mkRows('contribute'),
    contributeGoal: items('contribute').some((it) => it && it.b === 'Goal'),
    whoLead: lead('who'),
    // preview: the greeting and the filled role_view lead render; placeholder-only rows do not
    previewGreeting: txt.includes('Dear [Hiring Team / Name],'),
    previewRoleView: txt.includes('How I see the role'),
    previewNoInstructionRow: !txt.includes('[NO-JD RULE') && !txt.includes('[EVIDENCE:'),
    legacyGreeting: clJson.includes('Dear [Hiring Manager],') || txt.includes('Dear [Hiring Manager],'),
    legacyFocusRows: clJson.includes('[Focus area 1]') || clJson.includes('[Strategic expertise'),
    legacySpecificThing: clJson.includes('[Specific thing you would do 1]'),
  };
});
console.log(JSON.stringify(snap, null, 1));
if (errs.length) console.log('PAGEERRORS:', errs.slice(0, 4).join(' | '));
const V5 = ['greeting', 'opening', 'why', 'role_view', 'bring', 'contribute', 'who', 'closure'];
const ids = snap.order.split(',');
const orderOk = V5.every((id) => ids.includes(id)) && V5.every((id, i) => i === 0 || ids.indexOf(V5[i - 1]) < ids.indexOf(id));
const checks = {
  'v5 order greeting-opening-why-role_view-bring-contribute-who-closure': orderOk,
  'lead-in parts are rich_block': !/:(?!rich_block)\S+/.test(snap.types),
  'greeting stored as the proper one': snap.greetingStored === 'Dear [Hiring Team / Name],',
  'why lead = Why this company and position': snap.whyLead === 'Why this company and position',
  'role_view lead + 3 employer priorities': snap.roleViewLead === 'How I see the role' && snap.roleViewPriorities >= 3,
  'bring lead + 3 evidence rows': snap.bringLead === 'What I bring' && snap.bringRows >= 3,
  'contribute lead + 3 rows + Goal': snap.contributeLead === 'How I will contribute' && snap.contributeRows >= 3 && snap.contributeGoal,
  'who lead': snap.whoLead === 'Who I am',
  'preview greeting + role_view render': snap.previewGreeting && snap.previewRoleView,
  'preview drops placeholder-only rows (CV-PLACEHOLDER-DROP-001)': snap.previewNoInstructionRow,
  'no legacy pre-Nordic skeleton': !snap.legacyGreeting && !snap.legacyFocusRows && !snap.legacySpecificThing,
  'no page errors': errs.length === 0,
};
for (const [k, v] of Object.entries(checks)) console.log((v ? 'OK   ' : 'FAIL ') + k);
const ok = Object.values(checks).every(Boolean);
console.log(ok ? 'CL-TEMPLATE-STRUCT OK' : 'CL-TEMPLATE-STRUCT FAIL');
await browser.close(); await new Promise((r) => server.close(r));
process.exit(ok ? 0 : 1);
