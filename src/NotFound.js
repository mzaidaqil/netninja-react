import React from 'react'
import {Link} from 'react-router-dom'

const NotFound = () => {
  return (
    <div className='not-found'>
        <h2>
            Sorry brother
        </h2>
        <p>That page not found</p>
        <Link to="/">Back to homepage...</Link>
    </div>
  )
}

export default NotFound
