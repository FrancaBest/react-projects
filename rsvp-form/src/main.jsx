import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { EventRSVPForm }  from './App.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <EventRSVPForm />
  </StrictMode>,
)
