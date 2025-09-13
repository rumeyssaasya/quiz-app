import React, { useEffect } from 'react'
import "./quiz.css"
import { useParams } from 'react-router-dom'

function Quiz() {
  const {difficulty,amount} = useParams()
  const [questionsData,setQuestionData] = usestate([])

  useEffect(() => {
    const getData =async()=> {

    }
  }, [])
  


  return (
    <div className='quiz'>
      {difficulty} - {amount}
    </div>
  )
}

export default Quiz