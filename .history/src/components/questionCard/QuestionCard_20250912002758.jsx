import React from 'react'

function QuestionCard({questionData,score, setScore,count,setCount,modal,setModal}) {
  return (
    <div className='question-card'>
        <div>{count +1}/10 - {questionData[count]?.question}</div>
    </div>
  )
}

export default QuestionCard