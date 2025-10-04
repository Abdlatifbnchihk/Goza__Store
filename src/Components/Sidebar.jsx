import React, { useState } from "react";
import { MdClose } from "react-icons/md";
import { FaChevronLeft, FaChevronRight } from "react-icons/fa";
import { Link } from "react-router-dom";

// Example images (replace with your own imports)
import img1 from "../assets/images/gallery-01.jpg";
import img2 from "../assets/images/gallery-02.jpg";
import img3 from "../assets/images/gallery-03.jpg";
import img4 from "../assets/images/gallery-04.jpg";
import img5 from "../assets/images/gallery-05.jpg";
import img6 from "../assets/images/gallery-06.jpg";
import img7 from "../assets/images/gallery-07.jpg";
import img8 from "../assets/images/gallery-08.jpg";
import img9 from "../assets/images/gallery-09.jpg";

export default function Sidebar({ isOpen, onClose }) {
  const images = [img1, img2, img3, img4, img5, img6, img7, img8, img9];
  const [modalOpen, setModalOpen] = useState(false);
  const [modalIndex, setModalIndex] = useState(0);

  const openModal = (idx) => {
    setModalIndex(idx);
    setModalOpen(true);
  };
  const closeModal = () => setModalOpen(false);
  const prevImg = () => setModalIndex((i) => (i === 0 ? images.length - 1 : i - 1));
  const nextImg = () => setModalIndex((i) => (i === images.length - 1 ? 0 : i + 1));

  if (!isOpen) return null;
  return (
    <>
      {isOpen && (
        <div className="fixed inset-0 z-30 transition-opacity duration-300" onClick={onClose}></div>
      )}
      <aside className={`fixed top-0 right-0 w-100 max-w-full h-screen bg-white shadow-lg z-50 flex flex-col transition-all duration-300 ease-in-out overflow-y-auto scrollbar-hide transform ${isOpen ? 'translate-x-0' : 'translate-x-full'}`} style={{right: 0}}>
        {/* Close Icon */}
        <button className="absolute top-4 right-4 text-3xl text-gray-700 hover:text-[#6c7ae0] cursor-pointer" onClick={onClose}>
          <MdClose />
        </button>
        {/* Row 1: Navigation Links */}
        <nav className="mt-14 px-8 flex flex-col gap-4">
          <Link to="/" className="text-md font-medium text-gray-700 hover:text-[#6c7ae0]">Home</Link>
          <a href="#" className="text-md font-medium text-gray-700 hover:text-[#6c7ae0]">My Wishlist</a>
          <a href="#" className="text-md font-medium text-gray-700 hover:text-[#6c7ae0]">My Account</a>
          <a href="#" className="text-md font-medium text-gray-700 hover:text-[#6c7ae0]">Track Order</a>
          <a href="#" className="text-md font-medium text-gray-700 hover:text-[#6c7ae0]">Refunds</a>
          <a href="#" className="text-md font-medium text-gray-700 hover:text-[#6c7ae0]">Help & FAQs</a>
        </nav>
        {/* Row 2: Gallery Grid */}
        <div className="mt-10 px-8">
          <h1 className="text-xl text-black/70 font-bold mb-4">@ CozaStore</h1>
          <div className="grid grid-cols-3 gap-2">
            {images.map((img, i) => (
              <img key={i} src={img} alt={`gallery-${i+1}`} className="w-full h-16 object-cover hover:bg-[#6c7ae0] hover:opacity-30 cursor-pointer" onClick={() => openModal(i)} />
            ))}
          </div>
        </div>
        {/* Row 3: Info */}
        <div className="mt-auto px-8 py-8">
          <h2 className="text-lg text-black/70 font-bold mb-5">About Us</h2>
          <p className="text-gray-500 text-sm">We offer the best products and customer service. Shop with confidence and enjoy exclusive deals every day!</p>
        </div>
      </aside>
      {/* Modal for image preview */}
      {modalOpen && (
        <div className="fixed h-screen w-full z-50 flex items-center justify-center bg-black/70">
          <div className="relative bg-white w-[700px] shadow-lg p-4 flex flex-col items-center justify-center">
            <button className="absolute top-2 right-2 text-2xl text-gray-700 hover:text-[#6c7ae0]" onClick={closeModal}><MdClose className="cursor-pointer" /></button>
            <img src={images[modalIndex]} alt={`gallery-modal-${modalIndex+1}`} className="max-w-xs max-h-[70vh] rounded mb-4" />
            <div className="flex justify-between w-full">
              <button className="text-2xl text-gray-700 hover:text-[#6c7ae0] px-4 cursor-pointer" onClick={prevImg}><FaChevronLeft /></button>
              <button className="text-2xl text-gray-700 hover:text-[#6c7ae0] px-4 cursor-pointer" onClick={nextImg}><FaChevronRight /></button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

/* Add this to your global CSS (e.g., index.css or Sidebar.css):

*/
