// Entry module. Each feature looks for its own markup and does nothing if it's absent.
import { initNav } from './modules/nav.js';
import { initTabs } from './modules/tabs.js';
import { initDialogs } from './modules/dialog.js';
import { initCarousels } from './modules/carousel.js';
import { initDemoForms } from './modules/demo-form.js';

initNav();
initTabs();
initDialogs();
initCarousels();
initDemoForms();
