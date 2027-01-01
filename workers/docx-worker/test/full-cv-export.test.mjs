// EXPORT-FULL-CV-001 (Gabriel 2027-01-01): what a full margin CV lost or changed on the way to the document.
import test from 'node:test';
import assert from 'node:assert/strict';
import { inflateRawSync } from 'node:zlib';
const mod = await import('../src/index.js');

function entry(buf, name) {
  let i = buf.length - 22; while (buf.readUInt32LE(i) !== 0x06054b50) i--;
  let p = buf.readUInt32LE(i + 16);
  for (let e = buf.readUInt16LE(i + 10); e > 0; e--) {
    const cs = buf.readUInt32LE(p + 20), nl = buf.readUInt16LE(p + 28), xl = buf.readUInt16LE(p + 30), cl = buf.readUInt16LE(p + 32), o = buf.readUInt32LE(p + 42);
    if (buf.slice(p + 46, p + 46 + nl).toString() === name) {
      const s = o + 30 + buf.readUInt16LE(o + 26) + buf.readUInt16LE(o + 28), d = buf.slice(s, s + cs);
      return (buf.readUInt16LE(p + 10) ? inflateRawSync(d) : d).toString('utf8');
    }
    p += 46 + nl + xl + cl;
  }
}
async function gen(sections, style = {}, language = 'en') {
  const payload = { schema_version: '1.0', doc: 'cv', language, layout: 'margin', filename: 'full', package: 'copenhagen-modern', personal_info: { name: 'Anita Myre-Kornfeldt' }, meta: { role: 'Product Manager' }, style, font_sizes: {}, sections };
  const res = await mod.default.fetch(new Request('https://x/generate', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(payload) }), {}, { waitUntil() {}, passThroughOnException() {} });
  const buf = Buffer.from(await res.arrayBuffer());
  assert.equal(res.status, 200, buf.toString().slice(0, 300));
  return entry(buf, 'word/document.xml');
}
const paras = (xml) => (xml.match(/<w:p[ >].*?<\/w:p>/gs) || []).map((p) => ({ p, t: [...p.matchAll(/<w:t[^>]*>([^<]*)/g)].map((m) => m[1]).join('') }));
const exp = (roles) => ({ id: 'experience', title: 'EXPERIENCE', type: 'experience', loc: 'main', roles });
const table = { id: 'core_comp', title: 'CORE', type: 'table', loc: 'main', rows: [['Needs', 'Proof'], ['Price', 'Basis for 5 clients']] };

test('ROLE-INTRO-001: one bold line between the role line and its bullets', async () => {
  const ps = paras(await gen([exp([{ title: 'Lead', company: 'Hill', years: '2020 - 2025', intro: 'Decided which changes went in.', bullets: ['Chaired the board.'] }, { title: 'Clerk', company: 'Dale', years: '2018 - 2020', bullets: ['Kept the books.'] }])]));
  const i = ps.findIndex((x) => x.t === 'Decided which changes went in.');
  assert.ok(i > 0);
  assert.match(ps[i].p, /<w:b\/>/);
  assert.match(ps[i - 1].t, /^Lead/); assert.match(ps[i + 1].t, /Chaired the board/);
});

test('DATE-PRESENT-LAST-YEAR-001: a role started this or last year keeps its open end, an older one ends on the year', async () => {
  const Y = new Date().getFullYear();
  const xml = await gen([exp([{ title: 'A', company: 'B', years: `Nov ${Y - 1} - present`, bullets: ['x'] }, { title: 'C', company: 'D', years: `Jan ${Y} - present`, bullets: ['x'] }, { title: 'E', company: 'F', years: `${Y - 4} - present`, bullets: ['x'] }])]);
  const t = paras(xml).map((x) => x.t).join('\n');
  assert.ok(t.includes(`Nov ${Y - 1} - present`)); assert.ok(t.includes(`Jan ${Y} - present`)); assert.ok(t.includes(`${Y - 4} - ${Y}`));
});

test('EDU-SECOND-DEGREE-001: two Danish BSc lines from one school both print, an exact repeat prints once', async () => {
  const xml = await gen([{ id: 'education', title: 'UDDANNELSE', type: 'education', loc: 'sidebar', items: [{ deg: 'B.Sc. i fysik', sch: 'Lolland Universitet' }, { deg: 'B.Sc. i økonomi', sch: 'Lolland Universitet' }, { deg: 'B.Sc. i fysik', sch: 'Lolland Universitet' }] }, exp([{ title: 'A', company: 'B', years: '2020', bullets: ['x'] }])], {}, 'da');
  const t = paras(xml).map((x) => x.t).join('\n');
  assert.equal(t.split('B.Sc. i fysik').length - 1, 1); assert.ok(t.includes('B.Sc. i økonomi'));
});

test('PROOF-POINTS-FIGURES-001: a large figure with its caption underneath; other blocks are unchanged', async () => {
  const items = [{ b: '5 clients', t: 'price basis' }, { b: '4x', t: 'lower unit cost' }];
  const ps = paras(await gen([{ id: 'proof_points', title: 'NUMBERS', type: 'rich_block', loc: 'sidebar', leadColon: true, items }, { id: 'sidebar_comp', title: 'SKILLS', type: 'rich_block', loc: 'sidebar', leadColon: true, items }, exp([{ title: 'A', company: 'B', years: '2020', bullets: ['x'] }])]));
  const i = ps.findIndex((x) => x.t === '5 clients');
  assert.match(ps[i].p, /<w:sz w:val="23"\/>/); assert.equal(ps[i + 1].t, 'price basis');
  assert.ok(ps.some((x) => /^5 clients: ?price basis$/.test(x.t)), 'the other block keeps its one-line rows');
});

test('FIT-TWO-PAGES-001: style.tableRowPad sets the cell padding; the default is 130', async () => {
  const s = [table, exp([{ title: 'A', company: 'B', years: '2020', bullets: ['x'] }])];
  assert.match(await gen(s), /<w:tcMar>.*?<w:top w:type="dxa" w:w="130"\/>/s);
  assert.match(await gen(s, { tableRowPad: 3.33 }), /<w:tcMar>.*?<w:top w:type="dxa" w:w="50"\/>/s);
});
