/* DIAGNOSTIC — CHATBOT-APPLY-SCOPE-001. Real selections in the preview, mocked LLM:
 *   A. the word "main" in section 2 -> that word changes, no section's `loc` does;
 *   B. a phrase that also sits in section 1 -> only the selected section changes;
 *   C. a phrase selected in the letter -> only the letter changes, the CV stays. */
import { chromium } from 'playwright';
import http from 'node:http';
import { readFile, stat } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import path from 'node:path';
const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const MIME = { '.html':'text/html; charset=utf-8','.js':'text/javascript','.css':'text/css','.json':'application/json' };
const server = http.createServer(async (req,res)=>{
  if (req.method==='POST') { res.writeHead(200,{'content-type':'application/json'}); res.end(JSON.stringify({content:[{type:'text',text:'{"rewrite":"REWRITTEN","reason":"x","rules":[]}'}]})); return; }
  const rel=decodeURIComponent((req.url||'/').split('?')[0]);
  if (rel==='/config') { res.writeHead(200,{'content-type':'application/json'}); res.end('{"server_keys":{"anthropic":true},"demo":false}'); return; }
  const fp=path.join(ROOT,rel); const s=await stat(fp).catch(()=>null);
  if(!s||!s.isFile()){res.writeHead(404);res.end();return;}
  res.writeHead(200,{'content-type':MIME[path.extname(fp)]||'application/octet-stream'}); res.end(await readFile(fp));
});
await new Promise(r=>server.listen(0,r));
const port=server.address().port;
const SECTIONS={
  cv:[
    {id:'profile',title:'PROFILE',loc:'main',on:true,type:'text',content:'Quality lead who managed supplier audits.'},
    {id:'extra',title:'EXTRA',loc:'main',on:true,type:'text',content:'The main task was that I managed supplier audits in Aarhus.'}],
  cl:[{id:'opening',title:'Opening',loc:'main',on:true,type:'text',content:'At Acme I managed supplier audits every month.'}],
};
const browser=await chromium.launch();
const errs=[];
async function run(doc,sel,within){
  const page=await browser.newPage({viewport:{width:1500,height:1100}});
  page.on('pageerror',e=>errs.push(String(e&&e.message)));
  await page.addInitScript(({port,doc,secs})=>{
    if(localStorage.getItem('__antcvDiagSeeded'))return; localStorage.setItem('__antcvDiagSeeded','1');
    const put=(k,v)=>localStorage.setItem(k,JSON.stringify(v));
    localStorage.setItem('antcv:auth:token','t');localStorage.setItem('antcv:auth:email','d@e.com');localStorage.setItem('antcv:auth:expires_at','4102444800');
    put('session',{email:'d@e.com',ts:1717000000000});put('step','editor');put('doc',doc);put('language','en');
    put('personalInfo',{name:'Anita'});put('proxyUrl','http://127.0.0.1:'+port);put('wizardCompleted',true);put('sections',secs);
  },{port,doc,secs:SECTIONS});
  await page.goto(`http://127.0.0.1:${port}/index.html`,{waitUntil:'load',timeout:30000});
  await page.waitForTimeout(5000);
  const read=()=>page.evaluate(()=>JSON.parse(localStorage.getItem('sections')));
  const before=await read();
  const found=await page.evaluate(({sel,within})=>{
    const host=[...document.querySelectorAll('.antcv-preview-paper [data-antcv-editable-text]')].find(x=>x.textContent.includes(within));
    if(!host)return false;
    const w=document.createTreeWalker(host,NodeFilter.SHOW_TEXT); let n;
    while((n=w.nextNode())){ const i=n.data.indexOf(sel); if(i<0)continue;
      const r=document.createRange(); r.setStart(n,i); r.setEnd(n,i+sel.length);
      const g=getSelection(); g.removeAllRanges(); g.addRange(r);
      document.dispatchEvent(new MouseEvent('mouseup',{bubbles:true})); return true; }
    return false;
  },{sel,within});
  if(found){
    await page.waitForTimeout(400);
    await page.click('#antcv-aibot-pill',{timeout:4000});
    await page.waitForTimeout(300);
    await page.evaluate(()=>[...document.querySelectorAll('#antcv-aibot-panel button')].find(b=>b.textContent==='Shorten').click());
    await page.waitForTimeout(1200);
    await page.evaluate(()=>[...document.querySelectorAll('[data-antcv-aibot-log] button')].find(b=>b.textContent==='Apply').click());
    await page.waitForTimeout(1200);
  }
  const after=await read(); await page.close();
  const changed=[];
  for(const d of ['cv','cl']) (after[d]||[]).forEach((s,i)=>{ if(JSON.stringify(s)!==JSON.stringify(before[d][i])) changed.push(d+':'+s.id); });
  return {found,changed,after};
}
const [A,B,C]=await Promise.all([run('cv','main','in Aarhus'),run('cv','managed supplier audits','in Aarhus'),run('cl','managed supplier audits','At Acme')]);
await browser.close(); server.close();
const checks=[]; const check=(n,ok,d)=>{checks.push(ok);console.log(`${n}: ${ok?'OK':'FAIL'}${ok?'':' '+JSON.stringify(d)}`)};
check('A "main" edits the selected line only', A.found && A.changed.join()==='cv:extra' && /The REWRITTEN task/.test(JSON.stringify(A.after.cv)), A.changed);
check('A every section keeps loc main', A.after.cv.every(s=>s.loc==='main'), A.after.cv.map(s=>s.loc));
check('B a phrase shared with section 1 edits section 2', B.found && B.changed.join()==='cv:extra', B.changed);
check('C a letter edit leaves the CV alone', C.found && C.changed.join()==='cl:opening', C.changed);
check('no page errors', errs.length===0, errs.slice(0,2));
const ok=checks.every(Boolean);
console.log(ok?'CHATBOT-APPLY-SCOPE OK':'CHATBOT-APPLY-SCOPE FAIL');
process.exit(ok?0:1);
