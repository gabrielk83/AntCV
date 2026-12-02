/* DIAGNOSTIC — ADDITIONAL-EXPLODE-001 + ACADEMY-EMPTY-001 (was G-GROUPS-003 / ADDITIONAL-INFO-SPLIT-001).
 * History: the 2026-06 version asserted {group} marker rows inside ADDITIONAL INFORMATION.
 * ADDITIONAL-EXPLODE-001 (owner 2026-06-18) replaced that: the 415 normalizer splits a flat
 * ADDITIONAL section into SEPARATE sidebar sections (languages / interests / accessibility),
 * each with its own toggle. Then ACADEMY-EMPTY-001 (owner 2026-11-06) made the margin preview
 * hide an ACCESSIBILITY section when personalInfo holds no accessibility/communication line,
 * and hide another person's rows (owner facts such as "Copenhagen Wolves") in a foreign CV.
 * Row 152 (DIAG-FLEET-ROT-001), re-pointed 2026-12-02.
 *   A: name 'G', no PI accessibility, owner-fact rugby row -> 3 sections stored, all rows kept;
 *      preview shows LANGUAGES + INTERESTS, hides ACCESSIBILITY and the rugby row.
 * Note: hearing-impaired / live-captions wording is an OWNER_FACT (academy-format), so a foreign CV
 * hides it; B uses a neutral accessibility line on purpose (owner question in the 12-02 report).
 *   B: name 'Anita Jensen', PI accessibility set, a neutral club row -> all three headings
 *      and the club row show (positive control for the hide rules). */
import { chromium } from 'playwright';
import http from 'node:http';
import { readFile, stat } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import path from 'node:path';
const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const MIME = { '.html':'text/html','.js':'text/javascript','.css':'text/css','.json':'application/json' };
const server = http.createServer(async (req,res)=>{ try{ let rel=decodeURIComponent((req.url||'/').split('?')[0]); if(rel==='/')rel='/index.html'; const fp=path.join(ROOT,rel); const s=await stat(fp).catch(()=>null); if(!s||!s.isFile()){res.writeHead(404);res.end('nf');return;} res.writeHead(200,{'content-type':MIME[path.extname(fp)]||'application/octet-stream'}); res.end(await readFile(fp)); }catch(e){res.writeHead(500);res.end(String(e&&e.message));}});
await new Promise(r=>server.listen(0,r));
const port=server.address().port, base=`http://127.0.0.1:${port}`;
const mk = (club) => ({cv:[
  {id:'profile',title:'PROFILE',loc:'main',on:true,type:'text',content:'IT expert.'},
  {id:'additional',title:'ADDITIONAL INFORMATION',loc:'sidebar',on:true,type:'labeled_list',items:[
    {l:'English',v:'Fluent'},
    {l:'Danish',v:'Intermediate (B1)'},
    {l:'Hearing',v:'Hearing impaired — no impact on performance'},
    {l:'Rugby',v:club},
    {l:'Tai-chi',v:'Weekly practice'},
  ]},
],cl:[]});
const browser=await chromium.launch();
async function run(sections, pi){
  const page=await browser.newPage({viewport:{width:1300,height:1400}});
  const errs=[]; page.on('pageerror',e=>errs.push(String(e&&e.message)));
  await page.addInitScript(({sections,pi})=>{
    localStorage.setItem('antcv:auth:token','t');localStorage.setItem('antcv:auth:email','g@e.com');localStorage.setItem('antcv:auth:expires_at','4102444800');
    localStorage.setItem('session',JSON.stringify({email:'g@e.com',ts:1717000000000}));
    localStorage.setItem('step',JSON.stringify('editor'));localStorage.setItem('doc',JSON.stringify('cv'));
    localStorage.setItem('sections',JSON.stringify(sections));localStorage.setItem('personalInfo',JSON.stringify(pi));
    localStorage.setItem('language',JSON.stringify('en'));localStorage.setItem('wizardCompleted',JSON.stringify(true));
    localStorage.setItem('stylePackage',JSON.stringify('copenhagen-modern'));
  },{sections,pi});
  await page.goto(base+'/index.html',{waitUntil:'load',timeout:30000});
  await page.waitForTimeout(5000); // 415 boot sweep (400/1200/3000) + academy preview pass
  const r = await page.evaluate(()=>{
    const cv=JSON.parse(localStorage.getItem('sections')).cv;
    const by=id=>cv.find(s=>s.id===id);
    const labs=id=>((by(id)||{}).items||[]).map(it=>it.l||it.b||'');
    const sidebar=document.querySelector('.antcv-document-sidebar');
    return { ids:cv.map(s=>s.id), lang:labs('languages'), int:labs('interests'), acc:labs('accessibility'), accText:((by('accessibility')||{}).items||[]).map(it=>it.v||it.t||'').join(' | '),
      preview:(sidebar?sidebar.innerText:'').replace(/\s+/g,' ').trim() };
  });
  await page.close();
  return { ...r, errs };
}
const A = await run(mk('Operations manager & assistant coach, Copenhagen Wolves RFC'), {name:'G'});
const B = await run(mk('Volunteer coach, Valby Rowing Club'), {name:'Anita Jensen', accessibility:'Wheelchair user; step-free office access.'});
await browser.close(); await new Promise(x=>server.close(x));
const checks=[]; const check=(n,ok,d)=>{checks.push(ok);console.log(`${n}: ${ok?'OK':'FAIL'}${ok?'':' '+(d||'')}`)};
for (const [tag,r] of [['A',A],['B',B]]) {
  console.log(`${tag} ids:`, JSON.stringify(r.ids)); console.log(`${tag} preview:`, JSON.stringify(r.preview.slice(0,300)));
  check(`${tag} stored: ADDITIONAL split into languages/interests/accessibility`, ['languages','interests','accessibility'].every(i=>r.ids.includes(i)) && !r.ids.includes('additional'), JSON.stringify(r.ids));
  check(`${tag} stored: every row kept in its section`, r.lang.join()==='English,Danish' && r.int.join()==='Rugby,Tai-chi' && r.acc.length===1, JSON.stringify([r.lang,r.int,r.acc]));
  check(`${tag} preview: LANGUAGES + INTERESTS headings`, /LANGUAGES/.test(r.preview) && /INTERESTS/.test(r.preview), r.preview);
  check(`${tag} no page errors`, r.errs.length===0, r.errs.slice(0,2).join(' | '));
}
check('A preview: ACCESSIBILITY hidden (no PI communication line)', !/ACCESSIBILITY/.test(A.preview), A.preview);
check('A preview: owner-fact rugby row hidden in a foreign CV', !/Copenhagen Wolves/.test(A.preview) && /Tai-chi/.test(A.preview), A.preview);
check('A stored: accessibility keeps the flat row', A.acc.join()==='Hearing', A.accText);
check('B stored: accessibility rebuilt from PI (ACCESSIBILITY-REPAIR-001)', /Wheelchair user/.test(B.accText), B.accText);
check('B preview: ACCESSIBILITY shown (PI line present)', /ACCESSIBILITY/.test(B.preview) && /Wheelchair user/.test(B.preview), B.preview);
check('B preview: neutral club row shown', /Valby Rowing Club/.test(B.preview), B.preview);
const ok=checks.every(Boolean);
console.log(ok?'ADDITIONAL-PARTITION OK':'ADDITIONAL-PARTITION FAIL');
process.exit(ok?0:1);
