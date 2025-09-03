import React from 'react'
import img7 from '../assets/img7.png'
export const Body = () => {
  return (
    <div className=' items-center ml-30 mt-10 flex w-[1570px] h-[537px]  top-[1319px] left-[123px] opacity-100 '>
       
        <div className='ml-30 w-[650px] h-[389px]  top-[1423px] left-123px font-bold'>
        <h1 className='text-5xl'><span className='text-[#1090CB]'>Lorem Ipsum</span> is simply dummy text of the printing.</h1>
        <p className='text-gray-500 mt-10 w-[476px] h-[141px] top-[1600px] left-[123px] font-semibold text-[16px]'>KODEX TECHNOLOGY (PVT) LTD is a team of experienced mobile and web applications and website builders measuring dozens of completed projects. We build and develop mobile applications for several top platforms, including Android  & IOS. </p>
        </div>
        <div>
                  <img
                    src={img7}
                    alt="mobile"
                className='w-[738px] h-[511px] top-[1319px] left-[637px] leading-[170%]'
                  />
                </div>
    </div>
  )
}
