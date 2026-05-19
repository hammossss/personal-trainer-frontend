// Importerar React StrictMode och createRoot
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'

// Importerar router från react-router-dom
import { BrowserRouter } from 'react-router-dom'

// Importerar global CSS och appen
import './index.css'
import App from './App'

// Renderar appen i root-elementet
createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </StrictMode>,
)
