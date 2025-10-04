import React from "react"
import { useState, useEffect } from "react"
import { Link } from 'react-router-dom';
import Cart from "./Cart";


// icons
import { FaRegHeart, FaChevronDown } from "react-icons/fa";
import { FiShoppingCart } from "react-icons/fi";
import { MdClose, MdMenu, MdOutlineSearch  } from "react-icons/md";

import logo from "../assets/images/icons/logo-01.png"

export default function Header() {
    const [isMenuOpen, setIsMenuOpen] = useState(false)
    const [displayHeros, setDisplayHeros] = useState(false)
    const [displayCart, setDisplayCart] = useState(false)
    const [itemInCart, setItemInCart] = useState(0)

    // display heros (homepage 1 - homapage 2 - homepage 3)
  const handleDisplayHero = () => {
    setDisplayHeros(prev => !prev);
  }

  useEffect(() => {
    const cart = JSON.parse(localStorage.getItem('cart')) || [];
    // Count total quantity, not just items
    const count = cart.reduce((sum, item) => sum + Number(item.qty || 1), 0);
    setItemInCart(count);
  }, [displayCart])


return (
    <header className="sticky top-0 z-50 w-full bg-transparent backdrop-blur supports-[backdrop-filter]:bg-white/60 shadow-sm">
      <div className="container mx-auto px-4 sm:px-3 lg:px-8 max-w-7xl">
        {displayCart && <Cart isOpen={displayCart} onClose={() => setDisplayCart(false)} />}
        <div className="flex h-19 items-center justify-between">
          {/* Logo and Navigation */}
          <div className="flex items-center gap-10">
            <div className="flex items-center space-x-2">
              <a href="#" className="cursor-pointer"><img src={logo} alt="Logo" className="h-4 w-30" /></a>
            </div>
            <nav className="hidden md:flex items-center space-x-8">
              <div className="relative group">
                <Link to="/" href="#home" className="text-md font-medium hover:text-[#6c7ae0] transition-colors">Home</Link>
                <div className="w-40 px-3 py-2 space-y-3 absolute top-12 shadow opacity-0 group-hover:opacity-100 bg-white flex flex-col">
                    <Link to="/">
                        <p className="hover:text-[#6c7ae0] transition-all cursor-pointer">Homepage 1</p></Link>
                    <Link to="/Home__2"><p className="hover:text-[#6c7ae0] transition-all cursor-pointer">Homepage 2</p></Link>
                    <p>
                        <Link to="/home3" className="hover:text-[#6c7ae0] transition-all cursor-pointer">Homepage 3</Link>
                    </p>
                </div>
              </div>
              <Link to="/shoop" href="#shop" className="text-md font-medium hover:text-[#6c7ae0] transition-colors">Shop</Link>
              <div className="relative">
                <Link to="/features" href="#feature" className="text-md font-medium hover:text-[#6c7ae0] transition-colors">Features</Link>
                <span className="text-[10px] text-white absolute top-[-12px] right-[-14px] bg-[#f74877] rounded-md font-medium px-1">HOT</span>
              </div>
              <Link to="/blog" href="#blog" className="text-md font-medium hover:text-[#6c7ae0] transition-colors">Blog</Link>
              <Link to="/about" href="#about" className="text-md font-medium hover:text-[#6c7ae0] transition-colors">About</Link>
              <Link to="/contact" href="#contact" className="text-md font-medium hover:text-[#6c7ae0] transition-colors">Contact</Link>
            </nav>
          </div>

          {/* Right side actions */}
          <div className="flex items-center space-x-6 sm:space-x-4">
            <button className="flex text-black hover:text-[#6c7ae0]">
              <MdOutlineSearch  className="h-5 lg:h-8 w-5 lg:w-7 md:w-7 md:h-7 cursor-pointer" />
            </button>
            <div className="relative">
                <button onClick={() => {
                    setDisplayCart(prev => !prev)
                }} className="relative text-black hover:text-[#6c7ae0]">
                    <FiShoppingCart className="h-5 lg:h-6 w-5 lg:w-7 md:w-7 md:h-7 cursor-pointer" />
                </button>
                <div className="absolute lg:top-[-9px] md:top-[-11px] top-[-12px] right-[-7px] h-4 w-4 bg-[#6c7ae0] flex items-center justify-center">
                    <span className="text-[14px] text-white">{itemInCart}</span>
                </div>
            </div>
            <button className="relative text-black hover:text-[#6c7ae0]">
              <FaRegHeart  className="h-5 lg:h-6 w-5 lg:w-7 md:w-7 md:h-7 cursor-pointer" />
              <div className="absolute lg:top-[-9px] md:top-[-11px] top-[-12px] right-[-7px] h-4 w-4 bg-[#6c7ae0] flex items-center justify-center">
                    <span className="text-[14px] text-white">0</span>
                </div>
            </button>
            {/* Mobile menu button */}
            <button className="md:hidden" onClick={() => setIsMenuOpen(!isMenuOpen)}>
              {isMenuOpen ? <MdClose className="text-[25px] cursor-pointer" /> : <MdMenu className="text-[25px] cursor-pointer" />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden px-2 py-4 bg-[#6c7ae0]">
            <nav className="flex flex-col space-y-4">
                <div>
                    <div className="flex justify-between">
                        <Link to="/" href="#home" className="text-sm font-medium text-white transition-colors">Home</Link>
                        <button onClick={() => {
                            handleDisplayHero()
                        }} ><FaChevronDown className="text-white cursor-pointer text-[15px]" /></button>
                    </div>
                    {
                        displayHeros ? (
                          <div className={`px-3 py-2 bg-white space-y-3 shadow transition-all duration-300 ease-in-out opacity-100 max-h-40 flex flex-col`}>
                            <Link to="/">
                                <p className="hover:text-[#6c7ae0] transition-all cursor-pointer">Homepage 1</p>
                            </Link>
                            <Link to="/home2"><p className="hover:text-[#6c7ae0] transition-all cursor-pointer">Homepage 2</p></Link>
                            <Link to="/home3" className="hover:text-[#6c7ae0] transition-all cursor-pointer">Homepage 3</Link>
                          </div>
                        ) : (
                          <div className={`px-3 py-2 bg-white space-y-3 shadow transition-all duration-300 ease-in-out opacity-0 max-h-0 overflow-hidden`}>
                            <p className="hover:text-[#6c7ae0] transition-all cursor-pointer">Homepage 1</p>
                            <p className="hover:text-[#6c7ae0] transition-all cursor-pointer">Homepage 2</p>
                            <Link to="/home3" className="hover:text-[#6c7ae0] transition-all cursor-pointer">Homepage 3</Link>
                          </div>
                        )
                    }
                </div>    
              <Link to="/shoop" href="#shop" className="text-sm font-medium text-white transition-colors">Shop</Link>
              <div className="relative">
                    <Link to="/features" href="#feature" className="text-sm font-medium text-white transition-colors">Features</Link>
            <span className="text-[10px] text-white absolute top-[4px] left-[60px] bg-[#f74877] rounded-md font-medium px-1">HOT</span>
              </div>
              <Link to="/blog" href="#blog" className="text-sm font-medium text-white transition-colors">Blog</Link>
              <Link to="/about" href="#about" className="text-sm font-medium text-white transition-colors">About</Link>
              <Link to="/contact" href="#contact" className="text-sm font-medium text-white transition-colors">Contact</Link>
            </nav>
          </div>
        )}
      </div>
    </header>
  )
}

