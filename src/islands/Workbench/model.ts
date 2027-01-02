// WORKBENCH-001: pure logic for the Workbench layout. Import-free on purpose, so
// Node's type-stripping loader can test it directly (same rule as rowVisibility.ts).

export type Doc = 'cv' | 'cl';
export interface Section { id: string; title?: string; loc?: string; on?: boolean; type?: string; [k: string]: unknown }
export interface Sections { cv?: Section[]; cl?: Section[]; [k: string]: unknown }

// Keys that carry structure, not prose. Same list as antcv-doc-chatbot-440.js STRUCT_KEY.
const STRUCT_KEY = /^(?:id|sid|key|kind|type|loc|lang|mode|category|stage|hidden|pubFields|src|url|href|color|font|style|masterSite|generated_at|align.*|item_.*|_.*)$|(?:Ids?|Align|Color|Rule|Width|Ratio|Size|Style|Mode)$/;

const isObj = (v: unknown): v is Record<string, unknown> => !!v && typeof v === 'object' && !Array.isArray(v);
export const clone = <T,>(v: T): T => JSON.parse(JSON.stringify(v)) as T;

/** Display text: inline HTML and ** marks removed. The stored text is never changed. */
export function plain(v: unknown): string {
  return String(v == null ? '' : v)
    .replace(/<br\s*\/?>/gi, ' ').replace(/<\/?[a-z][^>]*>/gi, '').replace(/\*\*/g, '')
    .replace(/&nbsp;/g, ' ').replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>')
    .replace(/\s+/g, ' ').trim();
}

export function sectionTitle(s: Section): string {
  const t = plain(s.title);
  if (t) {
    if (t !== t.toUpperCase()) return t;
    return t.charAt(0) + t.slice(1).toLowerCase();
  }
  const id = String(s.id || '').replace(/^cl[_-]/, '').replace(/[_-]+/g, ' ').trim();
  return id ? id.charAt(0).toUpperCase() + id.slice(1) : 'Section';
}

export type Line = { k: 'p' | 'h' | 'li' | 'sub'; t: string; b?: string };

/** A section as readable lines, for the Read view and the section cards. */
export function sectionLines(s: Section): Line[] {
  const out: Line[] = [];
  const push = (k: Line['k'], t: unknown, b?: unknown) => {
    const tt = plain(t), bb = plain(b);
    if (tt || bb) out.push(bb ? { k, t: tt, b: bb } : { k, t: tt });
  };
  if (typeof s.content === 'string') push('p', s.content);
  if (Array.isArray(s.rows)) {
    (s.rows as unknown[]).slice(1).forEach((r) => {
      if (Array.isArray(r)) push('li', r.slice(1).map(plain).filter(Boolean).join(' · '), r[0]);
    });
  }
  if (Array.isArray(s.roles)) {
    (s.roles as unknown[]).forEach((r) => {
      if (!isObj(r) || r.on === false) return;
      push('h', r.title);
      push('sub', [r.company, r.years].map(plain).filter(Boolean).join(' · '));
      if (Array.isArray(r.bullets)) r.bullets.forEach((b) => push('li', isObj(b) ? b.t || b.text : b, isObj(b) ? b.b : ''));
      if (typeof r.results === 'string') push('li', r.results);
    });
  }
  if (Array.isArray(s.items)) {
    (s.items as unknown[]).forEach((it) => {
      if (!isObj(it)) { push('li', it); return; }
      if (it.on === false || it.hidden === true) return;
      const body = it.t ?? it.v ?? it.text ?? it.content ?? '';
      push('p', body, it.b ?? it.l ?? it.label ?? it.title ?? '');
      if (Array.isArray(it.bullets)) it.bullets.forEach((b) => push('li', isObj(b) ? b.t || b.text : b, isObj(b) ? b.b : ''));
    });
  }
  return out;
}

export interface Field { path: (string | number)[]; value: string; listPath?: (string | number)[] }

/** Every editable string of a section, in reading order. `listPath` marks a plain string list. */
export function textFields(s: Section): Field[] {
  const out: Field[] = [];
  const walk = (node: unknown, path: (string | number)[], list?: (string | number)[]) => {
    if (typeof node === 'string') {
      if (/^data:|^https?:\/\/\S+$/.test(node)) return;
      if (node.trim() || list) out.push(list ? { path, value: node, listPath: list } : { path, value: node });
      return;
    }
    if (Array.isArray(node)) {
      const strings = node.length > 0 && node.every((x) => typeof x === 'string') && path[path.length - 2] !== 'rows';
      node.forEach((x, i) => walk(x, path.concat(i), strings ? path : undefined));
      return;
    }
    if (isObj(node)) for (const k of Object.keys(node)) if (!STRUCT_KEY.test(k)) walk(node[k], path.concat(k));
  };
  walk(s, []);
  return out;
}

export function setAt(s: Section, path: (string | number)[], value: string): Section {
  const next = clone(s);
  let node: any = next;
  for (let i = 0; i < path.length - 1; i++) { node = node && node[path[i]]; }
  if (node && typeof node === 'object') node[path[path.length - 1]] = value;
  return next;
}

/** Save edited fields. An emptied line of a plain list is removed; other empty fields stay, empty. */
export function applyFields(s: Section, fields: Field[], values: string[]): Section {
  let next = clone(s);
  const drop: { list: (string | number)[]; i: number }[] = [];
  fields.forEach((f, i) => {
    const v = values[i];
    if (v === undefined) return;
    if (f.listPath && !v.trim()) { drop.push({ list: f.listPath, i: f.path[f.path.length - 1] as number }); return; }
    if (v !== f.value) next = setAt(next, f.path, v);
  });
  drop.sort((a, b) => b.i - a.i).forEach((d) => {
    let node: any = next;
    for (const p of d.list) node = node && node[p];
    if (Array.isArray(node)) node.splice(d.i, 1);
  });
  return next;
}

export function findSection(all: Sections | null, doc: Doc, id: string): Section | null {
  const arr = all && all[doc];
  return (Array.isArray(arr) && arr.find((x) => x && x.id === id)) || null;
}

/** Replace one section. Every other key of the blob is kept as it is. */
export function replaceSection(all: Sections, doc: Doc, next: Section): Sections {
  return { ...all, [doc]: (all[doc] || []).map((x) => (x && x.id === next.id ? next : x)) };
}

const col = (s: Section) => s.loc || 'main';

/** The id this section trades places with when it moves one step, or null at the end of its column. */
export function neighbour(list: Section[], id: string, dir: -1 | 1): string | null {
  const i = list.findIndex((x) => x && x.id === id);
  if (i < 0) return null;
  for (let j = i + dir; j >= 0 && j < list.length; j += dir) if (list[j] && col(list[j]) === col(list[i])) return list[j].id;
  return null;
}

export function swapSections(all: Sections, doc: Doc, a: string, b: string): Sections {
  const list = (all[doc] || []).slice();
  const i = list.findIndex((x) => x && x.id === a), j = list.findIndex((x) => x && x.id === b);
  if (i < 0 || j < 0) return all;
  [list[i], list[j]] = [list[j], list[i]];
  return { ...all, [doc]: list };
}

/** True when the text an edit wants to change is in that section. */
export function editFound(all: Sections | null, doc: Doc, sid: string, find: string): boolean {
  const s = findSection(all, doc, sid);
  return !!find && !!s && textFields(s).some((f) => f.value.indexOf(find) >= 0);
}

export interface Gap { name: string; note: string }
export interface Suggestion { doc: Doc; sid: string; why: string; preview: string }
export interface Match { has: boolean; score: number | null; summary: string; covered: Gap[]; open: Gap[]; suggestions: Suggestion[]; flags: string[] }

const list = (v: unknown): unknown[] => (Array.isArray(v) ? v : []);
function gapOf(v: unknown, nameKeys: string[], noteKeys: string[]): Gap | null {
  if (typeof v === 'string') return plain(v) ? { name: plain(v), note: '' } : null;
  if (!isObj(v)) return null;
  const pick = (ks: string[]) => { for (const k of ks) if (plain(v[k]) && typeof v[k] !== 'object') return plain(v[k]); return ''; };
  const name = pick(nameKeys), note = pick(noteKeys);
  return name || note ? { name: name || note, note: name ? note : '' } : null;
}

/** The stored analysis (`rationale`) in one shape: generation writes fit_summary, top_fit_points
 *  and string gaps; the fit check writes summary, strengths[] and gaps[{missing, jd_mention}]. */
export function readMatch(r: unknown): Match {
  const o = isObj(r) ? r : {};
  const covered = (list(o.strengths).length ? list(o.strengths) : list(o.top_fit_points)).map((x) => gapOf(x, ['skill', 'strength', 'title', 'name'], ['evidence', 'detail', 'text', 'note'])).filter(Boolean) as Gap[];
  const open = list(o.gaps).map((x) => gapOf(x, ['missing', 'gap', 'text', 'title', 'name'], ['jd_mention', 'how_to_close', 'suggested_edit', 'mitigation', 'detail', 'note'])).filter(Boolean) as Gap[];
  const suggestions = list(o.suggested_edits).map((x) => {
    if (!isObj(x) || !plain(x.preview)) return null;
    return { doc: x.doc === 'cl' ? 'cl' : 'cv', sid: plain(x.section_id), why: plain(x.rationale), preview: plain(x.preview) } as Suggestion;
  }).filter(Boolean) as Suggestion[];
  const n = Number(o.fit_score);
  const score = o.fit_score != null && o.fit_score !== '' && isFinite(n) ? Math.round(n > 0 && n <= 1 ? n * 100 : n) : null;
  const flags = list(o.red_flags).map((x) => gapOf(x, ['flag', 'title', 'text', 'name'], ['why', 'note'])).filter(Boolean).map((g) => (g as Gap).name);
  const summary = [o.summary, o.fit_summary].map((x) => (typeof x === 'string' ? plain(x) : '')).find(Boolean) || '';
  return { has: !!(covered.length || open.length || summary || score !== null), score, summary, covered, open, suggestions, flags };
}

export type Doing = 'strengthen' | 'shorten' | 'match';
export function sectionPrompt(what: Doing, s: Section): string {
  const where = 'Only change section [' + s.id + '] (' + sectionTitle(s) + '). ';
  const facts = ' Use only facts already in the document. Do not add numbers, employers, tools or certificates.';
  if (what === 'shorten') return where + 'Make it about a quarter shorter and keep the strongest facts.' + facts;
  if (what === 'match') return where + 'Reword it so it answers the job ad more directly, using the ad\'s own terms where they are true.' + facts;
  return where + 'Make the wording stronger and more concrete.' + facts;
}
export const gapPrompt = (g: Gap): string => 'The job ad asks for "' + g.name + '"' + (g.note ? ' (' + g.note + ')' : '') + '. If facts already in the document support it, propose one edit that shows it. If nothing supports it, say so and propose no edit.';
export const havePrompt = (g: Gap, fact: string): string => 'The job ad asks for "' + g.name + '". I confirm this is true about me: "' + fact.trim() + '". Propose one edit that adds it where it fits best. Add nothing beyond what I wrote.';
export const suggestionPrompt = (s: Suggestion): string => 'Work this suggestion into section [' + s.sid + ']: "' + s.preview + '". Use only facts already in the document.';

export const isLink = (s: string): boolean => /^https?:\/\/\S+$/i.test(s.trim());
