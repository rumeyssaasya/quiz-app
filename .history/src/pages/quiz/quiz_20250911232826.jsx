import React from 'react'
import "./quiz.css"
import { useParams } from 'react-router-dom'

function quiz() {
  const [difficulty,amount] = useParams()
  return (
    <div>
      {difficulty}, {amount}
    </div>
  )
}

export default quiz