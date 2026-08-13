import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.jsx'
import './index.css'
import { TransitProvider } from './context/TransitContext.jsx'

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <TransitProvider>
      <App />
    </TransitProvider>
  </React.StrictMode>,
)
