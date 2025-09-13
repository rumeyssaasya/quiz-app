import React from 'react'
import "./introduce.css"
import logo from '../../images/logo.png'
import Dropdown from './../../components/dropdown/dropdown';

function introduce() {
  const difficulty =["easy", "medium", "hard"]
  return (
    <div className='introduce'>
        <div className="introduce-container">
            <img style={{display:'flex', justifyContent:'center'}} src={logo} height={200} width={200} />
            <div>
              <Dropdown/>              
            </div>
            <Dropdown/>
        </div>
    </div>
  )
}

export default introduce