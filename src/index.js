import React from 'react';
import ReactDOM from 'react-dom/client';
// Use your global styles:
import './styles/App.css';
import AppWrapper from './App'; // Use AppWrapper which seeds the store and routing

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <AppWrapper /> // StrictMode optional, but not needed here
);

// Remove or comment out reportWebVitals if not using it
// import reportWebVitals from './reportWebVitals';
// reportWebVitals();
