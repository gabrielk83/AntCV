// pub-title-year.test.mjs — PUB-TITLE-YEAR-001 (owner 2026-12-24: "fit the preview to the
// system export; so title and year only"). The preview rule (AntcvPubLine) and the real
// docx-worker output must agree, and an edit of the short line keeps the hidden details.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { inflateRawSync } from 'node:zlib';
import vm from 'node:vm';

const win = { addEventListener() {} };
vm.runInNewContext(readFileSync(new URL('../../antcv-publications-editor.js', import.meta.url), 'utf8'), { window: win, setInterval: () => 0, clearInterval() {} });
const L = win.AntcvPubLine;
const shown = (v) => { const r = L.of(v); return r.title + (r.details ? ' - ' + r.details : ''); };

const CASES = [
  ['Sensors X - Karp, Journal of Nanotechnology, 2018, pp. 45-60', 'Sensors X - 2018'],
  ['Sensors X \u2014 Journal of Nanotechnology, 2018', 'Sensors X - 2018'],
  ['Crosstalk: a lens study - Karp, Optics Letters, 2019', 'Crosstalk: a lens study - 2019'],
  ['Crosstalk: a lens study', 'Crosstalk: a lens study'],
  ['Optical filter - Patent US20190123456', 'Optical filter'],
];

const mod = await import('../../../workers/docx-worker/src/index.js');
async function exported(item, over = {}, style) {
  const body = { schema_version: '1.0', doc: 'cv', language: 'en', layout: 'two_column', filename: 't', ...(style ? { writing_style: style } : {}), personal_info: { name: 'G K', email: 'g@b.c' }, meta: { subtitle: 'S' }, style: {}, font_sizes: {},
    sections: [{ id: 'pubs', title: 'PUBLICATIONS & PATENTS', loc: 'main', on: true, type: 'list_italic', richPub: true, items: [item], ...over }] };
  const res = await mod.default.fetch(new Request('https://x/generate', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(body) }), {}, { waitUntil() {}, passThroughOnException() {} });
  assert.equal(res.status, 200);
  const buf = Buffer.from(await res.arrayBuffer());
  let i = buf.length - 22; while (buf.readUInt32LE(i) !== 0x06054b50) i--;
  let p = buf.readUInt32LE(i + 16);
  for (let e = buf.readUInt16LE(i + 10); e > 0; e--) {
    const nl = buf.readUInt16LE(p + 28), lho = buf.readUInt32LE(p + 42);
    if (buf.toString('utf8', p + 46, p + 46 + nl) === 'word/document.xml') {
      const at = lho + 30 + buf.readUInt16LE(lho + 26) + buf.readUInt16LE(lho + 28);
      const d = buf.subarray(at, at + buf.readUInt32LE(p + 20));
      const xml = (buf.readUInt16LE(p + 10) ? inflateRawSync(d) : d).toString('utf8');
      return xml.split(/<w:p[ >]/).map((q) => [...q.matchAll(/<w:t(?: [^>]*)?>([^<]*)/g)].map((m) => m[1]).join(''));
    }
    p += 46 + nl + buf.readUInt16LE(p + 30) + buf.readUInt16LE(p + 32);
  }
  throw new Error('no document.xml');
}

for (const [item, want] of CASES) {
  test('preview and export both show: ' + want, async () => {
    assert.equal(shown(item), want);
    assert.ok((await exported(item)).includes(want), 'export line');
  });
}

test('export: a translated heading follows the rule by section id', async () => {
  for (const title of ['PUBLICACIONES Y PATENTE', '出版物与专利', 'PUBLIKATIONER']) {
    assert.ok((await exported(CASES[0][0], { title, richPub: undefined })).includes(CASES[0][1]), title);
  }
});

test('export: research-formal keeps the full citation', async () => {
  assert.ok((await exported(CASES[0][0], {}, 'research-formal')).includes(CASES[0][0]));
});

test('edit: the hidden authors, journal and pages survive', () => {
  const s = CASES[0][0];
  assert.equal(L.merge(s, 'Sensors Y - 2018'), 'Sensors Y - Karp, Journal of Nanotechnology, 2018, pp. 45-60');
  assert.equal(L.merge(s, 'Sensors X - 2020'), 'Sensors X - Karp, Journal of Nanotechnology, 2020, pp. 45-60');
  assert.equal(L.merge(s, 'Sensors X'), 'Sensors X - Karp, Journal of Nanotechnology, pp. 45-60');
  assert.equal(L.merge('Sensors X - Nature', 'Sensors X - 2020'), 'Sensors X - Nature, 2020');
  assert.equal(L.merge(s, 'Z - Lee, Optica, 2021'), 'Z - Lee, Optica, 2021');
  assert.equal(L.merge('Only a title', 'New title'), 'New title');
  assert.equal(L.merge(s, ''), '');
});
