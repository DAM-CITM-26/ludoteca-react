import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { HashRouter } from 'react-router'
import './index.css'
import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <HashRouter>
      <App />
    </HashRouter>
  </StrictMode>,
)

// Registra el service worker (public/sw.js): con él, la app abre sin conexión.
// Solo en la app publicada (npm run build): en desarrollo guardaría versiones
// viejas de la app mientras programáis. Y solo si el navegador lo admite.
if (import.meta.env.PROD && 'serviceWorker' in navigator) {
  navigator.serviceWorker.register('./sw.js')
}
