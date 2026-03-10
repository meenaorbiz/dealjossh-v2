import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.jsx'
import './index.css' 
// 🌍 Initialize the Multi-Language Engine (i18n)
import './i18n' 

/**
 * DealJosh Frontend Entry Point
 * ----------------------------
 * This file boots up the React engine and injects our
 * Global Styles and Language configurations.
 */
ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
)