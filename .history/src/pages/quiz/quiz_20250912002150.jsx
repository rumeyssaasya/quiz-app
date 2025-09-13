import React, { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'

import * as api from '../../api/api'
import "./quiz.css"
import QuestionCard from '../../components/questionCard/QuestionCard'

function Quiz() {
  const {difficulty,amount} = useParams()
  const [questionData,setQuestionData] = useState([])

  useEffect(() => {
    const getData =async()=> {
      const data = await api.fetchQuizData(difficulty, amount)
      setQuestionData(data)

    }
    getData();
  }, [difficulty, amount])

        console.log(questionData,"questionData")


  return (
    <div className='quiz'>
      <QuestionCard/>
      questionData={questionData}
    </div>
  )
}

export default Quiz