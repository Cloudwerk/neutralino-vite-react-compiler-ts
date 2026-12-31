import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
// Has to stay above the App import, so that components can use the native API
import './neutralino.ts'
import './index.css'
import App from './App.tsx'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
