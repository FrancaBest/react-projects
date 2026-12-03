import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { Navbar } from './App.jsx'
import { BrowseRouter, Routes, Route } from 'react-router'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowseRouter>
      <Routes>
        <Route path='/' element={<Navbar />} />
      </Routes>
    </BrowseRouter>
  </StrictMode>,
)
