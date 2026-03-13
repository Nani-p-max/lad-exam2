import React from 'react'
import { Link } from 'react-router-dom'

export default function Home() {
  return (
    <div className='page'>
      <h1>Welcome to congnizant event management portal</h1>
      <Link to='/events'>
        <button className='events'>Events</button>
      </Link>
      <Link to='/bookings'>
        <button className='bookings'>Bookings</button>
      </Link>
    </div>
  )
}

