import { createRoot } from 'react-dom/client';
import './base.css';
import Template from 'preview-template';

// Only accept the controls shown in the gallery. Keep the hash for in-page links.
const params = new URLSearchParams(window.location.search);
const theme = params.get('theme');
const accent = params.get('accent');

createRoot(document.getElementById('root')).render(
  <Template
    brand={params.get('brand') ?? undefined}
    theme={theme === 'light' || theme === 'dark' ? theme : undefined}
    accent={/^#[0-9a-f]{6}$/i.test(accent) ? accent : undefined}
  />,
);
