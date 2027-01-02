// WORKBENCH-001: the one place where the Workbench touches the classic app.
// It reads what app.js mirrors to localStorage, writes sections through the same
// event the Ask AI panel uses, and presses the app's own buttons for the rest.
import type { Doc, Section, Sections } from './model';
import { clone, findSection, replaceSection, swapSections } from './model';

const W = window as any;
export const KEY = 'antcv:ui:workbench';

export function read<T>(k: string, d: T): T {
  try { const r = localStorage.getItem(k); return r == null ? d : (JSON.parse(r) as T); } catch { return d; }
}
// On for everyone since 2027-01-02 (owner); '0' is a person's own choice of the classic layout.
// Automated browsers get classic unless they ask, because the older diags drive the classic screens.
export const isOn = (): boolean => { try { const v = localStorage.getItem(KEY); return v === '1' || (v !== '0' && !navigator.webdriver); } catch { return false; } };
const SEEN = 'antcv:ui:workbench:seen';
export const introSeen = (): boolean => { try { return localStorage.getItem(SEEN) === '1'; } catch { return true; } };
export const markIntro = (): void => { try { localStorage.setItem(SEEN, '1'); } catch { /* */ } };
/** A job link shared to the app waits for the classic intake field (antcv-share-target-jd-375.js). */
export const sharedLink = (): boolean => { try { return !!sessionStorage.getItem('antcv:sharedJdUrl:v1'); } catch { return false; } };
export function setOn(on: boolean): void {
  try { localStorage.setItem(KEY, on ? '1' : '0'); } catch { /* */ }
  window.dispatchEvent(new CustomEvent('antcv:workbench-switch'));
}
export const danish = (): boolean => read<string>('language', 'en') === 'da';
export const tr = (en: string, da: string): string => (danish() ? da : en);

const q = (s: string) => document.querySelector(s) as HTMLElement | null;
const nav = () => q('.antcv-react-bottom-nav');
const menuEditor = () => Array.from(document.querySelectorAll('button')).find((b) => (b.textContent || '').trim() === 'Editor') as HTMLButtonElement | undefined;

/** 'editor' and 'menu' are the two classic screens the Workbench can sit on. Anything else (sign-in, wizard, writing) stays classic. */
export function screen(): 'editor' | 'menu' | 'other' {
  if (nav()) return 'editor';
  if (read<string>('step', '') === 'upload' && menuEditor()) return 'menu';
  return 'other';
}
export const toMenu = (): void => { q('[aria-label="Back to opening menu"]')?.click(); };
export const toEditor = (): void => { if (screen() === 'menu') menuEditor()?.click(); };
export const activeDoc = (): Doc => (read<string>('doc', 'cv') === 'cl' ? 'cl' : 'cv');
export function setDoc(d: Doc): void { if (activeDoc() !== d) q('[aria-label="Switch CV or CL"]')?.click(); }
/** 0 Sections, 1 Analysis, 2 Preview. */
export function classicPanel(i: 0 | 1 | 2): void { (nav()?.querySelectorAll(':scope > button')[i] as HTMLElement | undefined)?.click(); }

export const sections = (): Sections | null => read<Sections | null>('sections', null);
function write(all: Sections): boolean {
  try { localStorage.setItem('sections', JSON.stringify(all)); } catch { return false; }
  window.dispatchEvent(new CustomEvent('antcv:sections-updated', { detail: { source: 'workbench' } }));
  return true;
}
export type Undo = (() => boolean) | null;
/** Undo puts back this one section only, so a later change elsewhere survives it. */
export function saveSection(doc: Doc, next: Section): Undo {
  const all = sections(), before = findSection(all, doc, next.id);
  if (!all || !before) return null;
  const old = clone(before);
  if (!write(replaceSection(all, doc, next))) return null;
  return () => { const a = sections(); return !!a && !!findSection(a, doc, next.id) && write(replaceSection(a, doc, old)); };
}
export function swap(doc: Doc, a: string, b: string): Undo {
  const all = sections();
  if (!all || !write(swapSections(all, doc, a, b))) return null;
  return () => { const x = sections(); return !!x && write(swapSections(x, doc, a, b)); };
}

export interface AiEdit { doc?: Doc; sid: string; find: string; replace: string; why?: string; verified?: boolean; newNumbers?: unknown[]; found?: boolean }
export interface AiReply { reply?: string; error?: string; edits?: AiEdit[]; style?: any[]; questions?: string[] }
export const askAI = (text: string): Promise<AiReply> =>
  W.AntcvDocChatbot ? W.AntcvDocChatbot._ask(text) : Promise.resolve({ error: tr('The assistant has not loaded yet. Try again in a moment.', 'Assistenten er ikke indlæst endnu. Prøv igen om lidt.') });
export const askInsight = (text: string, from: string): Promise<AiReply> =>
  W.AntcvDocChatbot && W.AntcvDocChatbot._askInsight ? W.AntcvDocChatbot._askInsight({ text, from, fromRole: '' }) : askAI(text);
export const applyEdit = (e: AiEdit): Undo => (W.AntcvDocChatbot && W.AntcvDocChatbot._applyEdit(e)) || null;
export const applyStyle = (op: any): Undo => (W.AntcvDocChatbot && W.AntcvDocChatbot._applyStyleOp(op)) || null;

export function settings(tier: 'standard' | 'advanced', subtab: string): void { if (W._antcvOpenSettingsRoute) W._antcvOpenSettingsRoute({ tier, subtab }); }
export function jobTracker(): void { if (W.AntcvOpenJobTracker) W.AntcvOpenJobTracker(); }
export function classicUndo(): boolean {
  const b = q('.antcv-top-undo') as HTMLButtonElement | null;
  if (!b || b.disabled) return false;
  b.click(); return true;
}
export function zoom(dir: '−' | '+'): void { (Array.from(nav()?.querySelectorAll('button') || []).find((b) => b.textContent === dir) as HTMLElement | undefined)?.click(); }
export const zoomLabel = (): string => (/(\d+%)/.exec(nav()?.textContent || '') || ['', ''])[1];

const until = (test: () => unknown, ms = 6000): Promise<boolean> => new Promise((done) => {
  const t0 = Date.now();
  const tick = () => { if (test()) done(true); else if (Date.now() - t0 > ms) done(false); else setTimeout(tick, 120); };
  tick();
});
const settled = (ms: number) => new Promise((r) => setTimeout(r, ms));

/** Press the app's own export button for one document, so every export gate still runs. */
export async function exportDoc(d: Doc, kind: 'pdf' | 'docx'): Promise<boolean> {
  toEditor();
  if (!(await until(nav))) return false;
  setDoc(d); classicPanel(2);
  await settled(700);
  const label = kind === 'pdf' ? '⬇ PDF' : '📄 DOCX';
  const find = () => Array.from(document.querySelectorAll('button')).find((b) => (b.textContent || '').trim() === label) as HTMLElement | undefined;
  if (!(await until(find))) return false;
  find()!.click(); return true;
}

/** Hand a job ad to the opening menu: a link goes in its URL field, text or a file in its file field. */
export async function giveAd(ad: { link?: string; text?: string; file?: File }): Promise<boolean> {
  if (screen() === 'editor') toMenu();
  const url = () => Array.from(document.querySelectorAll('input[type="url"]')).find((e) => /paste jd url/i.test((e as HTMLInputElement).placeholder)) as HTMLInputElement | undefined;
  const file = () => Array.from(document.querySelectorAll('input[type="file"]')).find((e) => /^\.pdf,\.doc,\.docx,\.txt,image/.test((e as HTMLInputElement).accept)) as HTMLInputElement | undefined;
  if (!(await until(() => (ad.link ? url() : file())))) return false;
  if (ad.link) {
    const i = url()!;
    Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value')!.set!.call(i, ad.link);
    i.dispatchEvent(new Event('input', { bubbles: true }));
    await settled(150);
    (Array.from(document.querySelectorAll('button')).find((b) => /fetch jd/i.test(b.textContent || '') && !b.disabled) as HTMLElement | undefined)?.click();
    return true;
  }
  const dt = new DataTransfer();
  dt.items.add(ad.file || new File([ad.text || ''], 'job-ad.txt', { type: 'text/plain' }));
  const f = file()!;
  f.files = dt.files;
  f.dispatchEvent(new Event('change', { bubbles: true }));
  return true;
}
