import React from 'react'
import './Modal.css'

function Modal({score}) {
  return (
    <div className='modal'>
        <div className='modal-title'>Skor: {score}</div>
        <div className='modal-btn' onClick={() => window.location = "/"}> Yeniden Başla</div>
    </div>
  )
}

export default Modal