import React, { useState } from 'react'
import "./introduce.css"
import logo from '../../images/logo.png'
import Dropdown from './../../components/dropdown/dropdown';
import { useNavigate } from 'react-router-dom';

function Introduce() {
  const difficulty =["easy", "medium", "hard"]
  const [difficultyChange, setDifficultyChange]= useState('')
  const navigate = useNavigate()
  const TOTAL_QUESTION =10

  console.log({difficultyChange})
  const startQuiz = () =>{
    if(difficultyChange){
      navigate(`/quiz/${difficultyChange}/${TOTAL_QUESTION}`)
    }
  }
  return (
    <div className='introduce'>
        <div className="introduce-container">
            <img src={logo} height={200} width={200} alt='logo' />
            <div>
              <Dropdown data={difficulty} setDifficultyChange={setDifficultyChange}/>              
            </div>
            <div onClick={startQuiz} className='introduce-btn' >Quiz'e Başla</div>
        </div>
    </div>
  )
}

export default Introduce