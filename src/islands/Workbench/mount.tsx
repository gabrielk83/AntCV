// WORKBENCH-001: switch, entry points and mount. On by default; the classic layout
// stays one tap away (first-run bar, More, Me, Settings). `?ui=workbench` and `?ui=classic` set it too.
import * as React from 'react';
import { createRoot } from 'react-dom/client';
import type { Root } from 'react-dom/client';
import { findDoneButton, findSettingsRoot } from '../../lib/settings-dom';
import { isAuthed } from '../JobTracker/api';
import { isOn, setOn, tr } from './bridge';
import { CSS, PAGE_CSS } from './styles';
import { Workbench } from './Workbench';

class Guard extends React.Component<{ children: React.ReactNode }, { bad: boolean }> {
  state = { bad: false };
  static getDerivedStateFromError() { return { bad: true }; }
  // A crash must leave a usable app: fall back to the classic layout for this page view.
  componentDidCatch(e: unknown) { console.error('[workbench] stopped, classic layout restored', e); }
  render() { return this.state.bad ? null : this.props.children; }
}

let root: Root | null = null, host: HTMLElement | null = null;
function sync(): void {
  const want = isOn() && isAuthed();
  if (want && !root) {
    host = document.createElement('div'); host.id = 'antcv-workbench'; host.className = 'no-print'; document.body.appendChild(host);
    // A shadow root, because a dozen classic sidecars scan the page for section titles and add
    // their own row buttons beside them. They must not reach into the Workbench.
    const shadow = host.attachShadow({ mode: 'open' }), st = document.createElement('style'), box = document.createElement('div');
    st.textContent = CSS; shadow.append(st, box);
    root = createRoot(box); root.render(<Guard><Workbench /></Guard>);
  } else if (!want && root) { root.unmount(); host?.remove(); root = null; host = null; }
  entries();
}

const ENTRY = 'data-awb-entry';
function entry(where: string, parent: Element | null | undefined, before: Element | null): void {
  const old = document.querySelector('[' + ENTRY + '="' + where + '"]');
  if (!parent || (isOn() && where === 'menu')) { old?.remove(); return; }
  const text = isOn() ? tr('Switch to the classic layout', 'Skift til klassisk visning') : tr('Switch to the Workbench layout', 'Skift til Workbench-visningen');
  if (old && old.parentElement === parent) { if (old.textContent !== text) old.textContent = text; return; }
  old?.remove();
  const b = document.createElement('button');
  b.type = 'button'; b.className = 'awb-entry'; b.setAttribute(ENTRY, where); b.textContent = text;
  parent.insertBefore(b, before);
}
function entries(): void {
  const job = document.getElementById('antcv-job-tracker-btn');
  entry('menu', isAuthed() ? job?.parentElement : null, job);
  const s = findSettingsRoot(), done = s ? findDoneButton(s) : null;
  entry('settings', done?.parentElement?.parentElement, done?.parentElement || null);
}

let booted = false;
export function mountWorkbench(): void {
  if (booted) return;
  booted = true;
  const st = document.createElement('style'); st.id = 'antcv-workbench-css'; st.textContent = PAGE_CSS; document.head.appendChild(st);
  const ask = new URLSearchParams(location.search).get('ui');
  if (ask === 'workbench') setOn(true); else if (ask === 'classic') setOn(false);
  (window as any).AntcvWorkbench = { on: () => setOn(true), off: () => setOn(false), isOn };
  window.addEventListener('antcv:workbench-switch', sync);
  window.addEventListener('antcv:auth-changed', sync);
  // Delegated, so a re-created button keeps working (BTN-DEAD-CLONE-001).
  document.addEventListener('click', (e) => {
    const b = (e.target as HTMLElement | null)?.closest?.('[' + ENTRY + ']');
    if (!b) return;
    const on = !isOn(), inSettings = b.getAttribute(ENTRY) === 'settings';
    if (inSettings) { const s = findSettingsRoot(); (s && (findDoneButton(s) as HTMLElement | null))?.click(); }
    setOn(on);
  });
  sync();
  setInterval(sync, 1000);
}
