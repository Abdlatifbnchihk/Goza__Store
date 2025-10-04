import React from "react";

// icon 
import { FaArrowRightLong } from "react-icons/fa6";

import img1 from "../../assets/images/blog-01.jpg";
import img2 from "../../assets/images/blog-02.jpg";
import img3 from "../../assets/images/blog-03.jpg";
import img4 from "../../assets/images/product-min-01.jpg";
import img5 from "../../assets/images/product-min-02.jpg";
import img6 from "../../assets/images/product-min-03.jpg";


const blogs = [
  {
    img: img1,
    day: 22,
    label: "Jan 2025",
    title: "8 Inspiring Ways to Wear Dresses in the Winter",
    desc: "DClass aptent taciti sociosqu ad litora torquent per conubia nostra, per inceptos himenaeos. Fusce eget dictum tortor. Donec dictum vitae sapien eu varius",
    author: "By Admin | StreetStyle, Fashion, Couple | 8 Comments",
    btn: "Continue Reading"
  },
  {
    img: img2,
    day: 18,
    label: "Jan 2025",
    title: "The Great Big List of Men’s Gifts for the Holidays",
    desc: "Class aptent taciti sociosqu ad litora torquent per conubia nostra, per inceptos himenaeos. Fusce eget dictum tortor. Donec dictum vitae sapien eu varius",
    author: "By Admin | StreetStyle, Fashion, Couple | 8 Comments",
    btn: "Continue Reading"
  },
  {
    img: img3,
    day: 16,
    label: "Jan 2025",
    title: "5 Winter-to-Spring Fashion Trends to Try Now",
    desc: "Class aptent taciti sociosqu ad litora torquent per conubia nostra, per inceptos himenaeos. Fusce eget dictum tortor. Donec dictum vitae sapien eu varius",
    author: "By Admin | StreetStyle, Fashion, Couple | 8 Comments",
    btn: "Continue Reading"
  }
];

const Blog__Comntent = () => {
  return (
    <section className="py-12 bg-gray-50">
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 px-2 gap-10 lg:gap-90 w-full">
        {/* Left Column: Blog Boxes */}
        <div className="flex flex-col gap-8">
          {blogs.map((blog, idx) => (
            <div key={idx} className="px-3 overflow-hidden flex flex-col lg:w-180">
              <div className="relative group overflow-hidden">
                <a href="#">
                    <img
                    src={blog.img}
                    alt={blog.title}
                    className="w-full lg:h-100 overflow-hidden transition-transform duration-300 group-hover:scale-105"
                    />
                </a>
                {/* Small top-left label */}
                <div className="absolute top-3 left-3 h-20 w-20 bg-[#ffffffe6] text-white text-xs px-3 py-1 flex items-center justify-center cursor-pointer">
                    <div className="text-center">
                        <p className="text-[23px] font-bold text-black">{blog.day}</p>
                        <p className="text-[#666] font-bold">{blog.label}</p>
                    </div>
                </div>
              </div>
              <div className="py-6 flex-1 flex flex-col">
                <a href="#" className="text-2xl font-bold mb-3 text-gray-800 hover:text-[#6c7ae0] transition-colors">{blog.title}</a>
                <p className="text-gray-400 mb-4 flex-1">{blog.desc}</p>
                <div className="flex items-center justify-between flex-wrap mt-4">
                  <p className="text-sm text-gray-500">{blog.author}</p>
                  <div className="group flex items-center gap-1 pt-2.5 lg:pt-0 xl:pt-0">
                    <button className="text-black transition-colors duration-200 text-sm font-medium uppercase group-hover:text-[#6c7ae0] cursor-pointer">
                        {blog.btn}
                    </button>
                    <FaArrowRightLong className="inline-block ml-1 text-black transition-colors duration-200 group-hover:text-[#6c7ae0] cursor-pointer" />
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
        {/* Right Column: Empty or for future content */}
        <div className="space-y-8 w-full lg:w-80">
          {/* Search Bar */}
          <div className="flex items-center bg-white rounded-full shadow px-3 py-2">
            <input type="text" placeholder="Search..." className="flex-1 outline-none px-2 py-1 bg-transparent" />
            <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>
          </div>

          {/* Categories */}
          <div>
            <h2 className="text-xl font-bold mb-5">Categories</h2>
            <ul className="space-y-3 ">
              <li><a href="#" className="text-gray-600 hover:text-blue-500 transition">Fashion</a></li>
              <li><a href="#" className="text-gray-600 hover:text-blue-500 transition">Lifestyle</a></li>
              <li><a href="#" className="text-gray-600 hover:text-blue-500 transition">Denim</a></li>
              <li><a href="#" className="text-gray-600 hover:text-blue-500 transition">Streetstyle</a></li>
              <li><a href="#" className="text-gray-600 hover:text-blue-500 transition">Crafts</a></li>
            </ul>
          </div>

          {/* Featured Products */}
          <div>
            <h2 className="text-lg font-bold mb-4">Featured Products</h2>
            <div className="space-y-4">
              {[img4, img5, img6].map((img, idx) => (
                <div key={idx} className="flex items-center gap-3">
                  <div className="relative group cursor-pointer overflow-hidden">
                    <img src={img} alt="Product" className="w-25 h-25 object-cover transition duration-300 group-hover:bg-[#6c7ae0] group-hover:opacity-80" />
                  </div>
                  <div>
                    <a href="#" className="block font-semibold text-gray-700 hover:text-[#6c7ae0] mb-3">White Shirt With Pleat Detail Back {idx+1}</a>
                    <span className="block text-sm text-gray-500">$29.99</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Archive & Tags (from screenshot) */}
          <div>
            <h2 className="text-xl font-bold mt-6 mb-4">Archive</h2>
            <ul className="space-y-2 mb-7">
              <li className="flex justify-between text-gray-600 hover:text-[#6c7ae0] transition-colors cursor-pointer"><span>July 2018</span><span>(9)</span></li>
              <li className="flex justify-between text-gray-600 hover:text-[#6c7ae0] transition-colors cursor-pointer"><span>June 2018</span><span>(39)</span></li>
              <li className="flex justify-between text-gray-600 hover:text-[#6c7ae0] transition-colors cursor-pointer"><span>May 2018</span><span>(29)</span></li>
              <li className="flex justify-between text-gray-600 hover:text-[#6c7ae0] transition-colors cursor-pointer"><span>April 2018</span><span>(35)</span></li>
              <li className="flex justify-between text-gray-600 hover:text-[#6c7ae0] transition-colors cursor-pointer"><span>March 2018</span><span>(22)</span></li>
              <li className="flex justify-between text-gray-600 hover:text-[#6c7ae0] transition-colors cursor-pointer"><span>February 2018</span><span>(32)</span></li>
              <li className="flex justify-between text-gray-600 hover:text-[#6c7ae0] transition-colors cursor-pointer"><span>January 2018</span><span>(21)</span></li>
              <li className="flex justify-between text-gray-600 hover:text-[#6c7ae0] transition-colors cursor-pointer"><span>December 2017</span><span>(26)</span></li>
            </ul>
            <h2 className="text-xl font-bold mb-4">Tags</h2>
            <div className="flex flex-wrap gap-2">
              {['Fashion','Lifestyle','Denim','Streetstyle','Crafts'].map(tag => (
                <span key={tag} className="px-4 py-1 bg-white border border-gray-600 rounded-full text-gray-600 text-sm cursor-pointer hover:border-[#6c7ae0] hover:text-[#6c7ae0]">{tag}</span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Blog__Comntent;
