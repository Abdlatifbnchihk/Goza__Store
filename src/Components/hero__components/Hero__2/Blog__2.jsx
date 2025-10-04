import React from "react";
import blogImg1 from "../../../assets/images/blog-01.jpg";
import blogImg2 from "../../../assets/images/blog-02.jpg";
import blogImg3 from "../../../assets/images/blog-03.jpg";

const blogs = [
  {
    img: blogImg1,
    desc: "By Nancy Ward on September 28, 2025",
    links: "8 Inspiring Ways to Wear Dresses in the Winter",
    date: "How to style your summer outfits for 2025 pellentesque mattis augue id euismod. Interdum et male-suada fames"
  },
  {
    img: blogImg2,
    desc: "By Nancy Ward on September 20, 2025",
    links: "The Great Big List of Men’s Gifts for the Holidays",
    date: "Top 10 must-have accessories this season  lacus sed consequat laoreet, dui enim iaculis leo, eu viverra ex nulla in tellus. Nullam nec ornare tellus, ac fringilla lacus. Ut sit ame"
  },
  {
    img: blogImg3,
    desc: "By Nancy Ward on September 10, 2025",
    links: "5 Winter-to-Spring Fashion Trends to Try Now",
    date: "The best shoes for every occasion  a efficitur ex. Nam vehicula nulla vel erat tincidunt, sed hendrerit ligula porttitor. Fusce sit amet maximus nunc"
  }
];

export default function BlogSection() {
  return (
    <div className="w-full py-12">
      <div className="container mx-auto px-4">
        <h1 className="text-4xl font-bold mb-8 text-center">Our Blogs</h1>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 justify-center">
          {blogs.map((blog, idx) => (
            <div key={idx} className="flex flex-col">
              <div className="w-full max-w-md h-56 mb-4 overflow-hidden">
                <a href="#"><img src={blog.img} alt="blog" className="w-full h-full object-cover transition-transform duration-300 hover:scale-105 cursor-pointer"/></a>
              </div>
              <p className="text-gray-700 text-sm mb-3">{blog.desc}</p>
              <div className="flex space-x-6 mb-2">
                <a href="#" className="text-black text-lg hover:text-[#6c7ae0] transition font-medium">{blog.links}</a>
              </div>
              <p className="text-gray-400 text-md">{blog.date}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
