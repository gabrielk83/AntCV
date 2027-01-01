import * as React from 'react';
import type { Line, Section } from './model';
import { editFound, findSection, plain, sectionTitle } from './model';
import type { AiEdit } from './bridge';
import { sections, tr } from './bridge';

const P: Record<string, string> = { plus: 'M12 5v14M5 12h14', jobs: 'M4 8h16v11H4zM9 8V5h6v3M4 13h16', doc: 'M7 3h7l4 4v14H7zM14 3v4h4M10 12h5M10 16h5', match: 'M12 3a9 9 0 1 0 9 9M12 8a4 4 0 1 0 4 4M12 12l8-8M17 3v4h4', me: 'M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8M4 21c1-5 4-6 8-6s7 1 8 6', share: 'M12 15V4M8 8l4-4 4 4M5 13v7h14v-7', back: 'M15 5l-7 7 7 7', next: 'M9 5l7 7-7 7', send: 'M5 12h14M13 6l6 6-6 6', dots: 'M5 12h.01M12 12h.01M19 12h.01', check: 'M5 12l5 5 9-10', x: 'M6 6l12 12M18 6L6 18', short: 'M4 7h16M4 12h10M4 17h6', spark: 'M12 3l2 7 7 2-7 2-2 7-2-7-7-2 7-2z', edit: 'M4 20l1-5L16 4l4 4L9 19z', up: 'M12 19V5M6 11l6-6 6 6', down: 'M12 5v14M6 13l6 6 6-6', hide: 'M3 12s3-6 9-6 9 6 9 6-3 6-9 6-9-6-9-6M4 20L20 4', search: 'M11 4a7 7 0 1 0 0 14 7 7 0 0 0 0-14M16 16l5 5', cam: 'M4 8h4l2-3h4l2 3h4v11H4zM12 10a3 3 0 1 0 0 6 3 3 0 0 0 0-6', paint: 'M12 3a9 9 0 1 0 0 18c2 0 1-3 3-3h3c2 0 3-2 3-5 0-6-4-10-9-10M8 10h.01M12 7h.01M16 10h.01', lang: 'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18M3 12h18M12 3c4 5 4 13 0 18M12 3c-4 5-4 13 0 18', lock: 'M6 11h12v9H6zM8 11V8a4 4 0 0 1 8 0v3', key: 'M8 11a4 4 0 1 0 0 8 4 4 0 0 0 0-8M11 12l8-8M16 7l3 3', cloud: 'M7 18a4 4 0 0 1 0-8 5 5 0 0 1 10 1 3.5 3.5 0 0 1 0 7z', bug: 'M8 9h8v7a4 4 0 0 1-8 0zM9 9a3 3 0 0 1 6 0M4 13h4M16 13h4', undo: 'M9 7L4 12l5 5M4 12h10a5 5 0 0 1 0 10', list: 'M9 6h11M9 12h11M9 18h11M4 6h.01M4 12h.01M4 18h.01' };
export const Icon = ({ n }: { n: string }) => <svg className="awb-i" viewBox="0 0 24 24" aria-hidden="true"><path d={P[n]} /></svg>;
export const IconBtn = ({ n, label, onClick, disabled }: { n: string; label: string; onClick: () => void; disabled?: boolean }) =>
  <button type="button" className="awb-ic" aria-label={label} title={label} onClick={onClick} disabled={disabled}><Icon n={n} /></button>;

export function Seg<T extends string>({ value, options, onPick, label }: { value: T; options: [T, string][]; onPick: (v: T) => void; label: string }) {
  return <div className="awb-seg" role="group" aria-label={label}>{options.map(([k, l]) =>
    <button type="button" key={k} className={value === k ? 'on' : ''} aria-pressed={value === k} onClick={() => onPick(k)}>{l}</button>)}</div>;
}

export const Lines = ({ lines }: { lines: Line[] }) => <>{lines.map((l, i) =>
  <span key={i} className={'awb-l ' + l.k}>{l.b ? <b>{l.b}{l.t ? ': ' : ''}</b> : null}{l.t}</span>)}</>;

/** A bottom sheet on the phone, a centred dialog on a wide screen. Escape and the backdrop close it. */
export function Sheet({ title, sub, onClose, children }: { title: string; sub?: string; onClose: () => void; children: React.ReactNode }) {
  const ref = React.useRef<HTMLDivElement>(null);
  const close = React.useRef(onClose); close.current = onClose;
  React.useEffect(() => {
    const root = (ref.current?.getRootNode() || document) as Document | ShadowRoot;
    const before = root.activeElement as HTMLElement | null;
    ref.current?.focus();
    const key = (e: KeyboardEvent) => {
      if (e.key === 'Escape') { e.stopPropagation(); close.current(); return; }
      if (e.key !== 'Tab' || !ref.current) return;
      const f = Array.from(ref.current.querySelectorAll<HTMLElement>('button:not(:disabled),input,textarea'));
      if (!f.length) return;
      const first = f[0], last = f[f.length - 1], at = root.activeElement;
      if (e.shiftKey && (at === first || at === ref.current)) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && at === last) { e.preventDefault(); first.focus(); }
    };
    document.addEventListener('keydown', key, true);
    return () => { document.removeEventListener('keydown', key, true); if (before && before.isConnected) before.focus(); };
  }, []);
  return <div className="awb-scrim" onClick={(e) => { if (e.target === e.currentTarget) onClose(); }}>
    <div className="awb-sheet" role="dialog" aria-modal="true" aria-label={title} tabIndex={-1} ref={ref} style={{ outline: 0 }}>
      <div className="awb-row" style={{ marginBottom: 8 }}><div className="awb-grow"><h2>{title}</h2>{sub ? <div className="awb-sub">{sub}</div> : null}</div>
        <IconBtn n="x" label={tr('Close', 'Luk')} onClick={onClose} /></div>
      {children}
    </div></div>;
}

export type EditState = 'new' | 'done' | 'no' | 'undone';
export function DiffCard({ edit, state, onAccept, onUndo, onNo, onAnother }: { edit: AiEdit; state: EditState; onAccept: () => void; onUndo: () => void; onNo: () => void; onAnother?: () => void }) {
  const all = sections(), doc = edit.doc || 'cv';
  const s = findSection(all, doc, edit.sid) as Section | null;
  const found = state === 'done' || editFound(all, doc, edit.sid, edit.find);
  const numbers = (edit.newNumbers || []).map(String).join(', ');
  return <div className="awb-diff" data-awb-diff={state}>
    <div className="awb-row"><h3 className="awb-grow">{s ? sectionTitle(s) : edit.sid}</h3>
      <span className={'awb-badge' + (state === 'done' ? ' o' : found ? '' : ' w')}>{state === 'done' ? tr('Accepted', 'Godkendt') : state === 'no' ? tr('Left out', 'Udeladt') : !found ? tr('Text has changed', 'Teksten er ændret') : doc === 'cl' ? tr('Letter', 'Ansøgning') : 'CV'}</span></div>
    {state === 'no' ? null : <>
      <div className="awb-old"><b>{tr('Now', 'Nu')}</b>{plain(edit.find)}</div>
      <div className="awb-new"><b>{tr('Suggested', 'Forslag')}</b>{plain(edit.replace) || tr('(removed)', '(fjernet)')}</div>
      {edit.verified === false ? <p className="awb-why"><span className="awb-badge w">{tr('Not found in your profile. Check it before accepting.', 'Ikke fundet i din profil. Tjek før du godkender.')}</span></p> : null}
      {numbers ? <p className="awb-why"><span className="awb-badge w">{tr('New number: ', 'Nyt tal: ') + numbers}</span></p> : null}
      <p className="awb-why">{edit.why || ''}</p>
      {state === 'done' ? <button type="button" className="awb-btn g w" onClick={onUndo}><Icon n="undo" />{tr('Undo', 'Fortryd')}</button>
        : <div className="awb-row" style={{ gap: 6 }}><button type="button" className="awb-btn awb-grow" disabled={!found} onClick={onAccept}>{tr('Accept', 'Godkend')}</button>
          {onAnother ? <button type="button" className="awb-btn g" onClick={onAnother}>{tr('Another', 'Et andet')}</button> : null}
          <button type="button" className="awb-btn n" onClick={onNo}>{tr('No', 'Nej')}</button></div>}
    </>}
  </div>;
}
