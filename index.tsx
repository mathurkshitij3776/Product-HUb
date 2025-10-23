

import React from 'react';
import ReactDOM from 'react-dom/client';
// FIX: The error "is not a module" typically happens when the target file is empty or malformed.
// With App.tsx now having valid content, this import should work. Adding .tsx extension for clarity if needed by the build setup.
import App from './App';

const rootElement = document.getElementById('root');
if (!rootElement) {
  throw new Error("Could not find root element to mount to");
}

const root = ReactDOM.createRoot(rootElement);
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);