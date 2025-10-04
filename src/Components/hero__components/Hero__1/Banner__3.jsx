import React from "react";
import banner01 from "./../../../assets/images/banner-1.png";
import banner02 from "./../../../assets/images/banner-2.png";
import banner07 from "./../../../assets/images/banner-07.png";
import banner08 from "./../../../assets/images/banner-08.png";
import banner09 from "./../../../assets/images/banner-09.png";

const banners = [
  {
    title: "Women",
    description: "Spring 2025",
    img: banner07,
    btn: "SHOP NOW"
  },
  {
    title: "Men",
    description: "Spring 2025",
    img: banner08,
    btn: "SHOP NOW"
  },
  {
    title: "Accessoires",
    description: "New trend",
    img: banner09,
    btn: "SHOP NOW"
  }
];

export default function Banner__3() {
  return (
    <section className="w-full py-12 bg-gray-50">
        <div className="flex flex-col lg:flex-row justify-between gap-3 mx-auto px-4 w-full mt-5">
            <div
            className="group bg-white border border-gray-200 shadow-lg p-0 flex flex-row items-stretch transition-all duration-300 hover:shadow-2xl relative overflow-hidden hover:bg-[#6c7ae0] hover:opacity-80 cursor-pointer w-full lg:w-[50%]"
          >
            <div className="flex flex-col justify-center p-6 w-1/2 h-60 relative">
              <div className="z-50">
                <h1 className="text-[26px] font-bold group-hover:text-white">Women</h1>
                <p className="text-gray-700 mb-4 group-hover:text-white">New Trand</p>
              </div>
              <button
                className="mt-5 text-white opacity-0 group-hover:opacity-100 group-hover:underline  transition-opacity duration-300 group-hover:-translate-y-1 flex items-start z-50"
              >
                <a href="#">SHOOP NEW</a>
              </button>
            </div>
            <div className="w-2/2 flex items-center absolute top-2 right-0  h-[100%]">
              <img src={banner01} alt="imag" className="w-full h-65 object-cover" />
            </div>
            </div>
            <div
            className="group bg-white border border-gray-200 shadow-lg p-0 flex flex-row items-stretch transition-all duration-300 hover:shadow-2xl relative overflow-hidden hover:bg-[#6c7ae0] hover:opacity-80 cursor-pointer w-full lg:w-[50%]"
          >
            <div className="flex flex-col justify-center p-6 w-1/2 h-60 relative">
              <div className="z-50">
                <h1 className="text-[26px] font-bold group-hover:text-white">Man</h1>
                <p className="text-gray-700 mb-4 group-hover:text-white">New Trand</p>
              </div>
              <button
                className="mt-5 text-white opacity-0 group-hover:opacity-100 group-hover:underline  transition-opacity duration-300 group-hover:-translate-y-[-4px] flex items-start z-50"
              >
                <a href="#">SHOOP NEW</a>
              </button>
            </div>
            <div className="w-2/2 flex items-center absolute top-2 right-0  h-[100%]">
              <img src={banner02} alt="imag" className="w-full h-65 object-cover" />
            </div>
            </div>
        </div>
      <div className="container mx-auto px-4 grid grid-cols-1 md:grid-cols-3 gap-8 mt-6">
        {banners.map((banner, idx) => (
          <div
            key={idx}
            className="group bg-white border border-gray-200 shadow-lg p-0 flex flex-row items-stretch transition-all duration-300 hover:shadow-2xl relative overflow-hidden hover:bg-[#6c7ae0] hover:opacity-80 cursor-pointer"
          >
            <div className="flex flex-col justify-center p-6 w-1/2 h-60 relative">
              <div className="z-50">
                <h1 className="text-[26px] font-bold group-hover:text-white">{banner.title}</h1>
                <p className="text-gray-700 mb-4 group-hover:text-white ">{banner.description}</p>
              </div>
              <button
                className="mt-5 text-white opacity-0 group-hover:opacity-100 group-hover:underline  transition-opacity duration-300 group-hover:-translate-y-1 flex items-start z-50"
              >
                <a href="#">{banner.btn}</a>
              </button>
            </div>
            <div className="w-2/2 flex items-center absolute top-2 right-0  h-[100%]">
              <img src={banner.img} alt={banner.title} className="w-full h-60 object-cover" />
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}