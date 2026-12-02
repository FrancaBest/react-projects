import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { SuperheroForm } from './App.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <SuperheroForm />
  </StrictMode>,
)
