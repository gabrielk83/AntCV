/* DIAGNOSTIC — PREVIEW-PAGE2-JUMP-001 (owner 2026-12-24: "the preview has page 2 jumping").
 * Boots the editor on a two-page margin CV (13 stored roles, academy projection folds the
 * tail into Earlier career, sidebar rows on page 2) and samples the preview geometry every
 * 25 ms from document start: page-row tops/heights, which roles sit on page 2, the
 * autoPages maps. A "jump" is a change of the page-2 layout AFTER the first settled frame
 * (page 2 shows one layout, then another). Scenarios after boot: idle, a text edit, an
 * app-switch-style full sections replace.
 * Usage: node test/diag-page2-jump.mjs [fixture.json]   (default: built-in synthetic CV)
 *   P2KILL=1 sets antcv:disable-eq-sync=1 (negative control: the edit case must FAIL)
 *   P2DBG=1 adds row styles / column heights to each sample; P2MO=1 dumps the edit mutations
 * PASS when every scenario shows at most ONE page-2 layout change (the real reflow). */
import { chromium } from 'playwright';
import http from 'node:http';
import { readFile, stat } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import path from 'node:path';
const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const MIME={'.html':'text/html','.js':'text/javascript','.mjs':'text/javascript','.css':'text/css','.json':'application/json','.png':'image/png','.jpg':'image/jpeg','.svg':'image/svg+xml','.ico':'image/x-icon','.webmanifest':'application/manifest+json','.woff':'font/woff','.woff2':'font/woff2','.ttf':'font/ttf'};
const server=http.createServer(async(req,res)=>{try{let rel=decodeURIComponent((req.url||'/').split('?')[0]);if(rel==='/')rel='/index.html';const fp=path.join(ROOT,rel);if(!fp.startsWith(ROOT)){res.writeHead(403);res.end();return;}const s=await stat(fp).catch(()=>null);if(!s||!s.isFile()){res.writeHead(404);res.end('nf');return;}res.writeHead(200,{'content-type':MIME[path.extname(fp)]||'application/octet-stream'});res.end(await readFile(fp));}catch(e){res.writeHead(500);res.end(String(e&&e.message));}});
await new Promise(r=>server.listen(0,r));
const port=server.address().port;

function synthetic(){
  const B=(n)=>`Coordinated cross-functional workstream ${n} with suppliers, engineering and management; cut cycle time and documented each decision.`;
  const role=(i,t,c,y,nb)=>({id:'r'+i,title:t,company:c,years:y,on:true,bullets:Array.from({length:nb},(_,k)=>B(i*10+k))});
  const roles=[role(1,'Logistics Project Lead','Nordic Freight A/S','2024 - now',5),role(2,'Supply Planner','Harbour Systems ApS','2021 - 2024',7),
    role(3,'Operations Lead','Baltic Shipping','2018 - 2021',8),role(4,'Process Engineer','Coastline Industries','2015 - 2018',6),
    role(5,'Engineer','Delta Works','2012 - 2015',5),role(6,'Junior Engineer','Delta Works','2010 - 2012',4),
    role(7,'Research Assistant','DTU','2008 - 2010',4),role(8,'Teaching Assistant','DTU','2007 - 2008',2)];
  return {cv:[
    {id:'profile',title:'PROFILE',loc:'main',on:true,type:'rich_block',items:[{b:'',t:'Logistics engineer with 12 years in supply planning, operations and change projects. Builds shared plans across suppliers, engineering and management.',bullets:[]}]},
    {id:'core_comp',title:'CORE COMPETENCIES',loc:'main',on:true,type:'table',rows:[['The role needs','What I bring, with proof'],['Coordination','Change board with nine functions; cycle 250 to 10 days.'],['Partners','100 supplier offers across three countries.'],['Events','300-guest events organised for a sports club.'],['Funding','Research grant proposal written and won.'],['Education','M.Sc. Logistics; B.Sc. Industrial Engineering.'],['Languages','Danish and English used at work every day.']]},
    {id:'experience',title:'PROFESSIONAL EXPERIENCE',loc:'main',on:true,type:'experience',roles},
    {id:'tools',title:'TOOLS & METHODS',loc:'sidebar',on:true,type:'rich_block',items:[{b:'Software',t:'Power BI, Excel, Jira, Confluence, SAP',bullets:[]},{b:'Methods',t:'Stage gates, FMEA, Lean, Six Sigma',bullets:[]}]},
    {id:'education',title:'EDUCATION',loc:'sidebar',on:true,type:'education',items:[{deg:'M.Sc. Logistics',sch:'DTU, 2010'},{deg:'B.Sc. Industrial Engineering',sch:'DTU, 2008'}]},
    {id:'certs',title:'CERTIFICATES & COURSES',loc:'sidebar',on:true,type:'rich_block',items:[{b:'',t:'Six Sigma Green Belt',bullets:[]},{b:'',t:'Prince2 Foundation',bullets:[]},{b:'',t:'Power BI Analyst',bullets:[]}]},
    {id:'languages',title:'LANGUAGES',loc:'sidebar',on:true,type:'labeled_list',items:[{l:'Danish',v:'native'},{l:'English',v:'fluent'},{l:'German',v:'professional'}]},
  ],cl:[]};
}
const fxPath=process.argv[2];
const fx=fxPath?JSON.parse(await readFile(fxPath,'utf8')):synthetic();
const sections={cv:fx.cv,cl:fx.cl||[]};
const personalInfo={name:'Anita Myre-Kornfeldt',specialisation:'Logistics Project Lead',email:'anita@example.test',phone:'+45 00 00 00 00',location:'Copenhagen'};

const browser=await chromium.launch();
const page=await browser.newPage({viewport:{width:1600,height:1000}});
await page.addInitScript(([secs,pi,meta,env])=>{
  if(sessionStorage.getItem('__seeded'))return; sessionStorage.setItem('__seeded','1');
  localStorage.setItem('antcv:auth:token','diag');localStorage.setItem('antcv:auth:email','d@e.com');localStorage.setItem('antcv:auth:expires_at','4102444800');
  localStorage.setItem('session',JSON.stringify({email:'d@e.com',ts:1717000000000}));
  localStorage.setItem('step',JSON.stringify('editor'));localStorage.setItem('doc',JSON.stringify('cv'));
  localStorage.setItem('sections',JSON.stringify(secs));localStorage.setItem('personalInfo',JSON.stringify(pi));
  if(meta)localStorage.setItem('meta',JSON.stringify(meta));
  if(env.kill)localStorage.setItem('antcv:disable-eq-sync','1');
  if(env.dbg)localStorage.setItem('__p2dbg','1');
}, [sections,personalInfo,fx.meta||null,{kill:!!process.env.P2KILL,dbg:!!process.env.P2DBG}]);
await page.addInitScript(()=>{
  window.__P2DBG=localStorage.getItem("__p2dbg")==="1";const t0=performance.now();window.__jump={log:[],last:''};
  const snap=()=>{
    const paper=document.querySelector('[data-antcv-preview-paper]');if(!paper)return '';
    const pr=paper.getBoundingClientRect().top;
    const rows=[...document.querySelectorAll('.antcv-page-row')];
    if(rows.length<2)return 'pages:'+rows.length;
    const p2=rows[1];const b=p2.getBoundingClientRect();
    const roles=[...p2.querySelectorAll('[data-antcv-role-index]')].filter(e=>e.getBoundingClientRect().height>0).map(e=>e.getAttribute('data-antcv-role-index'));
    const sb=[...p2.querySelectorAll('[data-sid]')].filter(e=>e.getBoundingClientRect().height>0).map(e=>e.getAttribute('data-sid'));
    const p1=rows[0];const st=(e)=>(e.getAttribute('style')||'').replace(/\s+/g,'').slice(0,90)+(e.hasAttribute('data-antcv-page-fit-applied')?'+fit':'');const dbg=window.__P2DBG?(' P1h'+Math.round(p1.getBoundingClientRect().height)+'{'+st(p1)+'} P2{'+st(p2)+'} P1main'+Math.round((p1.querySelector('[data-antcv-document-main]')||p1).getBoundingClientRect().height)+' P1kids'+[...p1.children].map(c=>Math.round(c.getBoundingClientRect().height)+(c.getAttribute('data-antcv-document-main')!==null?'m':'')).join('/')+' P2kids'+[...p2.children].map(c=>Math.round(c.getBoundingClientRect().height)).join('/')+' P1par{'+((p1.parentElement.getAttribute('style')||'').slice(0,60))+'}'):'';return dbg+' p2@'+Math.round(b.top-pr)+' h'+Math.round(b.height)+' roles['+roles.join(',')+'] sids['+[...new Set(sb)].join(',')+']';
  };
  setInterval(()=>{const s=snap();if(s&&s!==window.__jump.last){window.__jump.log.push({t:Math.round(performance.now()-t0),s,ap:localStorage.getItem('antcv:autoPagesPreview')});window.__jump.last=s;}},25);
});
const errs=[];page.on('pageerror',e=>{const m=String(e&&e.message);if(!/Failed to fetch|NetworkError|CORS/i.test(m))errs.push('pageerror: '+m);});
await page.goto(`http://127.0.0.1:${port}/index.html`,{waitUntil:'domcontentloaded',timeout:60000});
await page.waitForTimeout(14000);
const take=async()=>page.evaluate(()=>{const l=window.__jump.log;window.__jump.log=[];return l;});
const boot=await take();
await page.waitForTimeout(5000);
const idle=await take();
if(process.env.P2MO)await page.evaluate(()=>{const t0=performance.now();window.__mo=[];const paper=document.querySelector('[data-antcv-preview-paper]');const d=(e)=>e.nodeType===1?(e.tagName+(e.className&&typeof e.className==='string'?'.'+e.className.split(' ')[0]:'')+'['+[...e.attributes].filter(a=>a.name.startsWith('data-')).map(a=>a.name).slice(0,3).join(',')+']'):'#text';new MutationObserver(rs=>{const t=Math.round(performance.now()-t0);for(const m of rs){if(window.__mo.length>400)return;if(m.type==='attributes'&&m.attributeName==='style'){window.__mo.push(t+' style '+d(m.target)+' '+String(m.oldValue||'').replace(/\s+/g,'').slice(0,70)+' => '+String(m.target.getAttribute('style')||'').replace(/\s+/g,'').slice(0,70));}else if(m.type==='childList'&&(m.addedNodes.length||m.removedNodes.length)){window.__mo.push(t+' child '+d(m.target)+' +'+[...m.addedNodes].map(d).join('|').slice(0,90)+' -'+m.removedNodes.length);}}}).observe(document.documentElement,{subtree:true,attributes:true,attributeOldValue:true,attributeFilter:['style','class'],childList:true,characterData:true});});
await page.evaluate(()=>{const s=JSON.parse(localStorage.getItem('sections'));const p=s.cv.find(x=>x.type==='rich_block'&&x.loc==='main')||s.cv[0];if(p.items&&p.items[0])p.items[0].t=(p.items[0].t||'')+' Extra words to grow the profile by one line or so for the edit case.';localStorage.setItem('sections',JSON.stringify(s));window.dispatchEvent(new CustomEvent('antcv:sections-updated'));});
await page.waitForTimeout(6000);
const edit=await take();
if(process.env.P2MO){const mo=await page.evaluate(()=>window.__mo);console.log('MO',mo.length);for(const l of mo.slice(0,400))console.log('  '+l);}
await page.evaluate(()=>{window.dispatchEvent(new Event('resize'));});
await page.waitForTimeout(4000);
const resize=await take();
await browser.close();await new Promise(r=>server.close(r));
const show=(name,l)=>{console.log(`\n[${name}] ${l.length} page-2 layout(s)`);for(const e of l.slice(0,30))console.log(`  ${e.t}ms ${e.s}  ap=${e.ap}`);};
show('boot',boot);show('idle',idle);show('edit',edit);show('resize',resize);
console.log('\napp errors:',errs.length,errs.slice(0,3).join(' | '));
// boot: the first frames build the page; count changes after page 2 first appears
const after=(l)=>{const i=l.findIndex(e=>e.s.startsWith('p2@'));return i<0?0:l.length-1-i;};
const bootJumps=after(boot);
let fail=0;const check=(c,m)=>{console.log((c?'PASS':'FAIL')+' - '+m);if(!c)fail++;};
check(bootJumps<=1,`boot: page 2 changes <= 1 time after it first appears (got ${bootJumps})`);
check(idle.length===0,`idle: page 2 holds still (got ${idle.length} changes)`);
check(edit.length<=1,`edit: page 2 reflows at most once (got ${edit.length})`);
check(resize.length===0,`resize with no size change: page 2 holds still (got ${resize.length})`);
check(errs.length===0,'no app errors');
console.log(fail?`PAGE2-JUMP FAILED (${fail})`:'PAGE2-JUMP OK');
process.exitCode=fail?1:0;
