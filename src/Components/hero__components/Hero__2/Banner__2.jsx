import React from 'react'

import banner01 from "../../../assets/images/banner-1.png";
import banner02 from "../../../assets/images/banner-2.png";
import banner03 from "../../../assets/images/banner-06.png";

const banners = [
  {
    title: "Women",
    description: "Spring 2025",
    img: banner01,
    btn: "SHOP NOW"
  },
  {
    title: "Men",
    description: "Spring 2025",
    img: banner02,
    btn: "SHOP NOW"
  },
  {
    title: "Accessoires",
    description: "New trend",
    img: banner03,
    btn: "SHOP NOW"
  }
];

function Banner__2() {
    return (
    <section className="w-full py-12 bg-gray-50">
      <div className="container mx-auto px-4 grid grid-cols-1 md:grid-cols-3">
        {banners.map((banner, idx) => (
          <div
            key={idx}
            className="group bg-white border border-gray-200 shadow-lg p-0 flex flex-row items-stretch transition-all duration-300 hover:shadow-2xl relative overflow-hidden hover:bg-[#6c7ae0] hover:opacity-80 cursor-pointer"
          >
            <div className="flex flex-col justify-center p-6 w-1/2 h-60 relative">
              <div className="z-50">
                <h1 className="text-[26px] font-bold mb-2 group-hover:text-white">{banner.title}</h1>
                <p className="text-gray-700 mb-4 group-hover:text-white">{banner.description}</p>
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

export default Banner__2