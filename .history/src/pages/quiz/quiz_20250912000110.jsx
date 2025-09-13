import React, { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'

import * as api from '../../api/api'
import "./quiz.css"

function Quiz() {
  const {difficulty,amount} = useParams()
  const [questionsData,setQuestionData] = useState([])

  useEffect(() => {
    const getData =async()=> {
      const data = await api.fetchQuizData(difficulty, amount)
      setQuestionData(data)
      console.log(questionsData,"questionData")
    }
    getData();
  }, [difficulty, amount,questionsData])


  return (
    <div className='quiz'>
      {difficulty} - {amount}
    </div>
  )
}

export default Quiz