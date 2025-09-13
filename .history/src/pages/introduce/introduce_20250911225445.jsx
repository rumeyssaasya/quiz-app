import React from 'react'
import "./introduce.css"
import logo from '../../images/logo.png'
import Dropdown from './../../components/dropdown/dropdown';

function introduce() {
  const difficulty =["easy", "medium", "hard"]
  return (
    <div className='introduce'>
        <div className="introduce-container">
            <img src={logo} height={200} width={200} />
            <div>
              <Dropdown data={difficulty}/>              
            </div>
            <div className='introduce-btn' >Quiz'e Başla</div>
        </div>
    </div>
  )
}

export default introduce