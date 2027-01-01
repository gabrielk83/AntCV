// ROLE-INTRO-001 + EARLIER-CAREER-PREVIEW-001 (Gabriel 2027-01-01, the Elma CV structure)
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import vm from 'node:vm';
const src = await readFile(new URL('../../antcv-roles-richblock-adapter.js', import.meta.url), 'utf8');
function load(sections, earlier) {
  const store = new Map([['sections', JSON.stringify(sections || {})]]);
  const sb = { window: {}, localStorage: { getItem: (k) => store.get(k) ?? null } };
  if (earlier) sb.window.AntcvAcademyPreview = { earlier: () => earlier };
  vm.createContext(sb); vm.runInContext(src, sb);
  return sb.window.AntcvRolesRichBlock;
}
const roles = [{ id: 'a', title: 'Lead', company: 'Hill', years: '2020', intro: 'Decided the changes.', bullets: ['x'] }, { id: 'b', title: 'Clerk', company: 'Dale', years: '2018', bullets: ['y'] }];
const sec = { id: 'experience', type: 'experience', roles };
const plain = (x) => JSON.parse(JSON.stringify(x));

test('the intro survives the editor round trip, and its edit path is the stored field', () => {
  const A = load(), ad = A.adapt(sec, { forEditor: true });
  const back = plain(A.itemsToRoles(ad.items, roles));
  assert.equal(back[0].intro, 'Decided the changes.'); assert.equal('intro' in back[1], false);
  assert.deepEqual(plain(A.rolesPathFor(ad, 0, 'intro')), ['roles', 0, 'intro']);
  const cleared = plain(A.itemsToRoles(ad.items.map((i) => (i.roleHead ? Object.assign({}, i, { intro: '' }) : i)), roles));
  assert.equal('intro' in cleared[0], false);
});
test('the Earlier career row follows the last full role in the preview, never in the editor', () => {
  const ec = { after: 1, title: 'Earlier career', years: '2006 - 2010', lines: ['Research Assistant, Lolland (2006 - 2010)'] };
  const A = load({ cv: [sec] }, ec);
  const view = plain(A.adapt(sec).items);
  assert.deepEqual(view[view.length - 1]._earlier, ec);
  assert.equal(A.rolesPathFor(A.adapt(sec), view.length - 1, 'role'), null);
  assert.ok(!A.adapt(sec, { forEditor: true }).items.some((i) => i._earlier));
  assert.ok(!A.adapt(Object.assign({}, sec, { roles: roles.slice(0, 1) })).items.some((i) => i._earlier), 'page 1 part of the roles');
});
