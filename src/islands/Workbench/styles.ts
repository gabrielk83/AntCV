// WORKBENCH-001 styles. CSS lives in the Workbench's shadow root; PAGE_CSS in the document.
const AREA = 'position:fixed!important;left:var(--awb-l,0)!important;right:var(--awb-r,0)!important;top:var(--awb-t,120px)!important;bottom:var(--awb-b,140px)!important;width:auto!important;height:auto!important;max-height:none!important;max-width:none!important;margin:0!important;transform:none!important;z-index:2470!important;';
export const CSS = `
.awb{--navy:#14344a;--teal:#00746e;--aqua:#00b4b8;--mint:#dff3f1;--ink:#16252f;--mute:#566873;--line:#d5dfe2;--bg:#f3f6f5;--paper:#fff;--warnbg:#fde9e3;--warn:#8c2710;--okbg:#def3e6;--ok:#14623a;color:var(--ink);font:400 16px/1.45 Figtree,system-ui,-apple-system,"Segoe UI",Roboto,Arial,sans-serif;position:fixed;inset:0;z-index:2480;pointer-events:none;display:flex;flex-direction:column;letter-spacing:normal;text-align:left}
.awb-back{position:fixed;inset:0;z-index:2460;background:#f3f6f5}
.awb *{box-sizing:border-box;min-width:0}
.awb button,.awb input,.awb textarea,.awb select{font:inherit;color:inherit;letter-spacing:inherit;text-transform:none}
.awb button{cursor:pointer;border:0;background:none;padding:0;margin:0;text-align:left;box-shadow:none;min-width:0}
.awb button:disabled{opacity:.45;cursor:default}
.awb button:focus-visible,.awb input:focus-visible,.awb textarea:focus-visible{outline:3px solid var(--aqua);outline-offset:2px}
.awb svg.awb-i{width:22px;height:22px;stroke:currentColor;fill:none;stroke-width:2;stroke-linecap:round;stroke-linejoin:round;flex:none;display:block}
.awb h2,.awb h3,.awb p{margin:0;color:inherit;font-family:inherit}
.awb-hd,.awb-main,.awb-foot,.awb-rail,.awb-side,.awb-scrim,.awb-toast,.awb-bar{pointer-events:auto}
.awb-hd{background:var(--paper);padding:max(10px,env(safe-area-inset-top)) 12px 8px 16px;display:flex;align-items:center;gap:6px;border-bottom:1px solid var(--line);flex:none}
.awb-hd h2{font-size:19px;line-height:1.2;font-weight:700;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.awb-hd small{display:block;color:var(--mute);font-size:14px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.awb-grow{flex:1}
.awb .awb-ic{width:44px;height:44px;border-radius:14px;display:grid;place-items:center;color:var(--navy);flex:none}.awb .awb-ic:hover{background:var(--mint)}
.awb-bar{background:var(--bg);padding:8px 12px;flex:none;display:flex;flex-wrap:wrap;gap:8px}
.awb-seg{display:flex;background:#e1eaea;border-radius:14px;padding:3px;flex:1 1 auto}
.awb .awb-seg button{flex:1 1 auto;min-height:44px;padding:0 9px;border-radius:11px;text-align:center;font-weight:600;font-size:14.5px;color:var(--mute);white-space:nowrap}
.awb .awb-seg button.on{background:#fff;color:var(--ink);box-shadow:0 1px 3px #0002}
.awb-main{flex:1;overflow:auto;padding:14px 14px 20px;background:var(--bg);-webkit-overflow-scrolling:touch;overscroll-behavior:contain}
.awb-hole{flex:1}
.awb-foot{background:var(--bg);flex:none;padding-bottom:env(safe-area-inset-bottom)}
.awb-tabs{display:grid;grid-template-columns:repeat(4,1fr);background:var(--paper);border-top:1px solid var(--line);padding:4px 6px}
.awb .awb-tabs button,.awb .awb-rail button{min-height:54px;display:grid;place-items:center;align-content:center;gap:2px;font-size:13px;font-weight:600;color:var(--mute);border-radius:14px;position:relative}
.awb .awb-tabs button.on{color:var(--teal)}.awb button.on .awb-i{stroke-width:2.6}
.awb .awb-dot{position:absolute;top:5px;left:calc(50% + 9px);min-width:18px;height:18px;border-radius:9px;background:#b53a1e;color:#fff;font-size:12px;line-height:18px;text-align:center;padding:0 4px}
.awb-ask{margin:6px 12px 8px;display:flex;gap:8px;align-items:center;border-radius:26px;background:var(--paper);border:2px solid var(--teal);padding:3px 4px 3px 16px}
.awb-ask textarea{flex:1;border:0;outline:0;background:none;resize:none;padding:9px 0;height:42px;max-height:120px;font-size:16px;line-height:1.4}
.awb .awb-ask textarea:focus-visible,.awb .awb-in input:focus-visible{outline:none}.awb-ask:focus-within,.awb-in:focus-within{outline:3px solid var(--aqua);outline-offset:1px}
.awb .awb-send{width:44px;height:44px;border-radius:22px;background:var(--teal);color:#fff;display:grid;place-items:center;flex:none}
.awb-card{background:var(--paper);border:1px solid var(--line);border-radius:18px;padding:14px 16px;margin-bottom:10px;width:100%;display:block}
.awb button.awb-card{background:var(--paper);border:1px solid var(--line);padding:14px 16px;margin-bottom:10px}
.awb-row{display:flex;align-items:center;gap:12px}
.awb h3{font-size:16.5px;line-height:1.3;font-weight:700}
.awb-h{font-size:14px;font-weight:700;color:var(--mute);margin:18px 4px 8px}.awb-h:first-child{margin-top:0}
.awb-sub{color:var(--mute);font-size:14.5px}
.awb-chips{display:flex;gap:6px;flex-wrap:wrap;margin-bottom:12px}
.awb .awb-chip{min-height:44px;padding:0 14px;border-radius:22px;border:1px solid var(--line);background:var(--paper);font-size:14.5px;font-weight:600;color:var(--mute);display:inline-flex;align-items:center;gap:6px}
.awb .awb-chip.on{background:var(--mint);border-color:var(--teal);color:#03544f}
.awb .awb-btn{min-height:48px;border-radius:24px;padding:0 20px;font-weight:700;background:var(--teal);color:#fff;text-align:center;display:inline-flex;align-items:center;justify-content:center;gap:8px}
.awb .awb-btn.w{width:100%}.awb .awb-btn.g{background:none;color:var(--teal);border:1.5px solid var(--teal)}.awb .awb-btn.n{background:none;color:var(--mute);padding:0 14px}
.awb .awb-btn.aq{background:var(--aqua);color:#07282b}
.awb-tier{width:42px;height:42px;border-radius:13px;display:grid;place-items:center;font-weight:800;font-size:14px;background:#cfe0f7;color:#1f4580;flex:none}
.awb-tier.T2{background:#d2ecc5;color:#28652a}.awb-tier.T3{background:#fbdcc9;color:#7c3a12}.awb-tier.P{background:#ffe7a0;color:#6b5000}.awb-tier.X{background:#dcdfe1;color:#4a5358}
.awb .awb-sec{background:var(--paper);border:1px solid var(--line);border-radius:18px;padding:12px 16px 14px;margin-bottom:10px;width:100%;display:block}
.awb .awb-sec.sel{border:2px solid var(--aqua);padding:11px 15px 13px}
.awb .awb-sec.off{opacity:.62}
.awb-sec h3{color:var(--teal);margin-bottom:4px;display:flex;justify-content:space-between;align-items:center;gap:8px}
.awb-l{display:block;font-size:15.5px;margin:0 0 5px}.awb-l.li{padding-left:16px;position:relative}.awb-l.li:before{content:"";position:absolute;left:2px;top:.55em;width:6px;height:6px;border-radius:1px;background:var(--aqua)}
.awb-l.h{font-weight:700;margin-top:10px}.awb-l.sub{color:var(--mute);font-size:14px}
.awb-badge{font-size:13px;font-weight:700;padding:3px 9px;border-radius:10px;background:var(--mint);color:#03544f;white-space:nowrap}.awb-badge.w{background:var(--warnbg);color:var(--warn)}.awb-badge.o{background:var(--okbg);color:var(--ok)}
.awb-scrim{position:fixed;inset:0;background:#0a1d2a80;display:flex;align-items:flex-end;justify-content:center}
.awb-sheet{background:var(--paper);border-radius:26px 26px 0 0;padding:14px 16px calc(18px + env(safe-area-inset-bottom));width:100%;max-width:560px;max-height:88dvh;overflow:auto;overscroll-behavior:contain}
.awb-sheet h2{font-size:20px;font-weight:700;line-height:1.25}
.awb-grid{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin:12px 0}
.awb .awb-act{min-height:58px;border:1px solid var(--line);border-radius:16px;padding:8px 12px;font-weight:600;font-size:15px;display:flex;gap:10px;align-items:center}.awb-act svg{color:var(--teal)}
.awb-bub{max-width:90%;padding:11px 15px;border-radius:20px;margin:0 0 10px;font-size:15.5px;white-space:pre-wrap;overflow-wrap:anywhere;width:fit-content}
.awb-bub.me{background:var(--teal);color:#fff;margin-left:auto;border-bottom-right-radius:6px}.awb-bub.ai{background:var(--paper);border:1px solid var(--line);border-bottom-left-radius:6px}.awb-bub.er{background:var(--warnbg);color:var(--warn)}
.awb-diff{background:var(--paper);border:1px solid var(--line);border-radius:18px;padding:14px;margin-bottom:10px}
.awb-old,.awb-new{border-radius:10px;padding:9px 11px;font-size:14.5px;margin:8px 0 0;overflow-wrap:anywhere}.awb-old{background:var(--warnbg);color:#6f2a19}.awb-new{background:var(--okbg);color:#123f27}.awb-old b,.awb-new b{display:block;font-size:13px}
.awb .awb-why{font-size:14px;color:var(--mute);margin:10px 0}
.awb-in{display:flex;align-items:center;gap:8px;background:#fff;border:1.5px solid #8ba0aa;border-radius:16px;min-height:50px;padding:0 14px;margin-bottom:12px}
.awb-in input{border:0;outline:0;flex:1;background:none;font-size:16px;min-height:46px;padding:0}
.awb textarea.awb-t,.awb input.awb-t{width:100%;border:1.5px solid #8ba0aa;border-radius:14px;padding:11px 13px;font-size:16px;line-height:1.45;background:#fff;margin:0 0 8px;display:block;resize:vertical}
.awb-list{background:var(--paper);border:1px solid var(--line);border-radius:18px;overflow:hidden;margin-bottom:10px}
.awb .awb-item{width:100%;min-height:58px;padding:7px 14px;display:flex;align-items:center;gap:12px;border-top:1px solid var(--line)}.awb .awb-item:first-child{border-top:0}
.awb-item>svg:first-child{color:var(--teal)}.awb-item b{display:block;font-size:15.5px;font-weight:600}.awb-item small{color:var(--mute);font-size:14px;display:block}
.awb .awb-sw{width:52px;height:44px;flex:none;display:grid;place-items:center}.awb-sw i{width:46px;height:28px;border-radius:14px;background:#8b9aa1;position:relative;display:block}.awb-sw i:after{content:"";position:absolute;width:22px;height:22px;border-radius:11px;background:#fff;left:3px;top:3px}.awb-sw.on i{background:var(--teal)}.awb-sw.on i:after{left:21px}
.awb-ring{width:74px;height:74px;flex:none}
.awb-toast{position:fixed;left:12px;right:12px;bottom:calc(140px + env(safe-area-inset-bottom));background:var(--navy);color:#fff;border-radius:16px;padding:4px 6px 4px 16px;display:flex;align-items:center;font-weight:600;font-size:15px;max-width:440px;margin:0 auto;min-height:52px}
.awb .awb-toast button{margin-left:auto;color:#8fe6e6;min-height:44px;padding:0 14px;font-weight:700}
.awb-rail{background:var(--navy);padding:14px 8px;display:flex;flex-direction:column;gap:6px;width:92px;position:fixed;left:0;top:0;bottom:0}
.awb .awb-rail button{min-height:64px;color:#bcd3dc}.awb .awb-rail button.on{background:#25506a;color:#fff}
.awb-wide{padding-left:92px}
.awb-wide .awb-main>*{max-width:760px;margin-left:auto;margin-right:auto}
.awb-wide .awb-scrim{align-items:center}.awb-wide .awb-sheet{border-radius:26px;padding-bottom:18px}
.awb-wide .awb-toast{bottom:96px}
.awb-side{position:fixed;right:0;top:0;bottom:0;width:392px;background:var(--bg);border-left:1px solid var(--line);display:flex;flex-direction:column}
.awb-wide.has-side{padding-right:392px}
.awb-wide .awb-side .awb-main{padding:12px 14px}
.awb-wide .awb-foot .awb-askline{max-width:760px;margin:8px auto 14px}.awb-wide .awb-side .awb-askline{margin-bottom:14px}
.awb-wide>.awb-bar .awb-seg{flex:0 1 260px}
.awb-hole.split{flex:0 0 30%;border-bottom:1px solid var(--line)}
.awb-intro{background:var(--navy);color:#fff;padding:8px 8px 8px 16px;display:flex;flex-wrap:wrap;align-items:center;gap:2px 8px;font-size:15px;pointer-events:auto;flex:none}.awb .awb-intro button{min-height:44px;padding:0 12px;font-weight:700;color:#8fe6e6}
.awb-zoom{position:fixed;display:flex;background:#fff;border:1px solid var(--line);border-radius:22px;align-items:center;pointer-events:auto;right:calc(var(--awb-r,0px) + 10px);bottom:calc(var(--awb-b,140px) + 10px);box-shadow:0 2px 10px #0002;font-size:14px;font-weight:600}
@media(prefers-reduced-motion:no-preference){.awb-sheet{animation:awb-up .18s ease-out}@keyframes awb-up{from{transform:translateY(24px);opacity:.4}}}
@media(max-width:359px){.awb .awb-seg button{padding:0 5px;font-size:13.5px}}
`;

// Rules for the page around the Workbench (the classic app and the entry buttons). Screen only:
// the browser-print export must see the classic layout. #awb-n matches nothing; it lifts
// specificity over antcv-mobile-controls.css.
export const PAGE_CSS = `
@media screen{
body.awb-on .antcv-topbar,body.awb-on .antcv-react-bottom-nav,body.awb-on .antcv-preview-h-slider,body.awb-on .antcv-preview-v-slider,body.awb-on .antcv-panel-grab-zone{visibility:hidden!important;pointer-events:none!important}
body.awb-on:not(.awb-page) :is([data-antcv-letter-diagram="btn"],#awb-n),body.awb-on #antcv-doc-chatbot-launch,body.awb-on #antcv-pdf-preview-fab,body.awb-on button[data-antcv-privacy-led-fab],body.awb-on .antcv-panel-escape-btn{display:none!important}
body.awb-on:not(.awb-page) .antcv-proc-badges,body.awb-on:not(.awb-page) .antcv-preview-spell-overlay,body.awb-on:not(.awb-page) #antcv-proc-badges,body.awb-on:not(.awb-page) #antcv-preview-spell-overlay{display:none!important}
/* Below 2500 on purpose: every classic dialog, notice and export gate must open above the Workbench. */
body.awb-page :is(.antcv-proc-badges,.antcv-preview-spell-overlay,#antcv-proc-badges,#antcv-preview-spell-overlay){z-index:2475!important}
body.awb-page :is(.antcv-preview-scroll,#awb-n){${AREA}padding:8px!important}
body.awb-classic .antcv-panel-grab-zone{display:none!important}
body.awb-classic :is(.antcv-mobile-bottom-panel,.antcv-editor-side-panel,#awb-n){${AREA}border-radius:0!important;box-shadow:none!important;background:#fff!important}
body.awb-intake #root{position:fixed;left:0;right:0;top:0;bottom:64px;overflow:auto}
.awb-entry{display:block;width:100%;min-height:48px;margin:12px 0 4px;border-radius:14px;border:1px solid #01b7bb;background:#0b5f66;color:#fff;font:700 15px/1.3 system-ui,-apple-system,"Segoe UI",Roboto,Arial,sans-serif;cursor:pointer;padding:10px 14px;text-align:center}
}
@media print{#antcv-workbench{display:none!important}}
`;
