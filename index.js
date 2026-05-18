import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import App from './App';
import { BrowserRouter as Router } from 'react-router-dom';
import reportWebVitals from './reportWebVitals';

// Global fetch wrapper: catch network errors and return a safe fake response
if (typeof window !== 'undefined' && window.fetch) {
  const _origFetch = window.fetch.bind(window);
  window.fetch = async (...args) => {
    try {
      return await _origFetch(...args);
    } catch (e) {
      // Log once for debugging
      // Return a Response-like object that existing parseResponse can handle
      console.error('Global fetch failed for', args[0], e && e.message ? e.message : e);
      return {
        ok: false,
        status: 0,
        statusText: e && e.message ? e.message : 'Network error',
        headers: { get: () => '' },
        text: async () => '',
        json: async () => { throw new Error('Network error'); }
      };
    }
  };
}

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <Router>
      <App />
    </Router>
  </React.StrictMode>
);

// If you want to start measuring performance in your app, pass a function
// to log results (for example: reportWebVitals(console.log))
// or send to an analytics endpoint. Learn more: https://bit.ly/CRA-vitals
reportWebVitals();
