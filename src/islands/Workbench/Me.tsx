import * as React from 'react';
import { read, setOn, settings, tr } from './bridge';
import { Icon } from './ui';
import { Item } from './Workbench';

type S = [icon: string, en: string, da: string, enSub: string, daSub: string, tier: 'standard' | 'advanced', tab: string, words: string];
// Each row opens the settings tab that owns it. `words` feeds the search only.
export const SETTINGS: [string, string, S[]][] = [
  ['You', 'Dig', [
    ['me', 'Profile and photo', 'Profil og foto', 'Import, review and edit your data', 'Importér, gennemse og ret dine data', 'standard', 'personal', 'name email phone address cv import linkedin navn telefon adresse'],
    ['jobs', 'Job search targets', 'Jobmål', 'Roles, industries, salary', 'Roller, brancher, løn', 'standard', 'personal', 'target envelope location commute løn'],
    ['lang', 'Language and tone', 'Sprog og tone', 'Writing style, tense, spelling', 'Skrivestil, tid, stavning', 'standard', 'personal', 'british american english danish dansk engelsk style voice'],
    ['hide', 'Words to avoid', 'Ord at undgå', 'Banned words and phrases', 'Forbudte ord og vendinger', 'advanced', 'styles', 'banned list kernel']]],
  ['Look', 'Udseende', [
    ['paint', 'Style and colours', 'Stil og farver', 'Style package, sidebar, fonts', 'Stilpakke, sidespalte, skrifter', 'standard', 'layout', 'theme palette font size copenhagen header brand'],
    ['list', 'Sections and length', 'Afsnit og længde', 'Formats, page targets, letter parts', 'Formater, sidetal, brevets dele', 'standard', 'layout', 'pages margin export two pages']]],
  ['AI and account', 'AI og konto', [
    ['spark', 'AI models', 'AI-modeller', 'Which model does what', 'Hvilken model gør hvad', 'advanced', 'routing', 'claude gpt mistral gemini speed cost routing worker url'],
    ['key', 'API keys', 'API-nøgler', 'Use your own accounts', 'Brug dine egne konti', 'advanced', 'keys', 'byok anthropic openai token key'],
    ['jobs', 'Saved applications', 'Gemte ansøgninger', 'Open or restore an earlier one', 'Åbn eller gendan en tidligere', 'advanced', 'apps', 'history versions restore historik'],
    ['cloud', 'Sync and backup', 'Synkronisering og backup', 'Cloud copy, export password', 'Kopi i skyen, adgangskode til eksport', 'advanced', 'sync', 'cloud password drive save gem'],
    ['lock', 'Privacy and sign-in', 'Privatliv og login', 'What is kept, delete account', 'Hvad gemmes, slet konto', 'standard', 'account', 'gdpr delete logout email slet log ud'],
    ['bug', 'Debug log', 'Fejllog', 'For reporting a fault', 'Til fejlmelding', 'advanced', 'debug', 'error log support']]],
];

export function Me() {
  const [q, set] = React.useState('');
  const w = q.trim().toLowerCase();
  const pi = read<any>('personalInfo', {}) || {};
  const groups = SETTINGS.map(([en, da, l]) => [tr(en, da), l.filter((s) => s.join(' ').toLowerCase().includes(w))] as [string, S[]]).filter((g) => g[1].length);
  const name = String(pi.name || pi.fullName || '').trim();
  return <div data-awb-view="me">
    {name ? <p style={{ margin: '0 4px 12px', fontWeight: 700, fontSize: 18 }}>{name}</p> : null}
    <label className="awb-in"><Icon n="search" /><input value={q} onChange={(e) => set(e.target.value)} placeholder={tr('Find a setting', 'Find en indstilling')} aria-label={tr('Find a setting', 'Find en indstilling')} /></label>
    {groups.map(([g, l]) => <React.Fragment key={g}><div className="awb-h">{g}</div><div className="awb-list">{l.map((s) => <Item key={s[1]} n={s[0]} t={tr(s[1], s[2])} d={tr(s[3], s[4])} on={() => settings(s[5], s[6])} />)}</div></React.Fragment>)}
    {!groups.length ? <div className="awb-card"><h3>{tr('No setting with that name', 'Ingen indstilling med det navn')}</h3><p className="awb-sub">{tr('Try another word, such as colour, language or key.', 'Prøv et andet ord, f.eks. farve, sprog eller nøgle.')}</p></div> : null}
    {!w ? <button type="button" className="awb-btn g w" style={{ marginTop: 8 }} onClick={() => setOn(false)}>{tr('Switch to the classic layout', 'Skift til klassisk visning')}</button> : null}
  </div>;
}
