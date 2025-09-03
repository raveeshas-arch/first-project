import React from 'react';
import img2 from '../assets/img2.png';
import img16 from '../assets/img16.png';
import img17 from '../assets/img17.png';
import img18 from '../assets/img18.png';
import img19 from '../assets/img19.png';


export const Header = () => {
  return (
    <div>
       <div className="relative w-full ">
      

      <div className="  absolute mt-18 inset-0 bg-[#1090CB] opacity-10 "></div>

     
      <div className="relative flex justify-between items-center h-full px-10 ml-10 ">

        <div className='w-1/2 p-2'>
          <h1 className='text-6xl'>Experienced<span className='text-[#1090CB]'> mobile and web</span> <br/> applications and website <br/> builders measuring.</h1>
          <p className='mt-10'>KODEX TECHNOLOGY (PVT) LTD is a team of experienced mobile and web <br/>applications and website builders measuring dozens of completed projects.<br/> We build and develop mobile applications for several top platforms, <br/> including Android  & IOS. </p>
          <div className='gap-4 flex mt-10'>
            <button className="mt-4 px-6 py-2 bg-[#1090CB] text-white rounded">Contact us</button>
        <button className="mt-4 px-6 py-2 bg-white text-[#1090CB] rounded border-[#1090CB] border">
          View More
        </button>
          </div>
          
        </div>

      
        <div className="w-1/2 p-2 mt-[16px]">
          <img
            src={img2}
            alt="Right"
            className="h-auto object-cover"
          />
        </div>
      </div>
    </div>

<div>

  <div class="flex justify-center gap-30 mt-10 ">

<div className='flex gap-3'>
  <div className=' bg-violet-200 rounded-xl p-4 justify-center items-center flex'><img src={img18}
            alt="image1"
            className='w-[33px] h-[33px]'/></div>

    <div>
      
          <h1 className='text-[20px] font-semibold'>Web Application</h1>
          <p className='text-gray-500'>Lorem ipsum is simply</p>
    </div></div>



   <div className='flex gap-3'><div  className='bg-lime-100 rounded-xl p-4 justify-center items-center flex'>
    <img
            src={img19}
            alt="image2"
            className='w-[33px] h-[33px]'
          />
</div>    
 <div>
      
          <h1 className='text-[20px] font-semibold'>SEO</h1>
          <p className='text-gray-500'>Lorem ipsum is simply</p>
</div></div>

<div className='flex gap-3'>
  <div className='bg-blue-100 rounded-xl p-4 justify-center items-center flex'>
  <img
            src={img17}
            alt="image3"
            className='w-[33px] h-[33px]'
            
            
          />
</div>
          
           <div>
      
          <h1 className='text-[20px] font-semibold'>AR/VR Solutins</h1>
          <p className='text-gray-500'>Lorem ipsum is simply</p>
    </div>
</div>

<div className='flex gap-3'>
    <div className='bg-orange-100 rounded-xl p-4 justify-center items-center flex'> <img
            src={img16}
            alt="image4"
            className='w-[33px] h-[33px]'
          />
</div>
         
           <div>
      
          <h1 className='text-[20px] font-semibold'>Mobile Applications</h1>
          <p className='text-gray-500'>Lorem ipsum is simply</p>
    </div>
</div>
  

 <hr/>
        

  </div>


    <div className='text-center mt-20 '>
      <h1 className="font-poppins font-semibold text-[33px] leading-[160%]  text-center">Lorem ipsum is simply dummy text of the printing </h1>
      <p className="mt-5  text-gray-500 font-normal text-[18px] leading-[175%] text-center">Lorem ipsum is simply dummy text of the printing and typesetting industry.</p>
      <p className='text-gray-500 class=" font-normal text-[18px] leading-[175%] text-center"'>lorem ipsum has been the industry's</p>
    </div>
</div>



</div>
 
   
  );
};
