/* DIAGNOSTIC — PUB-TITLE-YEAR-001 (owner 2026-12-24: "fit the preview to the system export;
 * so title and year only"). The migrated richPub section shows title + year; the store keeps
 * the full citation through a click, a title edit and a reload; a colon stays in the title;
 * a Danish heading follows the rule; research-formal shows the full citation. */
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
const PUB='Self-assembling SWCNT-FET sensors - Karp, Journal of Nanotechnology, 2018, pp. 45-60';
const PUB2='Crosstalk: a lens study - Karp, Optics Letters, 2019';
const browser=await chromium.launch();
const errs=[];
async function boot(style,sec){
  const page=await browser.newPage({viewport:{width:1300,height:1200}});
  page.on('pageerror',e=>errs.push(String(e&&e.message)));
  await page.addInitScript(({style,sec})=>{
    if(localStorage.getItem('__antcvDiagSeeded'))return; localStorage.setItem('__antcvDiagSeeded','1');
    const put=(k,v)=>localStorage.setItem(k,JSON.stringify(v));
    localStorage.setItem('antcv:auth:token','t');localStorage.setItem('antcv:auth:email','g@e.com');localStorage.setItem('antcv:auth:expires_at','4102444800');
    put('session',{email:'g@e.com',ts:1717000000000});put('step','editor');put('doc','cv');
    put('sections',{cv:[{id:'profile',title:'PROFILE',loc:'main',on:true,type:'text',content:'IT expert.'},sec],cl:[]});
    put('personalInfo',{name:'G',stylePrefs:{style}});put('language','en');put('wizardCompleted',true);put('stylePackage','copenhagen-modern');
  },{style,sec});
  await page.goto(base+'/index.html',{waitUntil:'load',timeout:30000});
  await page.waitForTimeout(3500);
  return page;
}
const lines=(page)=>page.evaluate(()=>[...document.querySelectorAll('.antcv-preview-paper [title="Click to edit"][data-antcv-row-path^="items."]')].map(x=>x.textContent.trim()));
const stored=(page)=>page.evaluate(()=>{const c=JSON.parse(localStorage.getItem('sections')).cv; const p=c.find(s=>s.id==='pubs'); return {rich:!!(p&&p.richPub),old:c.some(s=>s.id==='publications'),items:p&&p.items};});
const sec=(o)=>({id:'publications',title:'PUBLICATIONS & PATENTS',loc:'sidebar',on:true,type:'list_italic',items:[PUB,PUB2],...o});
async function main(){
  const page=await boot('nordic-minimal',sec());
  const out={shown:await lines(page),st0:await stored(page)};
  const row=page.locator('.antcv-preview-paper [title="Click to edit"][data-antcv-row-path="items.0"]').first();
  await row.click(); await page.evaluate(()=>document.activeElement.blur()); await page.waitForTimeout(500);
  out.st1=await stored(page);
  await row.click(); await page.keyboard.press('Home'); await page.keyboard.type('New '); await page.evaluate(()=>document.activeElement.blur()); await page.waitForTimeout(900);
  out.st2=await stored(page); out.shown2=await lines(page);
  await page.reload({waitUntil:'load'}); await page.waitForTimeout(3500);
  out.st3=await stored(page); out.shown3=await lines(page);
  await page.close(); return out;
}
const simple=async(style,o)=>{const p=await boot(style,sec(o)); const r=await lines(p); await p.close(); return r;};
const [m,da,ac]=await Promise.all([main(),simple('nordic-minimal',{id:'pubs',richPub:true,loc:'main',title:'PUBLIKATIONER'}),simple('research-formal',{})]);
await browser.close(); await new Promise(x=>server.close(x));
const checks=[]; const check=(n,ok,d)=>{checks.push(ok);console.log(`${n}: ${ok?'OK':'FAIL'}${ok?'':' '+JSON.stringify(d)}`)};
const same=(a,b)=>JSON.stringify(a)===JSON.stringify(b);
const SHORT=['Self-assembling SWCNT-FET sensors - 2018','Crosstalk: a lens study - 2019'];
check('migrated to the richPub section', m.st0.rich&&!m.st0.old, m.st0);
check('title + year shown, colon kept in the title', same(m.shown,SHORT), m.shown);
check('click + blur leaves the stored citation alone', same(m.st1.items,m.st0.items)&&/pp\. 45-60/.test(m.st1.items[0]), m.st1);
check('title edit shows', m.shown2[0]==='New '+SHORT[0], m.shown2);
check('title edit keeps authors, journal, pages', m.st2.items[0]==='New '+PUB, m.st2);
check('both survive a reload', m.shown3[0]==='New '+SHORT[0]&&m.st3.items[0]==='New '+PUB, [m.shown3,m.st3]);
check('Danish heading: title + year', same(da,SHORT), da);
check('research-formal: full citation', ac[0]===PUB&&ac[1]===PUB2, ac);
check('no page errors', errs.length===0, errs.slice(0,2));
const ok=checks.every(Boolean);
console.log(ok?'PUB-PREVIEW OK':'PUB-PREVIEW FAIL');
process.exit(ok?0:1);
