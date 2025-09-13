import React from 'react'

function QuestionCard({questionData,score, setScore,count,setCount,modal,setModal}) {
  return (
    <div className='question-card'>
        <div>{questionData[count]?.question}</div>
    </div>
  )
}

export default QuestionCard