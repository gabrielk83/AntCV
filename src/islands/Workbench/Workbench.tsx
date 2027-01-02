// WORKBENCH-001 (Gabriel, 2027-01-02): option B of the UI study, with A and C as
// views inside it. Four places (Jobs, Document, Match, Me) and one ask bar.
// Document has four views: Read, Page, Sections (option A) and Assistant (option C).
// It is a shell over the classic app, which stays mounted underneath and keeps
// owning the preview, generation, export, settings and cloud save.
import * as React from 'react';
import type { Doc, Gap, Section } from './model';
import { applyFields, gapPrompt, havePrompt, isLink, neighbour, plain, readMatch, sectionLines, sectionPrompt, sectionTitle, suggestionPrompt, textFields } from './model';
import type { AiEdit, AiReply, Undo } from './bridge';
import * as app from './bridge';
import { tr } from './bridge';
import { DiffCard, Icon, IconBtn, Lines, Seg, Sheet } from './ui';
import type { EditState } from './ui';
import { Jobs } from './Jobs';
import { Me } from './Me';

type Place = 'jobs' | 'doc' | 'match' | 'me';
type View = 'read' | 'page' | 'sections' | 'assistant';
type SheetName = null | { n: 'section'; id: string } | { n: 'edit'; id: string } | { n: 'ask' } | { n: 'export' } | { n: 'more' } | { n: 'new' } | { n: 'have'; gap: Gap } | { n: 'insight' };
interface Turn { id: number; q: string; doc: Doc; busy: boolean; text: string; error: boolean; edits: { e: AiEdit; state: EditState; undo: Undo }[]; style: { op: any; state: EditState; undo: Undo }[]; prompt: string; questions: string[] }

const VIEW_KEY = 'antcv:ui:workbench:view';
const useWide = (): boolean => {
  const mq = React.useMemo(() => window.matchMedia('(min-width:1100px)'), []);
  const [w, set] = React.useState(mq.matches);
  React.useEffect(() => { const f = () => set(mq.matches); mq.addEventListener('change', f); return () => mq.removeEventListener('change', f); }, [mq]);
  return w;
};

const styleText = (op: any): string => {
  if (op.op === 'fontSize') return tr('Text size: ', 'Tekststørrelse: ') + plain(op.key) + ' ' + (Number(op.delta) > 0 ? '+' : '') + op.delta + ' pt';
  if (op.op === 'styleConfig') return Object.entries(op.patch || {}).map(([k, v]) => k.replace(/([A-Z])/g, ' $1').toLowerCase() + ': ' + String(v)).join(', ');
  return (op.elem ? plain(op.elem) + ': ' : tr('Header colour: ', 'Farve i toppen: ')) + plain(op.value);
};

export function AskInput({ hint, onSend, busy, auto }: { hint: string; onSend: (t: string) => void; busy: boolean; auto?: boolean }) {
  const [v, set] = React.useState('');
  const ref = React.useRef<HTMLTextAreaElement>(null);
  React.useEffect(() => { if (auto) ref.current?.focus(); }, [auto]);
  const fit = () => { const t = ref.current; if (t) { t.style.height = '42px'; t.style.height = Math.min(120, Math.max(42, t.scrollHeight)) + 'px'; } };
  const go = () => { const t = v.trim(); if (!t || busy) return; set(''); onSend(t); setTimeout(fit, 0); };
  return <form className="awb-ask awb-askline" onSubmit={(e) => { e.preventDefault(); go(); }}>
    <textarea ref={ref} rows={1} value={v} placeholder={hint} aria-label={hint} enterKeyHint="send"
      onChange={(e) => { set(e.target.value); fit(); }}
      onKeyDown={(e) => { if (e.key === 'Enter' && !e.shiftKey && !e.nativeEvent.isComposing) { e.preventDefault(); go(); } }} />
    <button type="submit" className="awb-send" aria-label={tr('Send', 'Send')} disabled={busy || !v.trim()}><Icon n={v.trim() ? 'send' : 'spark'} /></button>
  </form>;
}

export function Workbench() {
  const wide = useWide();
  const [, tick] = React.useReducer((x: number) => x + 1, 0);
  const [scr, setScr] = React.useState(app.screen());
  const [place, setPlace] = React.useState<Place>(() => { try { const g = sessionStorage.getItem('antcv:ui:workbench:go'); sessionStorage.removeItem('antcv:ui:workbench:go'); if (g === 'doc') return 'doc'; } catch { /* */ } return app.screen() === 'menu' ? 'jobs' : 'doc'; });
  const [view, setViewRaw] = React.useState<View>(() => { const v = app.read<string>(VIEW_KEY, 'read'); return (['read', 'page', 'sections', 'assistant'].includes(v) ? v : 'read') as View; });
  const [centre, setCentre] = React.useState<'page' | 'read'>('page');
  const [sheet, setSheet] = React.useState<SheetName>(null);
  const [classic, setClassic] = React.useState<null | 'sections' | 'analysis'>(null);
  const [intake, setIntake] = React.useState(app.sharedLink);
  const [intro, setIntro] = React.useState(() => !app.introSeen());
  const [turns, setTurns] = React.useState<Turn[]>([]);
  const [toast, setToast] = React.useState<null | { text: string; undo?: Undo }>(null);
  const [skipped, setSkipped] = React.useState<string[]>([]);
  const undos = React.useRef<{ label: string; run: NonNullable<Undo> }[]>([]);
  const hole = React.useRef<HTMLDivElement>(null);
  const was = React.useRef(scr);

  const setView = (v: View) => { setClassic(null); setViewRaw(v); try { localStorage.setItem(VIEW_KEY, JSON.stringify(v)); } catch { /* */ } };
  const side: 'sections' | 'assistant' = view === 'assistant' ? 'assistant' : 'sections';
  const shown: View = wide ? centre : view;

  // The classic app mirrors its state to localStorage without an event in this tab, so compare every 700 ms.
  React.useEffect(() => {
    let last = '';
    const look = () => {
      const s = app.screen();
      let sig = s + app.zoomLabel();
      try { for (const k of ['sections', 'doc', 'meta', 'rationale', 'language']) sig += '\u0001' + (localStorage.getItem(k) || ''); } catch { /* */ }
      if (sig !== last) { last = sig; setScr(s); tick(); }
    };
    look();
    const t = setInterval(look, 700);
    const ev = ['antcv:sections-updated', 'antcv:rationale-merge'];
    ev.forEach((e) => window.addEventListener(e, look));
    return () => { clearInterval(t); ev.forEach((e) => window.removeEventListener(e, look)); };
  }, []);

  // Writing finished, or the person opened the editor from the intake screen: show the draft.
  React.useEffect(() => {
    if (scr === 'editor' && was.current !== 'editor' && intake) { setIntake(false); setPlace('doc'); setClassic(null); }
    was.current = scr;
  }, [scr, intake]);
  React.useEffect(() => { if (!toast) return; const t = setTimeout(() => setToast(null), 7000); return () => clearTimeout(t); }, [toast]);

  const live = scr !== 'other';
  const split = !wide && view === 'sections';   // option A: the page above, the section list below
  const pageOn = live && !intake && place === 'doc' && !classic && (shown === 'page' || split);
  const classicOn = live && !intake && !!classic && scr === 'editor';

  React.useEffect(() => { if (live && !intake && place === 'doc' && scr === 'menu') app.toEditor(); }, [live, intake, place, scr]);
  React.useEffect(() => { if (pageOn && scr === 'editor') app.classicPanel(2); }, [pageOn, scr]);
  React.useLayoutEffect(() => {
    const c = document.body.classList, set = (n: string, v: boolean) => c.toggle(n, v);
    set('awb-on', live && !intake); set('awb-page', pageOn); set('awb-classic', classicOn); set('awb-intake', live && intake);
    return () => { ['awb-on', 'awb-page', 'awb-classic', 'awb-intake'].forEach((n) => c.remove(n)); };
  }, [live, intake, pageOn, classicOn]);
  React.useLayoutEffect(() => {
    const el = hole.current;
    if (!el) return;
    const place_ = () => {
      const r = el.getBoundingClientRect(), s = document.documentElement.style;
      s.setProperty('--awb-t', r.top + 'px'); s.setProperty('--awb-l', r.left + 'px');
      s.setProperty('--awb-r', Math.max(0, innerWidth - r.right) + 'px'); s.setProperty('--awb-b', Math.max(0, innerHeight - r.bottom) + 'px');
    };
    place_();
    const ro = new ResizeObserver(place_); ro.observe(el);
    window.addEventListener('resize', place_);
    return () => { ro.disconnect(); window.removeEventListener('resize', place_); };
  }, [pageOn, classicOn, wide, live, split]);

  const meta = app.read<any>('meta', {}) || {};
  const role = plain(meta.role) || tr('Your documents', 'Dine dokumenter'), company = plain(meta.company);
  const doc = app.activeDoc();
  const all = app.sections();
  const list: Section[] = ((all && all[doc]) || []).filter((s) => s && s.id);
  const match = React.useMemo(() => readMatch(app.read('rationale', null)), [localStorage.getItem('rationale')]);
  const open = match.open.filter((g) => !skipped.includes(g.name));
  const sec = (id: string) => list.find((s) => s.id === id) || null;

  const did = (label: string, undo: Undo) => {
    if (!undo) { setToast({ text: tr('That could not be changed.', 'Det kunne ikke ændres.') }); return; }
    undos.current = undos.current.slice(-19).concat({ label, run: undo });
    setToast({ text: label, undo }); tick();
  };
  const runUndo = (u?: Undo) => {
    const top = u ? undos.current.find((x) => x.run === u) : undos.current[undos.current.length - 1];
    if (top) {
      undos.current = undos.current.filter((x) => x !== top);
      const ok = top.run();
      setTurns((ts) => ts.map((t) => ({ ...t, edits: t.edits.map((e) => (e.undo === top.run && ok ? { ...e, state: 'undone' as EditState, undo: null } : e)), style: t.style.map((e) => (e.undo === top.run && ok ? { ...e, state: 'undone' as EditState, undo: null } : e)) })));
      setToast({ text: ok ? tr('Undone: ', 'Fortrudt: ') + top.label : tr('That text has changed since, so it was left alone.', 'Teksten er ændret siden, så den blev ikke rørt.') });
    } else setToast({ text: app.classicUndo() ? tr('Last change undone', 'Seneste ændring fortrudt') : tr('Nothing to undo', 'Intet at fortryde') });
    tick();
  };

  const ask = (q: string, prompt = q, d: Doc = doc, call?: () => Promise<AiReply>) => {
    const id = Date.now() + Math.random();
    setTurns((ts) => ts.concat({ id, q, doc: d, busy: true, text: '', error: false, edits: [], style: [], prompt, questions: [] }));
    // The answer shows where the conversation already is: the side panel on a wide screen, the Assistant view, or a sheet.
    if (place === 'doc' && !classic && (wide || view === 'assistant')) { if (view !== 'assistant') setView('assistant'); setSheet(null); } else setSheet({ n: 'ask' });
    const other = d !== app.activeDoc();
    if (other) app.setDoc(d);
    setTimeout(() => {
      (call ? call() : app.askAI(prompt)).catch((e): AiReply => ({ error: String((e && e.message) || e) })).then((r) => {
        const edits = (r.edits || []).filter((e) => e && e.sid && e.find).map((e) => ({ e: { ...e, doc: e.doc || d }, state: 'new' as EditState, undo: null }));
        const style = (r.style || []).filter((o) => o && o.op).map((op) => ({ op, state: 'new' as EditState, undo: null }));
        const text = r.error ? tr('The assistant could not answer: ', 'Assistenten kunne ikke svare: ') + r.error
          : plain(r.reply) || (edits.length || style.length ? '' : tr('No change suggested.', 'Ingen ændring foreslået.'));
        setTurns((ts) => ts.map((t) => (t.id === id ? { ...t, busy: false, text, error: !!r.error, edits, style, questions: (r.questions || []).map(plain).filter(Boolean) } : t)));
      });
    }, other ? 500 : 0);
  };
  const busy = turns.some((t) => t.busy);
  const patchEdit = (t: Turn, i: number, state: EditState, undo: Undo) => setTurns((ts) => ts.map((x) => (x.id === t.id ? { ...x, edits: x.edits.map((e, j) => (j === i ? { ...e, state, undo } : e)) } : x)));
  const patchStyle = (t: Turn, i: number, state: EditState, undo: Undo) => setTurns((ts) => ts.map((x) => (x.id === t.id ? { ...x, style: x.style.map((e, j) => (j === i ? { ...e, state, undo } : e)) } : x)));

  const go = (p: Place) => { setPlace(p); setClassic(null); setSheet(null); };
  const showClassic = (w: 'sections' | 'analysis') => { setSheet(null); setPlace(w === 'analysis' ? 'match' : 'doc'); setClassic(w); app.toEditor(); setTimeout(() => app.classicPanel(w === 'sections' ? 0 : 1), 150); };

  const chat = <div data-awb-chat="1">
    {turns.length === 0 ? <>
      <div className="awb-bub ai">{tr('Say what you want changed. You see every edit before it goes in.', 'Sig, hvad du vil have ændret. Du ser hver rettelse, før den indsættes.')}</div>
      <div className="awb-chips">
        <button type="button" className="awb-chip" onClick={() => ask(tr('Make the profile match the ad', 'Tilpas profilen til opslaget'), sectionPrompt('match', list.find((s) => /profile|opening/i.test(s.id)) || list[0] || { id: 'profile' }))}>{tr('Match the ad', 'Tilpas til opslaget')}</button>
        <button type="button" className="awb-chip" onClick={() => ask(tr('Shorten the longest section', 'Forkort det længste afsnit'), 'Find the longest text section and make it about a quarter shorter. Use only facts already in the document.')}>{tr('Shorten it', 'Gør den kortere')}</button>
        {open[0] ? <button type="button" className="awb-chip" onClick={() => ask(tr('Close the gap: ', 'Luk hullet: ') + open[0].name, gapPrompt(open[0]))}>{tr('Close a gap', 'Luk et hul')}</button> : null}
        <button type="button" className="awb-chip" onClick={() => setSheet({ n: 'insight' })}>{tr('A contact told me…', 'En kontakt fortalte…')}</button>
      </div></> : null}
    {turns.map((t) => <div key={t.id}>
      <div className="awb-bub me">{t.q}</div>
      {t.busy ? <div className="awb-bub ai" role="status">{tr('Working on it…', 'Arbejder på det…')}</div> : <>
        {t.text ? <div className={'awb-bub ai' + (t.error ? ' er' : '')}>{t.text}</div> : null}
        {t.questions.length ? <div className="awb-bub ai">{t.questions.join('\n')}</div> : null}
        {t.edits.map((x, i) => <DiffCard key={i} edit={x.e} state={x.state}
          onAccept={() => { const u = app.applyEdit(x.e); if (u) patchEdit(t, i, 'done', u); did(tr('Change accepted', 'Ændring godkendt'), u); }}
          onUndo={() => runUndo(x.undo)} onNo={() => patchEdit(t, i, 'no', null)}
          onAnother={() => { patchEdit(t, i, 'no', null); ask(tr('Another version', 'En anden version'), t.prompt + ' Give a different version from this one: "' + x.e.replace + '"', t.doc); }} />)}
        {t.style.map((x, i) => <div className="awb-diff" key={'s' + i}><div className="awb-row"><span className="awb-grow"><h3>{tr('Look', 'Udseende')}</h3><span className="awb-sub">{styleText(x.op)}</span></span>
          {x.state === 'done' ? <button type="button" className="awb-btn g" onClick={() => runUndo(x.undo)}>{tr('Undo', 'Fortryd')}</button>
            : <button type="button" className="awb-btn" onClick={() => { const u = app.applyStyle(x.op); if (u) patchStyle(t, i, 'done', u); did(tr('Look changed', 'Udseende ændret'), u); }}>{tr('Accept', 'Godkend')}</button>}</div></div>)}
      </>}</div>)}
    <End on={turns.length + (busy ? 0.5 : 0)} />
  </div>;

  const docPick = <Seg<Doc> label={tr('Document', 'Dokument')} value={doc} options={[['cv', 'CV'], ['cl', tr('Letter', 'Ansøgning')]]} onPick={(d) => { app.setDoc(d); setTimeout(tick, 60); setTimeout(tick, 300); }} />;
  const empty = <div className="awb-card"><h3>{tr('No document yet', 'Intet dokument endnu')}</h3><p className="awb-sub" style={{ margin: '4px 0 12px' }}>{tr('Start with a job ad. AntCV writes both documents from your profile.', 'Start med et jobopslag. AntCV skriver begge dokumenter ud fra din profil.')}</p><button type="button" className="awb-btn w" onClick={() => setSheet({ n: 'new' })}>{tr('New application', 'Ny ansøgning')}</button></div>;

  const readView = list.length ? <div data-awb-view="read">{list.filter((s) => s.on !== false).map((s) =>
    <button type="button" key={s.id} className={'awb-sec' + (sheet && 'id' in sheet && sheet.id === s.id ? ' sel' : '')} onClick={() => setSheet({ n: 'section', id: s.id })}>
      <h3>{sectionTitle(s)}<Icon n="dots" /></h3><Lines lines={sectionLines(s)} /></button>)}</div> : empty;

  const toggle = (s: Section) => did((s.on === false ? tr('Shown: ', 'Vises: ') : tr('Hidden: ', 'Skjult: ')) + sectionTitle(s), app.saveSection(doc, { ...s, on: s.on === false }));
  const move = (s: Section, dir: -1 | 1) => { const n = neighbour(list, s.id, dir); if (n) did(tr('Moved: ', 'Flyttet: ') + sectionTitle(s), app.swap(doc, s.id, n)); };
  const groups = [...new Set(list.map((s) => s.loc || 'main'))].sort((a, b) => (a === 'sidebar' ? 1 : 0) - (b === 'sidebar' ? 1 : 0));
  const sectionsView = list.length ? <div data-awb-view="sections">{groups.map((g) => <React.Fragment key={g}>
    <div className="awb-h">{g === 'sidebar' ? tr('Side column', 'Sidespalte') : g === 'body' ? tr('Letter', 'Ansøgning') : tr('Main column', 'Hovedspalte')}</div>
    <div className="awb-list">{list.filter((s) => (s.loc || 'main') === g).map((s) => <div className="awb-item" key={s.id} style={{ paddingRight: 4, gap: 2 }}>
      <button type="button" className="awb-grow" style={{ minHeight: 44, paddingRight: 6 }} onClick={() => setSheet({ n: 'section', id: s.id })}><b>{sectionTitle(s)}</b></button>
      <IconBtn n="up" label={tr('Move up: ', 'Flyt op: ') + sectionTitle(s)} disabled={!neighbour(list, s.id, -1)} onClick={() => move(s, -1)} />
      <IconBtn n="down" label={tr('Move down: ', 'Flyt ned: ') + sectionTitle(s)} disabled={!neighbour(list, s.id, 1)} onClick={() => move(s, 1)} />
      <button type="button" role="switch" aria-checked={s.on !== false} aria-label={tr('Show ', 'Vis ') + sectionTitle(s)} className={'awb-sw' + (s.on !== false ? ' on' : '')} onClick={() => toggle(s)}><i /></button>
    </div>)}</div></React.Fragment>)}
    <button type="button" className="awb-btn g w" onClick={() => showClassic('sections')}>{tr('All section tools', 'Alle afsnitsværktøjer')}</button></div> : empty;

  const ringOf = match.covered.length + open.length;
  const matchView = !match.has ? <div className="awb-card"><h3>{tr('No analysis yet', 'Ingen analyse endnu')}</h3><p className="awb-sub" style={{ margin: '4px 0 12px' }}>{tr('AntCV compares your documents with the job ad and lists what is covered and what is open.', 'AntCV sammenligner dine dokumenter med opslaget og viser, hvad der er dækket, og hvad der mangler.')}</p><button type="button" className="awb-btn w" onClick={() => showClassic('analysis')}>{tr('Analyse the ad', 'Analysér opslaget')}</button></div> : <>
    <div className="awb-card"><div className="awb-row">
      {ringOf ? <svg className="awb-ring" viewBox="0 0 74 74" role="img" aria-label={match.covered.length + '/' + ringOf}><circle cx="37" cy="37" r="32" fill="none" stroke="#dbe5e6" strokeWidth="9" /><circle cx="37" cy="37" r="32" fill="none" stroke="#00746e" strokeWidth="9" strokeDasharray={(match.covered.length / ringOf) * 201 + ' 210'} transform="rotate(-90 37 37)" /><text x="37" y="43" textAnchor="middle" fontSize="18" fontWeight="700" fill="#16252f">{match.covered.length}/{ringOf}</text></svg> : null}
      <div className="awb-grow"><h3 style={{ fontSize: 19 }}>{ringOf ? match.covered.length + tr(' strengths, ', ' styrker, ') + open.length + tr(' open', ' åbne') : tr('Analysis', 'Analyse')}</h3>{match.score !== null ? <div className="awb-sub">{tr('Fit score ', 'Match ') + match.score + ' / 100'}</div> : null}</div></div>
      {match.summary ? <p style={{ marginTop: 10, fontSize: 15.5 }}>{match.summary}</p> : null}</div>
    {open.length ? <div className="awb-h">{tr('Open', 'Åbne')}</div> : null}
    {open.map((g) => <div className="awb-card" key={g.name} data-awb-gap="1"><h3>{g.name}</h3>{g.note ? <div className="awb-sub" style={{ marginTop: 3 }}>{g.note}</div> : null}
      <button type="button" className="awb-btn w" style={{ marginTop: 10 }} disabled={busy} onClick={() => ask(tr('Close the gap: ', 'Luk hullet: ') + g.name, gapPrompt(g), 'cv')}><Icon n="spark" />{tr('Look for a fix', 'Find en løsning')}</button>
      <div className="awb-row" style={{ marginTop: 6 }}><button type="button" className="awb-btn g awb-grow" onClick={() => setSheet({ n: 'have', gap: g })}>{tr('I have it', 'Det har jeg')}</button><button type="button" className="awb-btn n awb-grow" onClick={() => setSkipped((x) => x.concat(g.name))}>{tr('Set aside', 'Læg til side')}</button></div></div>)}
    {skipped.length ? <button type="button" className="awb-btn n w" onClick={() => setSkipped([])}>{tr('Show the ones set aside', 'Vis dem, du lagde til side')} ({skipped.length})</button> : null}
    {match.suggestions.length ? <div className="awb-h">{tr('Suggested edits', 'Foreslåede rettelser')}</div> : null}
    {match.suggestions.map((s, i) => <div className="awb-card" key={i}><div className="awb-row"><span className="awb-grow" /><span className="awb-badge">{s.doc === 'cl' ? tr('Letter', 'Ansøgning') : 'CV'}</span></div><p style={{ fontSize: 15.5 }}>{s.preview}</p>{s.why ? <p className="awb-why">{s.why}</p> : null}<button type="button" className="awb-btn g w" disabled={busy} style={{ marginTop: 8 }} onClick={() => ask(tr('Work in this suggestion', 'Indarbejd dette forslag'), suggestionPrompt(s), s.doc)}>{tr('Show before and after', 'Vis før og efter')}</button></div>)}
    {match.covered.length ? <><div className="awb-h">{tr('Covered', 'Dækket')}</div><div className="awb-card">{match.covered.map((g, i) => <div className="awb-row" key={i} style={{ padding: '6px 0', color: '#1d7a46', alignItems: 'flex-start' }}><Icon n="check" /><span style={{ color: '#16252f' }}><b>{g.name}</b>{g.note ? <span className="awb-sub"><br />{g.note}</span> : null}</span></div>)}</div></> : null}
    {match.flags.length ? <><div className="awb-h">{tr('Worth checking in the ad', 'Værd at tjekke i opslaget')}</div><div className="awb-card">{match.flags.map((f, i) => <span className="awb-l li" key={i}>{f}</span>)}</div></> : null}
    <button type="button" className="awb-btn g w" onClick={() => showClassic('analysis')}>{tr('Full analysis', 'Hele analysen')}</button></>;

  if (!live) return null;
  if (intake) return <div className="awb"><div className="awb-hole" style={{ pointerEvents: 'none' }} /><div className="awb-bar" style={{ height: 64, alignItems: 'center', flexWrap: 'nowrap', borderTop: '1px solid #d5dfe2' }}><button type="button" className="awb-btn" onClick={() => { setIntake(false); go('jobs'); }}><Icon n="back" />{tr('Back', 'Tilbage')}</button><span className="awb-sub awb-grow">{tr('Check the ad, then generate.', 'Tjek opslaget, og generér.')}</span></div></div>;

  const places: [Place, string][] = [['jobs', tr('Jobs', 'Job')], ['doc', tr('Document', 'Dokument')], ['match', 'Match'], ['me', tr('Me', 'Mig')]];
  const navBtns = places.map(([p, l]) => <button type="button" key={p} className={place === p ? 'on' : ''} aria-current={place === p ? 'page' : undefined} onClick={() => go(p)}><Icon n={p} />{l}{p === 'match' && open.length ? <span className="awb-dot" aria-label={open.length + tr(' open', ' åbne')}>{open.length}</span> : null}</button>);
  const hint = place === 'match' ? tr('Ask about this job…', 'Spørg om jobbet…') : tr('Ask or tell AntCV…', 'Spørg eller bed AntCV…');
  const askLine = <AskInput hint={hint} busy={busy} onSend={(t) => ask(t)} />;
  const s = sheet && 'id' in sheet ? sec(sheet.id) : null;
  const hasSide = wide && place === 'doc' && !classic;
  const main = place === 'jobs' ? <Jobs role={role} company={company} has={!!list.length} onNew={() => setSheet({ n: 'new' })} onDoc={() => go('doc')} /> : place === 'match' ? matchView : place === 'me' ? <Me /> : shown === 'sections' ? sectionsView : shown === 'assistant' ? chat : readView;

  return <>
    <div className="awb-back" />
    <div className={'awb' + (wide ? ' awb-wide' : '') + (hasSide ? ' has-side' : '')} data-awb-place={place}>
      {wide ? <nav className="awb-rail" aria-label={tr('Places', 'Steder')}>{navBtns}</nav> : null}
      {intro ? <div className="awb-intro" role="note"><span className="awb-grow">{tr('This is the new layout.', 'Dette er den nye visning.')}</span><button type="button" onClick={() => { app.markIntro(); app.setOn(false); }}>{tr('Use classic', 'Brug klassisk')}</button><button type="button" onClick={() => { app.markIntro(); setIntro(false); }}>{tr('Keep it', 'Behold')}</button></div> : null}
      {place === 'doc' || place === 'match' ? <header className="awb-hd">
        {classic ? <IconBtn n="back" label={tr('Back to the Workbench', 'Tilbage til Workbench')} onClick={() => { const a = classic === 'analysis'; setClassic(null); app.classicPanel(2); if (a) setPlace('match'); }} /> : null}
        <div className="awb-grow"><h2>{classic === 'sections' ? tr('All section tools', 'Alle afsnitsværktøjer') : classic === 'analysis' ? tr('Full analysis', 'Hele analysen') : role}</h2><small>{company || 'AntCV'}</small></div>
        <IconBtn n="undo" label={tr('Undo last change', 'Fortryd seneste ændring')} onClick={() => runUndo()} />
        <IconBtn n="share" label={tr('Export', 'Eksportér')} onClick={() => setSheet({ n: 'export' })} />
        <IconBtn n="dots" label={tr('More', 'Mere')} onClick={() => setSheet({ n: 'more' })} /></header>
        : <header className="awb-hd"><div className="awb-grow"><h2>{place === 'jobs' ? tr('Jobs', 'Job') : tr('Me', 'Mig')}</h2></div></header>}
      {place === 'doc' && !classic ? <div className="awb-bar" style={wide ? { borderBottom: '1px solid #d5dfe2' } : undefined}>
        {docPick}
        {wide ? <Seg<'page' | 'read'> label={tr('View', 'Visning')} value={centre} options={[['page', tr('Page', 'Side')], ['read', tr('Read', 'Læs')]]} onPick={setCentre} />
          : <Seg<View> label={tr('View', 'Visning')} value={view} options={[['read', tr('Read', 'Læs')], ['page', tr('Page', 'Side')], ['sections', tr('Sections', 'Afsnit')], ['assistant', tr('Assistant', 'Assistent')]]} onPick={setView} />}</div> : null}
      {pageOn || classicOn ? <div className={'awb-hole' + (split && !classic ? ' split' : '')} ref={hole}>{pageOn && !split ? <div className="awb-zoom"><button type="button" className="awb-ic" style={{ textAlign: 'center' }} aria-label={tr('Zoom out', 'Zoom ud')} onClick={() => { app.zoom('−'); setTimeout(tick, 60); }}>−</button>{app.zoomLabel()}<button type="button" className="awb-ic" style={{ textAlign: 'center' }} aria-label={tr('Zoom in', 'Zoom ind')} onClick={() => { app.zoom('+'); setTimeout(tick, 60); }}>+</button></div> : null}</div> : null}
      {(pageOn && !split) || classicOn ? null : <main className="awb-main" key={place + shown}><div>{main}</div></main>}
      {hasSide ? null : <div className="awb-foot" style={{ visibility: sheet ? 'hidden' : undefined }}>{(place === 'doc' || place === 'match') && !classic ? askLine : null}{wide ? null : <nav className="awb-tabs" aria-label={tr('Places', 'Steder')}>{navBtns}</nav>}</div>}
      {hasSide ? <aside className="awb-side"><div className="awb-bar"><Seg<'sections' | 'assistant'> label={tr('Side panel', 'Sidepanel')} value={side} options={[['sections', tr('Sections', 'Afsnit')], ['assistant', tr('Assistant', 'Assistent')]]} onPick={setView} /></div><div className="awb-main" key={side}>{side === 'assistant' ? chat : sectionsView}</div>{askLine}</aside> : null}
      {sheet ? <>
        {sheet.n === 'section' && s ? <Sheet title={sectionTitle(s)} onClose={() => setSheet(null)}>
          <div className="awb-grid">
            <Act n="edit" t={tr('Edit text', 'Ret tekst')} on={() => setSheet({ n: 'edit', id: s.id })} />
            <Act n="spark" t={tr('Strengthen', 'Gør stærkere')} off={busy} on={() => ask(tr('Strengthen: ', 'Gør stærkere: ') + sectionTitle(s), sectionPrompt('strengthen', s))} />
            <Act n="short" t={tr('Shorten', 'Forkort')} off={busy} on={() => ask(tr('Shorten: ', 'Forkort: ') + sectionTitle(s), sectionPrompt('shorten', s))} />
            <Act n="match" t={tr('Match the ad', 'Tilpas til opslaget')} off={busy} on={() => ask(tr('Match the ad: ', 'Tilpas til opslaget: ') + sectionTitle(s), sectionPrompt('match', s))} />
            <Act n="up" t={tr('Move up', 'Flyt op')} off={!neighbour(list, s.id, -1)} on={() => { move(s, -1); setSheet(null); }} />
            <Act n="down" t={tr('Move down', 'Flyt ned')} off={!neighbour(list, s.id, 1)} on={() => { move(s, 1); setSheet(null); }} /></div>
          <AskInput hint={tr('Or say what to change…', 'Eller sig, hvad der skal ændres…')} busy={busy} onSend={(t) => ask(t, 'Only change section [' + s.id + '] (' + sectionTitle(s) + '). ' + t)} />
          <div className="awb-row" style={{ justifyContent: 'center' }}><button type="button" className="awb-btn n" onClick={() => { toggle(s); setSheet(null); }}>{s.on === false ? tr('Show it', 'Vis det') : tr('Hide it', 'Skjul det')}</button><button type="button" className="awb-btn n" onClick={() => showClassic('sections')}>{tr('All tools', 'Alle værktøjer')}</button></div></Sheet> : null}
        {sheet.n === 'edit' && s ? <EditSheet s={s} onClose={() => setSheet(null)} onSave={(n) => { did(tr('Saved: ', 'Gemt: ') + sectionTitle(s), app.saveSection(doc, n)); setSheet(null); }} /> : null}
        {sheet.n === 'ask' ? <Sheet title={tr('Ask AntCV', 'Spørg AntCV')} sub={tr('You accept every change', 'Du godkender hver ændring')} onClose={() => setSheet(null)}>{chat}<AskInput hint={tr('Ask or tell AntCV…', 'Spørg eller bed AntCV…')} busy={busy} onSend={(t) => ask(t)} /></Sheet> : null}
        {sheet.n === 'export' ? <ExportSheet doc={doc} open={open.length} onClose={() => setSheet(null)} onMatch={() => go('match')} onRun={(d, k) => { setSheet(null); setToast({ text: tr('Preparing the file…', 'Forbereder filen…') }); void app.exportDoc(d, k).then((ok) => { tick(); if (!ok) setToast({ text: tr('The export could not start. Open the document first.', 'Eksporten kunne ikke starte. Åbn dokumentet først.') }); }); }} /> : null}
        {sheet.n === 'more' ? <Sheet title={role} sub={company} onClose={() => setSheet(null)}><div className="awb-list">
          <Item n="undo" t={tr('Undo last change', 'Fortryd seneste ændring')} d={undos.current.length ? undos.current[undos.current.length - 1].label : ''} on={() => { setSheet(null); runUndo(); }} />
          <Item n="lang" t={tr('Language and tone', 'Sprog og tone')} d={tr('For this document', 'For dette dokument')} on={() => { setSheet(null); app.settings('standard', 'personal'); }} />
          <Item n="paint" t={tr('Look', 'Udseende')} d={tr('Style package, colours, fonts', 'Stilpakke, farver, skrifter')} on={() => { setSheet(null); app.settings('standard', 'layout'); }} />
          <Item n="list" t={tr('All section tools', 'Alle afsnitsværktøjer')} d={tr('Alignment, page breaks, row formats', 'Justering, sideskift, rækkeformater')} on={() => showClassic('sections')} />
          <Item n="jobs" t={tr('Saved applications', 'Gemte ansøgninger')} d={tr('Open or restore an earlier one', 'Åbn eller gendan en tidligere')} on={() => { setSheet(null); app.settings('advanced', 'apps'); }} />
          <Item n="back" t={tr('Classic layout', 'Klassisk visning')} d={tr('You can come back from Settings', 'Du kan vende tilbage fra Indstillinger')} on={() => app.setOn(false)} /></div></Sheet> : null}
        {sheet.n === 'new' ? <NewSheet onClose={() => setSheet(null)} onGive={(ad) => { setSheet(null); setClassic(null); setIntake(true); void app.giveAd(ad).then((ok) => { if (!ok) setToast({ text: tr('Add the ad on this screen.', 'Tilføj opslaget på denne skærm.') }); }); }} /> : null}
        {sheet.n === 'have' ? <TextSheet title={sheet.gap.name} sub={tr('Write what is true. Only this goes in.', 'Skriv, hvad der er sandt. Kun det kommer med.')} ph={tr('For example: certificate from 2021, issued by…', 'For eksempel: certifikat fra 2021, udstedt af…')} btn={tr('Show before and after', 'Vis før og efter')} onClose={() => setSheet(null)} onGo={(t) => ask(sheet.gap.name + ': ' + t, havePrompt(sheet.gap, t), 'cv')} /> : null}
        {sheet.n === 'insight' ? <TextSheet title={tr('A contact told me', 'En kontakt fortalte mig')} sub={tr('AntCV checks it against your profile and suggests edits to both documents. It is saved with this application.', 'AntCV tjekker det mod din profil og foreslår rettelser i begge dokumenter. Det gemmes med ansøgningen.')} ph={tr('Paste or write what they said', 'Indsæt eller skriv, hvad de sagde')} name={tr('Who said it', 'Hvem sagde det')} btn={tr('Use it', 'Brug det')} onClose={() => setSheet(null)} onGo={(t, who) => ask((who ? who + ': ' : '') + t, t, doc, () => app.askInsight(t, who))} /> : null}
      </> : null}
      {toast && !sheet ? <div className="awb-toast" role="status"><span className="awb-grow">{toast.text}</span>{toast.undo ? <button type="button" onClick={() => runUndo(toast.undo)}>{tr('Undo', 'Fortryd')}</button> : <button type="button" onClick={() => setToast(null)}>OK</button>}</div> : null}
    </div></>;
}

const End = ({ on }: { on: number }) => { const r = React.useRef<HTMLDivElement>(null); React.useEffect(() => { if (on) r.current?.scrollIntoView({ block: 'end' }); }, [on]); return <div ref={r} />; };
const Act = ({ n, t, on, off }: { n: string; t: string; on: () => void; off?: boolean }) => <button type="button" className="awb-act" disabled={off} onClick={on}><Icon n={n} />{t}</button>;
export const Item = ({ n, t, d, on }: { n: string; t: string; d?: string; on: () => void }) => <button type="button" className="awb-item" onClick={on}><Icon n={n} /><span className="awb-grow"><b>{t}</b>{d ? <small>{d}</small> : null}</span><Icon n="next" /></button>;

function EditSheet({ s, onSave, onClose }: { s: Section; onSave: (n: Section) => void; onClose: () => void }) {
  const fields = React.useMemo(() => textFields(s), []);
  const [vals, set] = React.useState(() => fields.map((f) => f.value));
  return <Sheet title={tr('Edit: ', 'Ret: ') + sectionTitle(s)} sub={fields.some((f) => f.listPath) ? tr('Empty a bullet to remove it', 'Tøm et punkt for at fjerne det') : ''} onClose={onClose}>
    {fields.map((f, i) => <React.Fragment key={i}>{f.path[0] === 'title' && f.path.length === 1 ? <div className="awb-h">{tr('Heading', 'Overskrift')}</div> : i && fields[i - 1].path[0] === 'title' ? <div className="awb-h">{tr('Text', 'Tekst')}</div> : null}<textarea className="awb-t" aria-label={tr('Text ', 'Tekst ') + (i + 1)} rows={Math.min(8, Math.max(1, Math.ceil(vals[i].length / 38)))} value={vals[i]} onChange={(e) => set((v) => v.map((x, j) => (j === i ? e.target.value : x)))} /></React.Fragment>)}
    <div className="awb-row" style={{ position: 'sticky', bottom: -18, background: '#fff', padding: '8px 0 12px' }}><button type="button" className="awb-btn awb-grow" disabled={vals.every((v, i) => v === fields[i].value)} onClick={() => onSave(applyFields(s, fields, vals))}>{tr('Save', 'Gem')}</button><button type="button" className="awb-btn n" onClick={onClose}>{tr('Cancel', 'Annullér')}</button></div></Sheet>;
}

function ExportSheet({ doc, open, onClose, onRun, onMatch }: { doc: Doc; open: number; onClose: () => void; onRun: (d: Doc, k: 'pdf' | 'docx') => void; onMatch: () => void }) {
  const [d, set] = React.useState<Doc>(doc);
  return <Sheet title={tr('Export', 'Eksportér')} onClose={onClose}>
    <Seg<Doc> label={tr('Document', 'Dokument')} value={d} options={[['cv', 'CV'], ['cl', tr('Letter', 'Ansøgning')]]} onPick={set} />
    {open ? <div className="awb-list" style={{ marginTop: 12 }}><Item n="match" t={open + tr(open === 1 ? ' open point' : ' open points', open === 1 ? ' åbent punkt' : ' åbne punkter')} d={tr('You can still export', 'Du kan stadig eksportere')} on={onMatch} /></div> : null}
    <div className="awb-grid"><button type="button" className="awb-btn" onClick={() => onRun(d, 'pdf')}>PDF</button><button type="button" className="awb-btn g" onClick={() => onRun(d, 'docx')}>Word</button></div></Sheet>;
}

function TextSheet({ title, sub, ph, btn, name, onGo, onClose }: { title: string; sub: string; ph: string; btn: string; name?: string; onGo: (t: string, who: string) => void; onClose: () => void }) {
  const [t, set] = React.useState(''), [who, setWho] = React.useState('');
  return <Sheet title={title} sub={sub} onClose={onClose}>{name ? <input className="awb-t" placeholder={name} aria-label={name} value={who} onChange={(e) => setWho(e.target.value)} /> : null}
    <textarea className="awb-t" rows={4} placeholder={ph} aria-label={title} value={t} onChange={(e) => set(e.target.value)} /><button type="button" className="awb-btn w" disabled={!t.trim()} onClick={() => onGo(t.trim(), who.trim())}>{btn}</button></Sheet>;
}

function NewSheet({ onGive, onClose }: { onGive: (ad: { link?: string; text?: string; file?: File }) => void; onClose: () => void }) {
  const [t, set] = React.useState('');
  const file = React.useRef<HTMLInputElement>(null), cam = React.useRef<HTMLInputElement>(null);
  const pick = (e: React.ChangeEvent<HTMLInputElement>) => { const f = e.target.files && e.target.files[0]; if (f) onGive({ file: f }); };
  const link = isLink(t);
  return <Sheet title={tr('New application', 'Ny ansøgning')} sub={tr('Add the job ad', 'Tilføj jobopslaget')} onClose={onClose}>
    <textarea className="awb-t" rows={4} placeholder={tr('Paste a link or the whole ad', 'Indsæt et link eller hele opslaget')} aria-label={tr('Job ad link or text', 'Link til eller tekst fra jobopslag')} value={t} onChange={(e) => set(e.target.value)} />
    <button type="button" className="awb-btn w" disabled={!link && t.trim().length < 80} onClick={() => onGive(link ? { link: t.trim() } : { text: t.trim() })}>{tr('Read the ad', 'Læs opslaget')}</button>
    <div className="awb-grid"><Act n="doc" t={tr('Open a file', 'Åbn en fil')} on={() => file.current?.click()} /><Act n="cam" t={tr('Photo of the ad', 'Foto af opslaget')} on={() => cam.current?.click()} /></div>
    <input ref={file} type="file" hidden accept=".pdf,.doc,.docx,.txt" onChange={pick} /><input ref={cam} type="file" hidden accept="image/*" capture="environment" onChange={pick} /></Sheet>;
}
