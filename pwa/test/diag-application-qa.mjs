/* VERIFICATION — APPLICATION-QA-001 P1. With antcv:applicationQuestions populated, the CL gets an
 * `application_qa` rich_block page: one {b:Q,t:A} row per question + a closing line,
 * pageBreakBefore, after closure, rendered in the CL preview.
 * Rules since: QA-HEADER-TRIM-001 (owner 2026-07-04) the section title is the headline, no candidate
 * header row; QA-SECTION-DURABLE-001 (owner 2026-07-04) an empty source never hides a real Q&A page;
 * QA-EMPTY-PAGE-001 (owner 2026-09-06) a page with no answered question is hidden. */
import { chromium } from 'playwright';
import http from 'node:http';
import { readFile, stat } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import path from 'node:path';
const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const MIME = { '.html':'text/html','.js':'text/javascript','.mjs':'text/javascript','.css':'text/css','.json':'application/json','.png':'image/png','.svg':'image/svg+xml','.ico':'image/x-icon' };
const server = http.createServer(async (req,res)=>{ try{ let rel=decodeURIComponent((req.url||'/').split('?')[0]); if(rel==='/')rel='/index.html'; const fp=path.join(ROOT,rel); if(!fp.startsWith(ROOT)){res.writeHead(403);res.end();return;} const s=await stat(fp).catch(()=>null); if(!s||!s.isFile()){res.writeHead(404);res.end('nf');return;} res.writeHead(200,{'content-type':MIME[path.extname(fp)]||'application/octet-stream'}); res.end(await readFile(fp)); }catch(e){res.writeHead(500);res.end(String(e&&e.message));}});
await new Promise(r=>server.listen(0,r)); const port = server.address().port;

const sections = { cv:[ { id:'profile', title:'PROFILE', loc:'main', on:true, type:'text', content:'P' } ], cl:[
  { id:'greeting', title:'Greeting', loc:'main', on:true, type:'text', content:'Dear Team,' },
  { id:'closure', title:'Closure', loc:'main', on:true, type:'text', content:'Yours sincerely,' },
] };
const personalInfo = { name:'Gabriel Karp', headline:'Product / Project Expert | Photonics', email:'a@e.com', phone:'+45', location:'CPH', stylePrefs:{ style:'nordic-minimal' } };
const questions = [
  { question:'Why do you want to work here?', answer:'Because your colony logistics mission matches my seasonal-risk focus, and I have run granary operations end to end.' },
  { question:'Describe a time you handled a supplier conflict.', answer:'I renegotiated an RFQ under time pressure, aligning engineering and procurement on a total-landed-cost view that cut spend 18%.' },
];

const browser = await chromium.launch();
const page = await browser.newPage({ viewport:{ width:1400, height:1000 } });
const errs=[]; page.on('pageerror',e=>errs.push(String(e&&e.message)));
await page.addInitScript(([secs, pi, qs])=>{
  localStorage.setItem('antcv:auth:token','d'); localStorage.setItem('antcv:auth:email','d@e.com'); localStorage.setItem('antcv:auth:expires_at','4102444800');
  localStorage.setItem('session', JSON.stringify({email:'d@e.com',ts:1717000000000}));
  localStorage.setItem('step', JSON.stringify('editor')); localStorage.setItem('doc', JSON.stringify('cl'));
  localStorage.setItem('sections', JSON.stringify(secs)); localStorage.setItem('personalInfo', JSON.stringify(pi));
  localStorage.setItem('antcv:applicationQuestions', JSON.stringify(qs));
}, [sections, personalInfo, questions]);
await page.goto(`http://127.0.0.1:${port}/index.html`, { waitUntil:'domcontentloaded', timeout:60000 });
await page.waitForTimeout(9000);

const populated = await page.evaluate(()=>{
  const secs = JSON.parse(localStorage.getItem('sections')||'{}');
  const s = (secs.cl||[]).find(x=>x.id==='application_qa')||{};
  const txt = [...document.querySelectorAll('.antcv-preview-paper')].map(p=>p.textContent).join('\n');
  return { present:!!s.id, type:s.type, on:s.on, pageBreak:!!s.pageBreakBefore, afterClosure: (secs.cl||[]).findIndex(x=>x.id==='application_qa') > (secs.cl||[]).findIndex(x=>x.id==='closure'),
    title:s.title, closing:(s.items&&s.items.length)?s.items[s.items.length-1].t:'', grp:(s.items||[]).some(x=>x&&x.grp), n:(s.items||[]).length,
    q1:(s.items&&s.items[0])?s.items[0].b:'', a1:(s.items&&s.items[0])?(s.items[0].t||'').slice(0,30):'',
    pvQ:/Why do you want to work here/.test(txt), pvA:/seasonal-risk focus/.test(txt) };
});

// clear the source → the answered page stays on; strip the answers → it hides, not deleted
await page.evaluate(()=>{ localStorage.setItem('antcv:applicationQuestions','[]'); window.AntcvApplicationQa.run(); });
await page.waitForTimeout(500);
const cleared = await page.evaluate(()=>{
  const secs = JSON.parse(localStorage.getItem('sections')||'{}');
  const s = (secs.cl||[]).find(x=>x.id==='application_qa')||{};
  const durable = s.on;
  secs.cl = secs.cl.map(x=>x.id==='application_qa' ? Object.assign({}, x, { items:x.items.map(i=>i.b?Object.assign({}, i, { t:'' }):i) }) : x);
  localStorage.setItem('sections', JSON.stringify(secs)); window.AntcvApplicationQa.run();
  const e = (JSON.parse(localStorage.getItem('sections')).cl||[]).find(x=>x.id==='application_qa')||{};
  return { stillPresent:!!e.id, durable, on:e.on };
});
await browser.close(); await new Promise(rr=>server.close(rr));

console.log('populated:', JSON.stringify(populated,null,1));
console.log('cleared  :', JSON.stringify(cleared));
console.log('app errors:', errs.length, errs.slice(0,2).join(' | '));

let pass=true; const fails=[];
if (errs.length) { pass=false; fails.push('app errors: '+errs.slice(0,2).join(' | ')); }
if (!populated.present) { pass=false; fails.push('application_qa section not created'); }
if (populated.type !== 'rich_block') { pass=false; fails.push('not rich_block: '+populated.type); }
if (populated.on === false) { pass=false; fails.push('should be on when questions exist'); }
if (!populated.pageBreak) { pass=false; fails.push('missing pageBreakBefore (new page)'); }
if (!populated.afterClosure) { pass=false; fails.push('not placed after closure'); }
if (populated.title !== 'Responses to application questions:' || populated.grp) { pass=false; fails.push('headline wrong or header row back: '+populated.title); }
if (!/look forward to expanding/.test(populated.closing)) { pass=false; fails.push('closing line missing: '+populated.closing); }
if (populated.n !== 3) { pass=false; fails.push('expected 3 rows (2 Q&A + closing), got '+populated.n); }
if (populated.q1 !== 'Why do you want to work here?') { pass=false; fails.push('Q1 row wrong: '+populated.q1); }
if (!populated.pvQ || !populated.pvA) { pass=false; fails.push('CL preview missing Q/A: '+JSON.stringify({pvQ:populated.pvQ,pvA:populated.pvA})); }
if (!cleared.stillPresent) { pass=false; fails.push('section deleted on clear (should hide, not delete)'); }
if (cleared.durable === false) { pass=false; fails.push('answered page hidden by an empty source'); }
if (cleared.on !== false) { pass=false; fails.push('unanswered page not hidden, on='+cleared.on); }
console.log('\n'+(pass?'PASS':'FAIL')+' — APPLICATION-QA-001 P1');
if (!pass) { fails.forEach(f=>console.log('  ✗ '+f)); process.exitCode=1; }
else console.log('  CL Application Q&A page: Q/A rich_block + closing line, new page after closure, renders; answered page survives an empty source, unanswered page hides; zero errors.');
