import './dropdown.css'
import React from 'react'

function dropdown({data, setDifficultyChange}) {
  return (
    <div className='dropdown'>
        <select onChange={e=> setDifficultyChange(e.target.value)} className='dropdown-select' name="level" id="">
            {
                data.map((dt,i)=>( //dt = data coming from difficulty
                    <option className='dropdown-option' value={dt}>{dt}</option>
                ))
            }
        </select>
    </div>
  )
}

export default dropdown