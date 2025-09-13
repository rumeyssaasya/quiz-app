import React from 'react'
import './Modal.css'

function Modal({score}) {
  return (
    <div>
        <div className='score'>Skor: {score}</div>
        <div className='.modal-btn'> Yeniden Başla</div>
    </div>
  )
}

export default Modal