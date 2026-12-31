import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { init } from '@neutralinojs/lib'
import './index.css'
import App from './App.tsx'

// Not set when the page is opened without Neutralinojs, e.g. with `npm run dev`
if (window.NL_PORT) {
  init()
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
