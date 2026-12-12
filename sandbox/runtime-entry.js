// Bundled into public/sandbox/runtime.js: gives the playground iframe React without a CDN.
import * as React from 'react';
import * as ReactDOMClient from 'react-dom/client';
window.React = React;
window.ReactDOMClient = ReactDOMClient;
