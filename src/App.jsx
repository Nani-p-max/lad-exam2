import React from 'react'
import { Navigate, Route, Routes } from 'react-router-dom'
import Home from './Home.jsx'
import Events from './Events.jsx'
import Bookings from './Bookings.jsx'

export default function App() {
  return (
    <Routes>
      <Route path='/' element={<Home />} />
      <Route path='/events' element={<Events />} />
      <Route path='/bookings' element={<Bookings />} />
      <Route path='*' element={<Navigate to='/' replace />} />
    </Routes>
  )
}
