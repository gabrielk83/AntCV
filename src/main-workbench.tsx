// AntCV React islands entry point: WORKBENCH bundle (WORKBENCH-001).
// Built by vite.workbench.config.ts into pwa/antcv-workbench.js, apart from the core
// bundle so the core's first-paint budget is not spent on a layout that is opt-in.
import { mountWorkbench } from './islands/Workbench/mount';

if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', mountWorkbench, { once: true });
else mountWorkbench();
