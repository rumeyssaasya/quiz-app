import './dropdown.css'
import React from 'react'

function dropdown({data, setDifficultyChange}) {
  return (
    <div className='dropdown'>
        <select name="" id="">
            {
                data.map((dt,index)=>{ //dt = data coming from difficulty
                    <option value={dt}>{dt}</option>
                })
            }
        </select>
    </div>
  )
}

export default dropdown