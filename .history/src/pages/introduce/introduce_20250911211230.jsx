import React from 'react'
import "./introduce.css"
import logo from '../../../public/logo.png'

function introduce() {
  return (
    <div className='introduce'>
        <div className="introduce-container">
            <img src={logo} height={200} width={200} />
        </div>
    </div>
  )
}

export default introduce