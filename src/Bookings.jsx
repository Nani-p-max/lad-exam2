import React from 'react'
import { Link } from 'react-router-dom'

export default function Bookings() {
  return (
    <div className='page'>
      <h1>Bookings</h1>
      <p>Your booking details will appear here.</p>
      <Link to='/'>Home</Link>
    </div>
  )
}
