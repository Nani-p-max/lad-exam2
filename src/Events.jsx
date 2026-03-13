import React from 'react'
import { Link } from 'react-router-dom'

export default function Events() {
    const events = [
        {id:1,name:'Event 1',entryFee:100,date:'2024-07-01'},
        {id:2,name:'Event 2',entryFee:150,date:'2024-07-15'},
        {id:3,name:'Event 3',entryFee:200,date:'2024-08-01'},
    ]
  return (
    <div className='page'>
      <h1>Events</h1>
      <ul>
        {events.map(event => (
          <li key={event.id}>
            <h2>{event.name}</h2>
            <p>Entry Fee: ${event.entryFee}</p>
            <p>Date: {event.date}</p>
          </li>
        ))}
      </ul>
      <button>Book Now</button>
      <div>
        <Link to='/'>Home</Link>
      </div>
    </div>
  )
}
