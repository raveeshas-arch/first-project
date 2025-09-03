import React from 'react'

const Navbar = () => {
  return (
   

    <div className='bg-white '>
       <nav className="w-full fixed   flex font-bold items-center  justify-between px-6 py-4  bg-white z-1000">
      {/* Logo */}
      <div className= "">
       <h1 className='"text-2xl font-bold text-sky-600 "'>LOGO</h1>
      </div>

      {/* Navigation Links */}
      <div className="flex items-center space-x-6">
        <a href="#home" className=" text-[#1090CB]">Home</a>
        <a href="#about">About us</a>
        <a href="#about">Services</a>
        <a href="#blog">Blog</a>
        <button className="bg-[#1090CB]  text-white px-4 py-2 rounded-[6px] ">
          Contact Us
        </button>
      </div>
    </nav>

    </div>

  )
}

export default Navbar