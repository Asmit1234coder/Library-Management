
import React from 'react'
import { Routes, Route, Link } from 'react-router-dom'
import Index from './pages/Index'
import Library from './pages/Library'

export default function App(){
  return (
    <div>
      <nav className="nav container">
        <div><Link to="/">Library Management</Link></div>
        <div><Link to="/library">Library Dashboard</Link></div>
      </nav>
      <Routes>
        <Route path="/" element={<Index />} />
        <Route path="/library" element={<Library />} />
      </Routes>
    </div>
  )
}
