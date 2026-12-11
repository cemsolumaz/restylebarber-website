import React from 'react';
import ReactDOM from 'react-dom/client';
import { App } from './App';
import './styles/main.css';

const rootEl = document.getElementById('root')!;
const hasPrerenderedContent =
  rootEl.childElementCount > 0 && !rootEl.innerHTML.includes('<!--APP_HTML-->');

if (hasPrerenderedContent) {
  ReactDOM.hydrateRoot(
    rootEl,
    <React.StrictMode>
      <App />
    </React.StrictMode>
  );
} else {
  ReactDOM.createRoot(rootEl).render(
    <React.StrictMode>
      <App />
    </React.StrictMode>
  );
}
