import React from 'react'
import "./quiz.css"
import { useParams } from 'react-router-dom'

function Quiz() {
  const {difficulty,amount} = useParams()
  return (
    <div className='quiz'>
      {difficulty} - {amount}
    </div>
  )
}

export default Quiz