import React from "react";

// images
import paymentImg__1 from "../assets/images/icons/icon-pay-01.png";
import paymentImg__2 from "../assets/images/icons/icon-pay-02.png";
import paymentImg__3 from "../assets/images/icons/icon-pay-03.png";
import paymentImg__4 from "../assets/images/icons/icon-pay-04.png";

// icons
import { FaFacebookF, FaInstagram, FaTwitter, FaLinkedin } from "react-icons/fa";


export default function Footer() {
  return (
    <footer className="text-white bg-black/85 pt-12 pb-4 mt-12">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8 mb-12">
          {/* Column 1 */}
          <div>
            <h2 className="font-bold text-lg mb-4">Goza Store</h2>
            <p className="text-[#b2b2b2] text-sm">Your one-stop shop for fashion, shoes, bags, and watches. Quality products, great prices.</p>
            <div className="flex space-x-4 mt-4 text-[#b2b2b2]">
                <a href="#" className="text-[20px] hover:text-[#6c7ae0] hover:translate-y-2 transition"><FaFacebookF /></a>
                <a href="#" className=" text-[20px]hover:text-[#6c7ae0] hover:translate-y-2 transition"><FaInstagram  /></a>
                <a href="#" className="text-[20px] hover:text-[#6c7ae0] hover:translate-y-2 transition"><FaTwitter  /></a>
                <a href="#" className="text-[20px] hover:text-[#6c7ae0] hover:translate-y-2 transition"><FaLinkedin  /></a>
            </div>
          </div>
          {/* Column 2 */}
          <div>
            <h2 className="font-bold text-lg mb-4">Categories</h2>
            <ul className="space-y-2 text-[#b2b2b2] text-sm">
              <li className="hover:text-[#6c7ae0] hover:translate-x-2 transition"><a href="#">Women</a></li>
              <li className="hover:text-[#6c7ae0] hover:translate-x-2 transition"><a href="#" >Men</a></li>
              <li className="hover:text-[#6c7ae0] hover:translate-x-2 transition"><a href="#" >Shoes</a></li>
              <li className="hover:text-[#6c7ae0] hover:translate-x-2 transition"><a href="#" >Bag</a></li>
              <li className="hover:text-[#6c7ae0] hover:translate-x-2 transition"><a href="#">Watches</a></li>
            </ul>
          </div>
          {/* Column 3 */}
          <div>
            <h2 className="font-bold text-lg mb-4">Customer Service</h2>
            <ul className="space-y-2 text-[#b2b2b2] text-sm">
              <li className="hover:text-[#6c7ae0] hover:translate-x-2 transition"><a href="#" >Contact Us</a></li>
              <li className="hover:text-[#6c7ae0] hover:translate-x-2 transition"><a href="#" >Shipping</a></li>
              <li className="hover:text-[#6c7ae0] hover:translate-x-2 transition"><a href="#" >Returns</a></li>
              <li className="hover:text-[#6c7ae0] hover:translate-x-2 transition"><a href="#" >FAQ</a></li>
            </ul>
          </div>
          {/* Column 4 */}
          <div>
            <h2 className="font-bold text-lg mb-4">Newsletter</h2>
            <div className="flex flex-col space-y-3">
                <input type="email" className="border border-gray-400 py-2 px-2 rounded-sm focus:outline-0 focus:border-[#6c7ae0]" placeholder="email@example.com" /> 
                <button className="bg-[#6c7ae0] text-white hover:text-[#6c7ae0] hover:bg-white transition py-3 px-2 rounded-full cursor-pointer">SUBSCRIBE</button>
            </div>
          </div>
        </div>
        {/* Footer buttom */}
        <div className="flex flex-col py-8 text-center text-sm">
            <div className="mb-4 flex justify-center gap-2">
                <a href="#"><img src={paymentImg__1} alt="payment image" /></a>
                <a href="#"><img src={paymentImg__2} alt="payment image" /></a>
                <a href="#"><img src={paymentImg__3} alt="payment image" /></a>
                <a href="#"><img src={paymentImg__4} alt="payment image" /></a>
            </div>
            <p className="text-[#b2b2b2]">
                &copy; {new Date().getFullYear()} Goza Store. All rights reserved.
            </p>
        </div>
      </div>
    </footer>
  );
}
