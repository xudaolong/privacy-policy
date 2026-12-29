import React from 'react'
import { BrowserRouter, Route, Routes, Navigate } from 'react-router-dom'
import AutolinePrivacy from './pages/AutolinePrivacy'
import SparrowPrivacy from './pages/SparrowPrivacy'
import './App.css'

const App: React.FC = () => {
  return (
    <BrowserRouter basename={import.meta.env.BASE_URL}>
      <Routes>
        <Route path="/" element={<Navigate to="/sl/autoline-privacy-policy" replace />} />
        <Route path="/sl/autoline-privacy-policy" element={<AutolinePrivacy />} />
        <Route path="/sl/sparrow-privacy-policy" element={<SparrowPrivacy />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App

