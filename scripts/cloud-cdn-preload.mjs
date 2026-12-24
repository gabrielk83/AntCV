// cloud-cdn-preload.mjs — CLOUD-DIAG-CDN-001
// Run the headless diags (pwa/test/boot-smoke.mjs, pwa/test/diag-*.mjs) where unpkg.com is
// blocked but the npm registry is open (the claude.ai cloud routine). index.html loads
// React from unpkg; this preload answers those requests from npm-installed copies of the
// same packages. Test tooling only, never loaded by the app.
//
//   mkdir -p /tmp/antcv-cdn && npm i --prefix /tmp/antcv-cdn --ignore-scripts \
//     react@18 react-dom@18 jszip@3.10.1 mammoth
//   # playwright must resolve from the repo; with a global install, link it one level up:
//   mkdir -p ../node_modules && ln -s "$(dirname "$(node -p "require.resolve('playwright')")")" ../node_modules/playwright
//   ANTCV_CDN_DIR=/tmp/antcv-cdn NODE_OPTIONS="--import $PWD/scripts/cloud-cdn-preload.mjs" \
//     node pwa/test/boot-smoke.mjs
import { createRequire } from 'node:module';
import { existsSync } from 'node:fs';
import path from 'node:path';

const DIR = process.env.ANTCV_CDN_DIR;
if (!DIR) throw new Error('cloud-cdn-preload: set ANTCV_CDN_DIR to the npm prefix that holds react, react-dom');
const { chromium } = createRequire(import.meta.url)('playwright');

function localFile(url) {
  const m = new URL(url).pathname.match(/^\/(react|react-dom|jszip|mammoth)(?:@[^/]+)?\/([\w./-]+)$/);
  const f = m && path.join(DIR, 'node_modules', m[1], m[2]);
  return f && existsSync(f) ? f : null;
}
const serve = (ctx) => ctx.route(/^https:\/\/unpkg\.com\//, (r) => {
  const f = localFile(r.request().url());
  return f ? r.fulfill({ path: f, contentType: 'text/javascript', headers: { 'access-control-allow-origin': '*' } }) : r.abort();
});

const launch = chromium.launch.bind(chromium);
chromium.launch = async (opts) => {
  const browser = await launch(opts);
  const newContext = browser.newContext.bind(browser);
  const newPage = browser.newPage.bind(browser);
  browser.newContext = async (o) => { const c = await newContext(o); await serve(c); return c; };
  browser.newPage = async (o) => { const p = await newPage(o); await serve(p.context()); return p; };
  return browser;
};
