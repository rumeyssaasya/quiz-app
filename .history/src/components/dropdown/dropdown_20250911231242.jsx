import './dropdown.css'
import React from 'react'

function dropdown({data, setDifficultyChange}) {
  return (
    <div className='dropdown'>
        <select className='dropdown-select' name="level" id="">
            {
                data.map((dt,i)=>( //dt = data coming from difficulty
                    <option value={dt}>{dt}</option>
                ))
            }
        </select>
    </div>
  )
}

export default dropdown