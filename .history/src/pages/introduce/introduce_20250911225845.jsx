import React, { useState } from 'react'
import "./introduce.css"
import logo from '../../images/logo.png'
import Dropdown from './../../components/dropdown/dropdown';

function Introduce() {
  const difficulty =["easy", "medium", "hard"]
  const [difficultyChange, setDifficultyChange]= useState('')
  return (
    <div className='introduce'>
        <div className="introduce-container">
            <img src={logo} height={200} width={200} alt='logo' />
            <div>
              <Dropdown data={difficulty} setDifficultyChange={setDifficultyChange}/>              
            </div>
            <div className='introduce-btn' >Quiz'e Başla</div>
        </div>
    </div>
  )
}

export default Introduce