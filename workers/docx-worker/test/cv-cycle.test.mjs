// CV-CYCLE-001 (DIAGRAMS-DEFAULT-001, 1.14.180): the margin CV's cycle diagram row
// ({b: "Cycle: <hub>", dg: "cycle", png}) prints as a centred picture; with no PNG it
// falls back to the loop table. The picture must NOT get the photo mask
// (makePhotosCircular rewrote every pic:spPr to an ellipse and cut its corners off).
import test from 'node:test';
import assert from 'node:assert/strict';
import { inflateRawSync, deflateSync } from 'node:zlib';

function unzipEntry(buf, name) {
  let i = buf.length - 22;
  for (; i >= 0; i--) if (buf.readUInt32LE(i) === 0x06054b50) break;
  const cd = buf.readUInt32LE(i + 16), n = buf.readUInt16LE(i + 10);
  let p = cd;
  for (let e = 0; e < n; e++) {
    const cs = buf.readUInt32LE(p + 20), nl = buf.readUInt16LE(p + 28), xl = buf.readUInt16LE(p + 30), cl = buf.readUInt16LE(p + 32), lho = buf.readUInt32LE(p + 42);
    const nm = buf.slice(p + 46, p + 46 + nl).toString();
    if (nm === name) {
      const ln = buf.readUInt16LE(lho + 26), lx = buf.readUInt16LE(lho + 28);
      const d = buf.slice(lho + 30 + ln + lx, lho + 30 + ln + lx + cs);
      return buf.readUInt16LE(p + 10) === 0 ? d : inflateRawSync(d);
    }
    p += 46 + nl + xl + cl;
  }
  return null;
}
// A real RGB PNG (W x H, flat teal) so the base64 passes the length gate.
function crc32(b) { let c, t = []; for (let n = 0; n < 256; n++) { c = n; for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1; t[n] = c >>> 0; } let r = 0xffffffff; for (const x of b) r = t[(r ^ x) & 0xff] ^ (r >>> 8); return (r ^ 0xffffffff) >>> 0; }
function chunk(type, data) { const l = Buffer.alloc(4); l.writeUInt32BE(data.length); const td = Buffer.concat([Buffer.from(type), data]); const c = Buffer.alloc(4); c.writeUInt32BE(crc32(td)); return Buffer.concat([l, td, c]); }
function png(W, H) {
  const ihdr = Buffer.alloc(13); ihdr.writeUInt32BE(W, 0); ihdr.writeUInt32BE(H, 4); ihdr[8] = 8; ihdr[9] = 2;
  const raw = Buffer.alloc((W * 3 + 1) * H);
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) { const o = y * (W * 3 + 1) + 1 + x * 3; raw[o] = (x * 7 + y) & 255; raw[o + 1] = 116; raw[o + 2] = 110; }
  return Buffer.concat([Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]), chunk('IHDR', ihdr), chunk('IDAT', deflateSync(raw)), chunk('IEND', Buffer.alloc(0))]).toString('base64');
}
const PHOTO = 'iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNk+M9QDwADhgGAWjR9awAAAABJRU5ErkJggg==';
const CYCLE_PNG = png(143, 100);
const mod = await import('../src/index.js');

const cycleRow = (extra = {}) => ({ b: 'Cycle: Reserves', t: 'Track (stock in every store) → Prepare (plans before each peak) → Route (weather plans) → Review (weekly reports) | that last the winter', dg: 'cycle', ...extra });
function sections(row, secExtra = {}) {
  return [
    { id: 'profile', title: 'PROFILE', type: 'text', loc: 'main', content: 'Operations planner who keeps stores supplied through seasonal peaks.' },
    { id: 'experience', title: 'PROFESSIONAL EXPERIENCE', type: 'experience', loc: 'main', roles: [
      { title: 'Senior Grain Storage Coordinator', company: 'Northfield Cooperative', years: '2026 -', bullets: ['Manage seasonal storage planning.'] }] },
    { id: 'languages', title: 'LANGUAGES', type: 'labeled_list', loc: 'sidebar', items: [{ l: 'Danish', v: 'native' }] },
    { id: 'cv_cycle', title: 'HOW I WORK: THE DELIVERY CYCLE', type: 'rich_block', loc: 'main', on: true, leadColon: false, items: [row], ...secExtra },
  ];
}
async function gen(secs) {
  const payload = {
    schema_version: '1.0', doc: 'cv', language: 'en', layout: 'margin', filename: 'cycle', package: 'copenhagen-modern',
    personal_info: { name: 'Anita Myre-Kornfeldt', email: 'a@example.com', location: 'Copenhagen, Denmark', photo_b64: PHOTO, photoPosition: 'header-left' },
    meta: { role: 'Winter Logistics Coordinator' }, style: {}, font_sizes: {}, sections: secs,
  };
  const res = await mod.default.fetch(new Request('https://x/generate', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(payload) }), {}, { waitUntil() {}, passThroughOnException() {} });
  const buf = Buffer.from(await res.arrayBuffer());
  assert.equal(res.status, 200, buf.toString().slice(0, 300));
  return unzipEntry(buf, 'word/document.xml').toString('utf8');
}
const texts = (xml) => [...xml.matchAll(/<w:t[^>]*>([^<]*)<\/w:t>/g)].map((m) => m[1]).join(' ');
function drawingOf(xml, name) {
  const i = xml.indexOf('name="' + name + '"');
  if (i < 0) return null;
  return xml.slice(xml.lastIndexOf('<w:drawing>', i), xml.indexOf('</w:drawing>', i));
}

test('cycle row with a PNG prints one centred picture and keeps its rect geometry', async () => {
  const xml = await gen(sections(cycleRow({ png: CYCLE_PNG, pngW: 572, pngH: 400 })));
  const d = drawingOf(xml, 'cv-cycle');
  assert.ok(d, 'cv-cycle drawing present');
  assert.match(d, /<a:prstGeom prst="rect">/, 'the cycle picture is not masked');
  assert.doesNotMatch(d, /prst="ellipse"/);
  const ext = d.match(/<wp:extent cx="(\d+)" cy="(\d+)"/);
  assert.ok(ext && Number(ext[1]) <= 460 * 9525 && Number(ext[1]) >= 240 * 9525, 'width 240..460 px');
  assert.ok(Math.abs(Number(ext[2]) / Number(ext[1]) - 400 / 572) < 0.01, 'aspect from pngW/pngH');
  assert.doesNotMatch(texts(xml), /Cycle: Reserves/, 'the row is not printed as text');
});

test('the photo keeps its round mask next to the cycle picture', async () => {
  const xml = await gen(sections(cycleRow({ png: CYCLE_PNG })));
  const geoms = [...xml.matchAll(/<a:prstGeom prst="(\w+)">/g)].map((m) => m[1]);
  assert.ok(geoms.includes('ellipse'), 'photo still circular: ' + geoms.join(','));
  assert.ok(geoms.includes('rect'), 'cycle still rect: ' + geoms.join(','));
});

test('cycle row without a PNG falls back to the loop table', async () => {
  const xml = await gen(sections(cycleRow()));
  assert.equal(drawingOf(xml, 'cv-cycle'), null, 'no picture without png');
  const t = texts(xml);
  for (const w of ['Track', 'Prepare', 'Route', 'Review']) assert.ok(t.includes(w), w + ' in the table');
  assert.doesNotMatch(t, /Cycle: Reserves/);
});

test('noCycle on the section drops the row', async () => {
  const xml = await gen(sections(cycleRow({ png: CYCLE_PNG }), { noCycle: true }));
  assert.equal(drawingOf(xml, 'cv-cycle'), null);
  assert.ok(!texts(xml).includes('Track'), 'no fallback either');
});
