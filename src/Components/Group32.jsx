import React from 'react';
import img9 from '../assets/img9.png';

const Group32 = () => {
  return (
    <div className="flex items-center ml-[120px] mt-10 w-[1570px] h-[537px]">
      
      
      <div className="w-[650px] h-[389px] font-bold mr-[40px]">
        <h1 className="text-5xl leading-tight">
          <span className="text-[#1090CB]">Lorem Ipsum</span> is simply dummy text of the printing.
        </h1>
        <p className="text-gray-500 mt-10 w-[476px] h-[141px] font-semibold text-[16px]">
          KODEX TECHNOLOGY (PVT) LTD is a team of experienced mobile and web applications and website builders measuring dozens of completed projects. We build and develop mobile applications for several top platforms, including Android & IOS.
        </p>
      </div>

      <div>
        <img
          src={img9}
          alt="mobile"
          className="w-[901px] h-[470px] "
        />
      </div>
    </div>
  );
};

export default Group32;
