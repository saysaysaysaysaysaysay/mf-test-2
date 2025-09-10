import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import '@ff/ui-kit/lib/styles/styles.css';

import { App } from '@app/components/App';

import './index.css';

// TODO: Проверить каждый файл в шаблоне на: ... (описать критерии проверки)

const root = document.getElementById('root');

if (!root) {
  throw new Error('<div id="root"></div> not found in index.html.');
}

createRoot(root).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
