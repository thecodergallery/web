import { StrictMode } from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import App from './App';
import { loadCourse } from '@/lib/learn';
import './index.css';
import './system.css';
import './pages/inner.css';
import './pages/company.css';
import './gallery.css';

const root = document.getElementById('root')!;
const app = (
  <StrictMode>
    <BrowserRouter future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
      <App />
    </BrowserRouter>
  </StrictMode>
);

// Pages are pre-rendered without query strings; with one (filters, shared playground code)
// the page can differ from the static HTML, so it is rendered fresh instead of hydrated.
const here = location.pathname.replace(/\/+$/, '') || '/';
const prerendered = root.hasChildNodes() && !location.search && root.dataset.path === here;

async function start() {
  if (!prerendered) {
    root.textContent = '';
    createRoot(root).render(app);
    return;
  }
  // A lesson page needs its course text before hydrating, or it would hydrate a loading state.
  const m = location.pathname.match(/^\/learn\/([^/]+)\/[^/]+/);
  if (m) await loadCourse(m[1]);
  hydrateRoot(root, app);
}
start();
