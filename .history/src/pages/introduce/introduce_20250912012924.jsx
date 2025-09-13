import React, { useState } from 'react'
import "./introduce.css"
import logo from '../../images/logo.png'
import Dropdown from './../../components/dropdown/dropdown';
import { useNavigate } from 'react-router-dom';

function Introduce() {
  const difficulty =["Easy", "Medium", "Hard"]
  const [difficultyChange, setDifficultyChange]= useState('Easy')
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
          <h1 style={{color:'#40024dff', fontFamily:'arial'}}>Quiz A' ya Hoş Geldiniz</h1>
            <img src={logo} height={300} width={300} alt='logo' />
            <div>
              <Dropdown data={difficulty} setDifficultyChange={setDifficultyChange}/>              
            </div>
            <div onClick={startQuiz} className='introduce-btn' >Quiz'e Başla</div>
        </div>
    </div>
  )
}

export default Introduce