import React from 'react'
import { FaFacebook ,FaTwitter, FaInstagram, FaLinkedinIn } from 'react-icons/fa6';

export const Contact = () => {
  return (
    <div className='flex gap-20 p-5 w-full items-center justify-center'>


        <div>
            <h1 className="text-xl font-bold text-sky-600">LOGO</h1>
            <p className='mt-5'>Lorem ipsum is simply dummy text of the<br/> printing and typesetting industry.</p>
            <p className='mt-5'>@Lorem</p>
        </div>

        <div >
            <h2 className='text-xl font-bold'>About us</h2>
            <p className='mt-5'> Lorem</p>
            <p>Portfolio</p>
            <p>Careers</p>
            <p className='mt-5'>Contact us</p>
        </div>

        <div>
            <h2 className='text-xl font-bold'>Contact us</h2>
            <p className='mt-5'>Lorem ipsum is simply dummy text <br/>of the printing and typesetting <br/>industry.</p>
            <p className='mt-5'>+908 87987 908</p>
        </div>


<div className='flex gap-3 mt-35'>
  <a href="#"  className='bg-white p-2 rounded-full shadow-lg items-center justify-center'>
    <FaFacebook className="text-2xl text-black  " />
  </a>

  <a href="#" className='bg-white p-2 rounded-full shadow-lg items-center justify-center'>
    <FaTwitter className="text-xl text-black " />
  </a>

  <a href="#" className='bg-white p-2 rounded-full shadow-lg items-center justify-center'>
    <FaInstagram className="text-xl text-black " />
  </a>

  <a href="#" className='bg-white p-2 rounded-full shadow-lg items-center justify-center'>
    <FaLinkedinIn className="text-xl text-black " />
  </a>

</div>
    

</div>



  )
}
