import React from 'react'
import img11 from '../assets/img11.png'
import img12 from '../assets/img12.png'
import img14 from '../assets/img14.png'
import img13 from '../assets/img13.png'

const Group41 = () => {
  return (
    <div>
        <h1 className = 'text-center font-bold text-2xl mt-15'>
            You will be in good Company
        </h1>

        <div  className='flex items-center justify-around  mb-10 '>
            <img src={img11} alt="Company Logo 1" />
            <img src={img12} alt="Company Logo 2"/>
            <img src={img14} alt="Company Logo 3"/>
            <img src={img13} alt="Company Logo 4"/>
        </div>
    </div>
  )
}

export default Group41