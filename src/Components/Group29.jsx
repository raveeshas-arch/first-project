import React from "react";
import img8 from "../assets/img8.png";
const Group29 = () => {
  return (
    <div className="w-[1351px] h-[576px] top-[1980px] left-[-40px] flex justify-between ml-30">
      <div>
        {/* image */}
        <img
          src={img8}
          className="w-[600px] h-[545px] top-[2011px] left-[81px] "
        />
      </div>

      {/* content */}
      <div className="w-[650px] h-[389px] top-[2096px] left-[795px] ">
        <div>
          <h1 className="text-5xl font-bold w-[650px] ">
            <span className="text-[#1090CB]">Lorem Ipsum</span> is simply dummy
            text of the printing.{" "}
          </h1>
          <p className="text-gray-500 mt-10 w-[476px] h-[141px] top-[1600px] left-[123px] font-semibold text-[16px]">
            KODEX TECHNOLOGY (PVT) LTD is a team of experienced mobile and web
            applications and website builders measuring dozens of completed
            projects. We build and develop mobile applications for several top
            platforms, including Android & IOS.{" "}
          </p>
        </div>
      </div>
    </div>
  );
};

export default Group29;
