import * as React from 'react';
import type { Row, TrackerDoc } from '../JobTracker/api';
import { claimTabAppId, getDoc, setActive } from '../JobTracker/api';
import { passesTierFilter, visBucket } from '../JobTracker/rowVisibility';
import { followUpState, localDay } from '../JobTracker/outcomes';
import { jobTracker, tr } from './bridge';
import { Icon } from './ui';

// The tier filter is the Job List's own (same session key, same defaults): every tier
// on except Archive, kept for this session, back to the default at the next start.
const FILTER = 'antcv:jobtracker:legendFilter';
const BANDS: [string, string, string][] = [['DDEBF7', 'T1', 'T1'], ['E2EFDA', 'T2', 'T2'], ['FCE4D6', 'T3', 'T3'], ['FFF2CC', 'P', 'In progress'], ['D9D9D9', 'X', 'Archive']];
const KEYS = BANDS.map((b) => b[0]);
function loadFilter(): any {
  const d = { bands: KEYS.slice(0, 4), top5Only: false, jdOnly: false, queuedOnly: false, showRejected: false };
  try { const p = JSON.parse(sessionStorage.getItem(FILTER) || ''); return p && Array.isArray(p.bands) ? { ...d, ...p } : d; } catch { return d; }
}
let cache: TrackerDoc | null = null;

export function Jobs({ role, company, has, onNew, onDoc }: { role: string; company: string; has: boolean; onNew: () => void; onDoc: () => void }) {
  const [doc, setDoc] = React.useState<TrackerDoc | null>(cache);
  const [err, setErr] = React.useState('');
  const [f, setF] = React.useState(loadFilter);
  const [n, setN] = React.useState(20);
  const [opening, setOpening] = React.useState('');
  const load = React.useCallback(() => { setErr(''); getDoc().then((s) => { cache = s.doc || { rows: [] }; setDoc(cache); }).catch((e) => setErr(String((e && e.message) || e))); }, []);
  React.useEffect(load, [load]);
  const save = (x: any) => { setF(x); try { sessionStorage.setItem(FILTER, JSON.stringify(x)); } catch { /* */ } };
  const rows = ((doc && doc.rows) || []).filter((r) => passesTierFilter(r, f.bands, f.showRejected, KEYS) && (!f.jdOnly || !!(doc!.jd || {})[r[11]]));
  const open = async (r: Row) => {
    const uk = r[11], id = doc?.artifacts?.[uk]?.application_id;
    if (!id) { jobTracker(); return; }
    setOpening(uk);
    try {
      await setActive(id); claimTabAppId(id);
      try { const jd = (doc?.jd || {})[uk]; if (jd) localStorage.setItem('antcv:lastJdText', jd); sessionStorage.setItem('antcv:ui:workbench:go', 'doc'); } catch { /* */ }
      location.reload();
    } catch (e) { setOpening(''); setErr(String(((e as Error) && (e as Error).message) || e)); }
  };
  const line = (r: Row): [string, boolean] => {
    const uk = r[11], fu = followUpState((doc!.followups || {})[uk], r[8], localDay());
    if (fu && fu.due) return [tr('Follow up now', 'Følg op nu') + (fu.since ? ' · ' + tr('last contact ', 'sidste kontakt ') + fu.since : ''), true];
    if (doc!.artifacts?.[uk]?.application_id) return [(r[8] ? r[8] + ' · ' : '') + tr('application saved', 'ansøgning gemt'), false];
    return [r[8] || ((doc!.jd || {})[uk] ? tr('Job ad saved', 'Opslag gemt') : tr('No ad text yet', 'Ingen opslagstekst endnu')), false];
  };
  return <div data-awb-view="jobs">
    <div className="awb-card" style={{ background: '#14344a', border: 0, color: '#fff' }}><div className="awb-row"><div className="awb-grow"><h3 style={{ fontSize: 19 }}>{tr('New application', 'Ny ansøgning')}</h3><div style={{ color: '#bcd3dc', fontSize: 15, marginTop: 2 }}>{tr('Link, text, file or photo of the ad', 'Link, tekst, fil eller foto af opslaget')}</div></div><button type="button" className="awb-btn aq" onClick={onNew}>{tr('Start', 'Start')}</button></div></div>
    {has ? <><div className="awb-h">{tr('Open now', 'Åben nu')}</div><button type="button" className="awb-card" onClick={onDoc}><div className="awb-row"><div className="awb-grow"><h3>{role}</h3><div className="awb-sub">{company}</div></div><Icon n="next" /></div></button></> : null}
    <div className="awb-h">{tr('Job list', 'Jobliste')}{doc ? ' · ' + rows.length + tr(' of ', ' af ') + doc.rows.length : ''}</div>
    <div className="awb-chips">{BANDS.map(([b, , l]) => { const on = f.bands.includes(b); return <button type="button" key={b} className={'awb-chip' + (on ? ' on' : '')} aria-pressed={on} onClick={() => save({ ...f, bands: on ? f.bands.filter((x: string) => x !== b) : f.bands.concat(b) })}>{on ? '✓ ' : ''}{l === 'In progress' ? tr(l, 'I gang') : l === 'Archive' ? tr(l, 'Arkiv') : l}</button>; })}
      <button type="button" className={'awb-chip' + (f.jdOnly ? ' on' : '')} aria-pressed={!!f.jdOnly} onClick={() => save({ ...f, jdOnly: !f.jdOnly })}>{f.jdOnly ? '✓ ' : ''}{tr('Ad saved', 'Opslag gemt')}</button></div>
    {err ? <div className="awb-card"><h3>{tr('The job list did not load', 'Joblisten blev ikke indlæst')}</h3><p className="awb-sub">{err}</p><button type="button" className="awb-btn g w" style={{ marginTop: 10 }} onClick={load}>{tr('Try again', 'Prøv igen')}</button></div> : null}
    {!doc && !err ? <p className="awb-sub" role="status">{tr('Loading the job list…', 'Indlæser joblisten…')}</p> : null}
    {doc && !rows.length ? <p className="awb-sub" style={{ margin: '0 4px 14px' }}>{doc.rows.length ? tr('Nothing matches these filters.', 'Intet passer til filtrene.') : tr('No jobs saved yet.', 'Ingen job gemt endnu.')}</p> : null}
    {doc ? rows.slice(0, n).map((r, i) => {
      const b = visBucket(r), t = b === 'progress' ? 'P' : b ? 'X' : (BANDS.find((x) => x[0] === String(r[12]).toUpperCase()) || ['', 'X', ''])[1], [txt, hot] = line(r);
      return <button type="button" className="awb-card" key={r[11] || i} data-awb-job={r[11]} disabled={!!opening} onClick={() => void open(r)}><div className="awb-row"><span className={'awb-tier ' + t}>{t === 'P' ? '★' : t === 'X' ? '–' : t}</span><div className="awb-grow"><h3>{r[2] || r[1]}</h3><div className="awb-sub">{[r[1], r[3]].filter(Boolean).join(' · ')}</div><div className="awb-sub" style={{ color: hot ? '#8c2710' : '#03544f', fontWeight: 600 }}>{opening === r[11] ? tr('Opening…', 'Åbner…') : txt}</div></div><Icon n="next" /></div></button>;
    }) : null}
    {rows.length > n ? <button type="button" className="awb-btn g w" style={{ marginBottom: 8 }} onClick={() => setN(n + 40)}>{tr('Show more', 'Vis flere')} ({rows.length - n})</button> : null}
    <button type="button" className="awb-btn g w" onClick={jobTracker}>{tr('Full job tracker', 'Hele joboversigten')}</button>
  </div>;
}
