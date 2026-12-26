/* DIAGNOSTIC — PANEL-CHURN-001. diag-rerender-storm.mjs boots the editor and
 * measures idle mutations, but never opens the left section panel, so it
 * missed a churn found on 2026-12-24: with the panel open and no input, rows
 * and buttons were rewritten every frame (data-antcv-page-color,
 * data-antcv-main-action, data-antcv-panel-label, row style,
 * data-antcv-sidebar-row-279, align-cycler re-injection).
 *
 * This diag boots the editor, opens the section panel (the button whose text
 * starts with "¶"), lets it settle, then tallies 5 s of idle mutations by
 * (type + attribute + tag.class). PASS when total < 30/s AND no single source
 * > 10/s AND no page errors.
 *
 *   node pwa/test/diag-panel-churn.mjs            # gate
 *   DIAG_STACKS=1 node pwa/test/diag-panel-churn.mjs
 *       also wraps setAttribute / removeAttribute / style writes /
 *       appendChild / insertBefore / removeChild and tallies the writing
 *       script per attribute (first antcv-*.js / app.js frame of the stack).
 *   DIAG_DETAIL=1 also prints up to 3 sample records (element, old, new value)
 *       per top source.
 *   DIAG_DRILL="PROFESSIONAL EXPERIENCE"  measure inside that section's
 *       editor (click its title in the panel) instead of the section list.
 *   DIAG_KILL=antcv:disable-section-list-groups  # set a kill-switch key
 */
import { chromium } from 'playwright';
import http from 'node:http';
import { readFile, stat } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import path from 'node:path';
const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const STACKS = !!process.env.DIAG_STACKS;
const KILL = (process.env.DIAG_KILL || '').split(',').filter(Boolean);
const MIME={'.html':'text/html','.js':'text/javascript','.css':'text/css','.json':'application/json','.png':'image/png','.jpg':'image/jpeg','.svg':'image/svg+xml','.ico':'image/x-icon','.webmanifest':'application/manifest+json','.woff':'font/woff','.woff2':'font/woff2','.ttf':'font/ttf'};
const server=http.createServer(async(req,res)=>{try{let rel=decodeURIComponent((req.url||'/').split('?')[0]);if(rel==='/')rel='/index.html';const fp=path.join(ROOT,rel);const s=await stat(fp).catch(()=>null);if(!s||!s.isFile()){res.writeHead(404);res.end('nf');return;}res.writeHead(200,{'content-type':MIME[path.extname(fp)]||'application/octet-stream'});res.end(await readFile(fp));}catch(e){res.writeHead(500);res.end(String(e));}});
await new Promise(r=>server.listen(0,r));
const port=server.address().port;
// A fuller CV than the storm diag: sidebar + main sections, a role with
// bullets, so the panel renders page buttons, sidebar rows and align cyclers.
const sections={cv:[
  {id:'profile',title:'PROFILE',loc:'main',on:true,type:'text',content:'Profile text for the preview. '.repeat(6)},
  {id:'contribute',title:'HOW I WOULD CONTRIBUTE',loc:'main',on:true,type:'text_bullets',intro:'Intro line.',items:['First concrete action with outcome.','Second concrete action with outcome.'],closing:'Closing value line.'},
  {id:'experience',title:'PROFESSIONAL EXPERIENCE',loc:'main',on:true,type:'experience',roles:[
    {id:'r1',title:'Engineer',company:'Acme',years:'2020 - 2024',on:true,bullets:['Did a thing with a result.','Did another thing with a result.']},
    {id:'r2',title:'Junior engineer',company:'Beta',years:'2017 - 2020',on:true,bullets:['Built a tool.']}]},
  {id:'skills',title:'KEY SKILLS',loc:'sidebar',on:true,type:'labeled_list',items:[{l:'Optics',v:'Lens design'},{l:'PM',v:'Gantt, risk'}]},
  {id:'languages',title:'LANGUAGES',loc:'sidebar',on:true,type:'tags',items:['English','Danish']},
  {id:'education',title:'EDUCATION',loc:'sidebar',on:true,type:'list',items:['MSc Physics, 2016']},
],cl:[]};
const browser=await chromium.launch();
const page=await browser.newPage({viewport:{width:1400,height:1000}});
await page.addInitScript(({secs,kill,stacks})=>{
  localStorage.setItem('antcv:auth:token','t');localStorage.setItem('antcv:auth:email','d@e.com');localStorage.setItem('antcv:auth:expires_at','4102444800');
  localStorage.setItem('session',JSON.stringify({email:'d@e.com',ts:1717000000000}));
  localStorage.setItem('step',JSON.stringify('editor'));localStorage.setItem('doc',JSON.stringify('cv'));
  localStorage.setItem('sections',JSON.stringify(secs));localStorage.setItem('personalInfo',JSON.stringify({name:'A'}));
  for(const k of kill)localStorage.setItem(k,'1');
  if(!stacks)return;
  // Stack tally: wrap the DOM writers before any app script runs. Off until
  // window.__pcArm is true so boot churn does not count.
  const T=window.__pcStacks=new Map();
  const src=()=>{const st=String(new Error().stack||'').split('\n').slice(2);
    for(const l of st){const m=l.match(/\/((?:antcv-[^/?:]+|app)\.js)[^:]*:(\d+):(\d+)/);if(m)return m[1]+':'+m[2]+':'+m[3];}
    return '?';};
  const rec=(what)=>{if(!window.__pcArm)return;const k=what+' <- '+src();T.set(k,(T.get(k)||0)+1);};
  const E=Element.prototype;
  const sa=E.setAttribute;E.setAttribute=function(n,v){if(window.__pcArm&&this.getAttribute(n)!==String(v))rec('set:'+n);else if(window.__pcArm)rec('set-same:'+n);return sa.call(this,n,v);};
  const ra=E.removeAttribute;E.removeAttribute=function(n){if(window.__pcArm&&this.hasAttribute(n))rec('rm:'+n);return ra.call(this,n);};
  const N=Node.prototype;
  for(const fn of ['appendChild','insertBefore','removeChild','replaceChild']){const o=N[fn];N[fn]=function(...a){rec('dom:'+fn);return o.apply(this,a);};}
  for(const fn of ['append','prepend','remove','replaceWith','before','after']){const o=E[fn];if(o)E[fn]=function(...a){rec('dom:'+fn);return o.apply(this,a);};}
  const tc=Object.getOwnPropertyDescriptor(Node.prototype,'textContent');
  Object.defineProperty(Node.prototype,'textContent',{get:tc.get,set(v){rec('text');return tc.set.call(this,v);},configurable:true});
  const ih=Object.getOwnPropertyDescriptor(Element.prototype,'innerHTML');
  Object.defineProperty(Element.prototype,'innerHTML',{get:ih.get,set(v){rec('innerHTML');return ih.set.call(this,v);},configurable:true});
  const C=CSSStyleDeclaration.prototype;
  const sp=C.setProperty;C.setProperty=function(p,v,pr){rec('style:'+p);return sp.call(this,p,v,pr);};
  const rp=C.removeProperty;C.removeProperty=function(p){rec('style-rm:'+p);return rp.call(this,p);};
  // Named style props (el.style.border = ...) are own properties of each
  // style instance in this Chromium, so no prototype wrap sees them. Hand out
  // a Proxy from the element's style getter instead (diag only).
  const es=Object.getOwnPropertyDescriptor(HTMLElement.prototype,'style');
  const PX=new WeakMap();
  Object.defineProperty(HTMLElement.prototype,'style',{configurable:true,
    get(){const real=es.get.call(this);let px=PX.get(real);
      if(!px){px=new Proxy(real,{
        get(t,k){const v=Reflect.get(t,k,t);return typeof v==='function'?v.bind(t):v;},
        set(t,k,v){if(window.__pcArm&&typeof k==='string'){rec((String(t[k])===String(v)?'style-same:':'style:')+k);}return Reflect.set(t,k,v,t);}});
        PX.set(real,px);}
      return px;},
    set(v){rec('style=');return es.set.call(this,v);}});
},{secs:sections,kill:KILL,stacks:STACKS});
const errs=[];
page.on('pageerror',e=>errs.push('pageerror: '+(e&&e.message)));
await page.goto(`http://127.0.0.1:${port}/index.html`,{waitUntil:'load',timeout:30000});
await page.waitForTimeout(6000);
// Open the section panel: the button whose visible text starts with the pilcrow.
const opened=await page.evaluate(()=>{
  const bs=[...document.querySelectorAll('button')].filter(b=>/^\s*\u00b6/.test(b.textContent||''));
  const b=bs.find(x=>x.offsetParent)||bs[0];
  if(!b)return {ok:false,cands:[...document.querySelectorAll('button')].map(x=>(x.textContent||'').trim().slice(0,20)).filter(Boolean).slice(0,60)};
  b.click();return {ok:true,text:(b.textContent||'').trim().slice(0,40)};
});
if(!opened.ok){console.log('PANEL BUTTON NOT FOUND; buttons:',JSON.stringify(opened.cands));await browser.close();server.close();process.exit(2);}
console.log('opened panel via:',JSON.stringify(opened.text));
if(process.env.DIAG_DRILL){
  const drilled=await page.evaluate((title)=>{
    const row=[...document.querySelectorAll('[data-section-row-index]')].find(x=>(x.textContent||'').includes(title));
    const t=row&&[...row.querySelectorAll('*')].find(x=>x.children.length===0&&(x.textContent||'').includes(title));
    if(t)t.click();return !!t;},process.env.DIAG_DRILL);
  console.log('drilled into',JSON.stringify(process.env.DIAG_DRILL),drilled);
  if(!drilled){await browser.close();server.close();process.exit(2);}
  await page.waitForTimeout(1500);
}
// Let the panel mount and its sidecars' staggered timers (up to ~3 s) finish.
await page.waitForTimeout(5000);
const r=await page.evaluate(async()=>{
  const tally=new Map();
  const key=(m)=>{
    const t=m.target&&m.target.nodeType===1?m.target:null;
    const tag=t?t.tagName+(t.className&&typeof t.className==='string'?'.'+t.className.trim().split(/\s+/).slice(0,2).join('.'):''):String(m.target&&m.target.nodeName||'?');
    return m.type==='attributes'?`attr:${m.attributeName} on ${tag}`:`${m.type} on ${tag}`;
  };
  const samples=new Map();
  const mo=new MutationObserver((recs)=>{for(const m of recs){const k=key(m);tally.set(k,(tally.get(k)||0)+1);
    const sl=samples.get(k)||[];if(sl.length<3&&m.type==='attributes'){const t=m.target;
      sl.push({el:(t.outerHTML||'').slice(0,140),old:String(m.oldValue).slice(0,160),now:String(t.getAttribute(m.attributeName)).slice(0,160)});samples.set(k,sl);}}});
  mo.observe(document.body,{childList:true,subtree:true,attributes:true,attributeOldValue:true,characterData:true});
  let rafCount=0;const origRaf=window.requestAnimationFrame.bind(window);
  window.requestAnimationFrame=(cb)=>origRaf((ts)=>{rafCount++;return cb(ts);});
  window.__pcArm=true;
  const SECONDS=5;
  await new Promise(r=>setTimeout(r,SECONDS*1000));
  window.__pcArm=false;
  mo.disconnect();
  const total=[...tally.values()].reduce((a,b)=>a+b,0);
  const top=[...tally.entries()].sort((a,b)=>b[1]-a[1]).slice(0,15)
    .map(([k,v])=>({src:k,perSec:+(v/SECONDS).toFixed(1),samples:samples.get(k)}));
  const stacks=window.__pcStacks?[...window.__pcStacks.entries()].sort((a,b)=>b[1]-a[1]).slice(0,40).map(([k,v])=>({k,perSec:+(v/SECONDS).toFixed(1)})):null;
  const panelRows=document.querySelectorAll('[data-antcv-sidebar-row-279],[data-antcv-page-color]').length;
  return {totalPerSec:+(total/SECONDS).toFixed(1),rafPerSec:+(rafCount/SECONDS).toFixed(1),top,stacks,panelRows};
});
await browser.close();await new Promise(r2=>server.close(r2));
console.log('panel nodes (row-279 / page-color):',r.panelRows);
console.log('panel-open idle mutations/sec:',r.totalPerSec,'| rAF callbacks/sec:',r.rafPerSec);
console.log('top sources:');
for(const t of r.top){console.log(`  ${t.perSec}/s  ${t.src}`);if(process.env.DIAG_DETAIL&&t.samples)for(const x of t.samples)console.log('      el:',x.el,'\n      old:',x.old,'\n      now:',x.now);}
if(r.stacks){console.log('writers (per sec):');for(const s of r.stacks)console.log(`  ${s.perSec}/s  ${s.k}`);}
console.log('app errors:',errs.length,errs.slice(0,2).join(' | '));
const worst=r.top.length?r.top[0].perSec:0;
const ok=r.totalPerSec<30&&worst<10&&errs.length===0;
console.log(ok?'PANEL-CHURN OK':'PANEL-CHURN FAILED');
process.exit(ok?0:1);
