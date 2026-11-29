/* DIAGNOSTIC — PHOTO-POSITIONS-NATIVE-001. Boots the CV preview once and
 * live-switches through EVERY photo position via _antcvSetPhotoPosition,
 * asserting each renders natively:
 *   hidden        → no photo in the paper
 *   sidebar-top   → img in the sidebar, at/below the seam
 *   sidebar-bottom→ img in the sidebar, below the last sidebar section
 *   header-left/right → img inside the candidate band, on that side
 *   main-left/right   → img inside the main column, on that side
 *   band-overlap  → midline on the seam (the bridge)
 *
 * 2026-11-29 (DIAG-FLEET-ROT-001 / CPH-BRIDGE-LIVE-001): the default CV layout is
 * MARGIN (MARGIN-LAYOUT-001): there is no candidate band, and header-left,
 * header-right and band-overlap put the photo in the page-1 sidebar CARD
 * ([data-antcv-card-photo] inside [data-antcv-sidebar-card]). Positions are switched
 * the way the photo panel does it: the live setter + a synthetic 'storage' event
 * keyed 'photoPosition' (antcv-photo-ui-427.js writePosition), so the Copenhagen v2
 * sidebar inset re-derives (3.2px in bridge mode, 7.4px otherwise).
 */
import { chromium } from 'playwright';
import http from 'node:http';
import { readFile, stat } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import path from 'node:path';
const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const MIME={'.html':'text/html','.js':'text/javascript','.css':'text/css','.json':'application/json','.png':'image/png','.jpg':'image/jpeg','.svg':'image/svg+xml','.ico':'image/x-icon','.webmanifest':'application/manifest+json','.woff':'font/woff','.woff2':'font/woff2','.ttf':'font/ttf'};
const server=http.createServer(async(req,res)=>{try{let rel=decodeURIComponent((req.url||'/').split('?')[0]);if(rel==='/')rel='/index.html';const fp=path.join(ROOT,rel);const s=await stat(fp).catch(()=>null);if(!s||!s.isFile()){res.writeHead(404);res.end('nf');return;}res.writeHead(200,{'content-type':MIME[path.extname(fp)]||'application/octet-stream'});res.end(await readFile(fp));}catch(e){res.writeHead(500);res.end(String(e));}});
await new Promise(r=>server.listen(0,r));
const port=server.address().port;
const PHOTO='data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mP8z8BQDwAEhQGAhKmMIQAAAABJRU5ErkJggg==';
const sections={cv:[
  {id:'profile',title:'PROFILE',loc:'main',on:true,type:'text',content:'Profile text. '.repeat(12)},
  {id:'tools',title:'TOOLS & METHODS',loc:'sidebar',on:true,type:'labeled_list',items:[{l:'Engineering',v:'Python, MATLAB'}]},
],cl:[]};
const browser=await chromium.launch();
const page=await browser.newPage({viewport:{width:1600,height:1100}});
await page.addInitScript(({secs,photo})=>{
  localStorage.setItem('antcv:auth:token','t');localStorage.setItem('antcv:auth:email','d@e.com');localStorage.setItem('antcv:auth:expires_at','4102444800');
  localStorage.setItem('session',JSON.stringify({email:'d@e.com',ts:1717000000000}));
  localStorage.setItem('step',JSON.stringify('editor'));localStorage.setItem('doc',JSON.stringify('cv'));
  localStorage.setItem('sections',JSON.stringify(secs));
  localStorage.setItem('personalInfo',JSON.stringify({name:'Anita Tester'}));
  localStorage.setItem('photo',JSON.stringify(photo));
  localStorage.setItem('photoPosition',JSON.stringify('sidebar-top'));
},{secs:sections,photo:PHOTO});
const errs=[];
page.on('pageerror',e=>errs.push('pageerror: '+(e&&e.message)));
await page.goto(`http://127.0.0.1:${port}/index.html`,{waitUntil:'load',timeout:30000});
await page.waitForTimeout(6000);

async function probe(pos){
  return await page.evaluate(async(pos)=>{
    window._antcvSetPhotoPosition(pos);
    window.dispatchEvent(new StorageEvent('storage',{key:'photoPosition',newValue:JSON.stringify(pos),storageArea:localStorage}));
    await new Promise(r=>setTimeout(r,1500));
    const paper=document.querySelector('.antcv-preview-paper');
    const sb=paper.querySelector('.antcv-document-sidebar');
    const main=paper.querySelector('.antcv-document-main');
    const band=paper.querySelector('[data-antcv-candidate-band="1"]');
    const imgs=Array.from(paper.querySelectorAll('img'));
    if(pos==='hidden')return{pos,ok:imgs.length===0,n:imgs.length};
    if(imgs.length!==1)return{pos,ok:false,n:imgs.length};
    const img=imgs[0];const r=img.getBoundingClientRect();
    const inSb=sb&&sb.contains(img),inMain=main&&main.contains(img),inBand=band&&band.contains(img);
    const seam=sb?sb.getBoundingClientRect().top:0;
    const paperMidX=paper.getBoundingClientRect().left+paper.getBoundingClientRect().width/2;
    const leftHalf=(r.left+r.width/2)<paperMidX;
    switch(pos){
      case 'sidebar-top':return{pos,ok:inSb&&r.top>=seam-1&&r.top<seam+120};
      case 'sidebar-bottom':{
        // below the last sidebar section block
        const blocks=Array.from(sb.children).filter(c=>!c.contains(img)&&(c.textContent||'').trim());
        const lastBottom=blocks.length?Math.max(...blocks.map(b=>b.getBoundingClientRect().bottom)):seam;
        return{pos,ok:inSb&&r.top>=lastBottom-2};
      }
      // MARGIN-LAYOUT-001: no band; these three sit in the sidebar header card.
      case 'band-overlap':case 'header-left':case 'header-right':{
        const card=sb&&sb.querySelector('[data-antcv-sidebar-card="1"]');
        const inCard=!!(card&&card.contains(img)&&img.getAttribute('data-antcv-card-photo')==='1');
        return{pos,ok:!band&&inSb&&inCard,band:!!band,inCard};
      }
      case 'main-left':case 'main-right':{
        const mr=main.getBoundingClientRect();
        const sideOk='main-left'===pos
          ?(r.left+r.width/2)<(mr.left+mr.width/2)
          :(r.left+r.width/2)>=(mr.left+mr.width/2);
        // round 3: the text hugs the CIRCLE (shape-outside on the float),
        // while the section HEADING (first child) is a flow-root so its
        // underline rule still stops before the figure.
        const cs=getComputedStyle(img);
        const shapeOk=/circle/.test(cs.shapeOutside||'');
        const firstSec=main.querySelector('[data-sid]');
        const heading=firstSec?firstSec.firstElementChild:null;
        let headOk=false;
        if(heading){
          const hr=heading.getBoundingClientRect();
          headOk='main-left'===pos?hr.left>=r.right-12:hr.right<=r.left+12;
        }
        return{pos,ok:inMain&&sideOk&&shapeOk&&headOk,shapeOk,headOk};
      }
      case 'main-left-bottom':case 'main-right-bottom':{
        const mr=main.getBoundingClientRect();
        const sideOk='main-left-bottom'===pos
          ?(r.left+r.width/2)<(mr.left+mr.width/2)
          :(r.left+r.width/2)>=(mr.left+mr.width/2);
        // below the last section block
        const secs=Array.from(main.querySelectorAll('[data-sid]'));
        const lastBottom=secs.length?Math.max(...secs.map(s=>s.getBoundingClientRect().bottom)):0;
        return{pos,ok:inMain&&sideOk&&r.top>=lastBottom-2};
      }
      case 'bridge-middle':case 'bridge-bottom':{
        // straddles the VERTICAL sidebar/main seam: photo centre ≈ seam x
        const sr=sb.getBoundingClientRect();
        const seamX=sr.right;
        const centred=Math.abs((r.left+r.width/2)-seamX)<=4;
        const row=sb.parentElement.getBoundingClientRect();
        const vOk='bridge-middle'===pos
          ?Math.abs((r.top+r.height/2)-(row.top+row.height/2))<=6
          :(r.bottom<=row.bottom-4&&r.bottom>=row.bottom-60);
        // round 3: dual-crescent spacers exist in BOTH columns and sit on
        // the medallion's vertical band (text wraps them via shape-outside).
        const sps=Array.from(sb.parentElement.querySelectorAll('[data-antcv-bridge-spacer]'));
        const both=sps.length===2;
        // each spacer's shape-outside CIRCLE must be centred on the
        // medallion's midline (circle y is relative to the spacer box top)
        const imgMid=r.top+r.height/2;
        const centers=sps.map(sp=>{
          const so=getComputedStyle(sp).shapeOutside||'';
          const m=so.match(/circle\([\d.]+px at [\d.]+% ([\d.]+)px\)/);
          if(!m)return 9999;
          return Math.round(sp.getBoundingClientRect().top+parseFloat(m[1])-imgMid);
        });
        const aligned=both&&centers.every(c=>Math.abs(c)<=12);
        const inset=getComputedStyle(sb).marginLeft;
        const insetOk=!document.getElementById('antcv-copenhagen-v2-style')||inset==='3.2px';
        return{pos,ok:centred&&vOk&&both&&aligned&&insetOk,spacers:sps.length,centers,centred,vOk,inset,imgMid:Math.round(imgMid)};
      }
    }
    return{pos,ok:false};
  },pos);
}

const order=['hidden','header-left','header-right','main-left','main-right','main-left-bottom','main-right-bottom','bridge-middle','bridge-bottom','sidebar-bottom','band-overlap','sidebar-top'];
const results=[];
for(const p of order)results.push(await probe(p));
await browser.close();await new Promise(r2=>server.close(r2));
for(const r of results)console.log(`${r.pos}: ${r.ok?'OK':'FAIL'}${r.ok?'':' '+JSON.stringify(r)}`);
console.log('app errors:',errs.length,errs.slice(0,2).join(' | '));
const ok=results.every(r=>r.ok)&&errs.length===0;
console.log(ok?'PHOTO-POSITIONS OK':'PHOTO-POSITIONS FAILED');
process.exit(ok?0:1);
