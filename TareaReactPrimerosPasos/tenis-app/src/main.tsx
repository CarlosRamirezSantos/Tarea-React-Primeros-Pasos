import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { TennisApp } from './tennis-world/TennisApp'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <TennisApp />
  </StrictMode>,
)