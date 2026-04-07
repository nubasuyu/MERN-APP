import React from 'react';
import ReactDOM from 'react-dom/client';
//import './index.css';  // Optional: create this file or remove the import
import App from './App';

// Optional: Register service worker (CRA default, can be removed)
// import reportWebVitals from './reportWebVitals';

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);

// Optional: Performance monitoring (remove if not using)
// reportWebVitals(console.log);