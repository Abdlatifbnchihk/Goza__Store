import React, { useState, useReducer } from "react";
// icons 
import { FaRegHeart, FaHeart, FaSearch  } from "react-icons/fa";
import { AiOutlineClose } from "react-icons/ai";

import { cartReducer } from "./Reducer/Cart__Reducer";

// IMPORT IMAGES
import product01 from "../assets/images/product-01.jpg";
import product02 from "../assets/images/product-02.jpg";
import product03 from "../assets/images/product-03.jpg";
import product04 from "../assets/images/product-04.jpg";
import product05 from "../assets/images/product-05.jpg";
import product06 from "../assets/images/product-06.jpg";
import product07 from "../assets/images/product-07.jpg";
import product08 from "../assets/images/product-08.jpg";
import product09 from "../assets/images/product-09.jpg";
import product10 from "../assets/images/product-10.jpg";
import product11 from "../assets/images/product-11.jpg";
import product12 from "../assets/images/product-12.jpg";
import product13 from "../assets/images/product-13.jpg";
import product14 from "../assets/images/product-14.jpg";
import product15 from "../assets/images/product-15.jpg";
import product16 from "../assets/images/product-16.jpg";

const products = [
    { id: 1, title: "T-shirt Basic", img: product01, price: 19, category: "Women" },
    { id: 2, title: "Summer Dress", img: product02, price: 29, category: "Women" },
    { id: 3, title: "Classic Shirt", img: product03, price: 24, category: "Men" },
    { id: 4, title: "Denim Jacket", img: product04, price: 49, category: "Women" },
    { id: 5, title: "Casual Pants", img: product05, price: 34, category: "Women" },
    { id: 6, title: "Sport Shoes", img: product06, price: 59, category: "Watches" },
    { id: 7, title: "Elegant Skirt", img: product07, price: 27, category: "Women" },
    { id: 8, title: "Winter Coat", img: product08, price: 89, category: "Women" },
    { id: 9, title: "Fashion Bag", img: product09, price: 39, category: "Shoes" },
    { id: 10, title: "Sneakers", img: product10, price: 44, category: "Women" },
    { id: 11, title: "Summer Hat", img: product11, price: 14, category: "Men" },
    { id: 12, title: "Sunglasses", img: product12, price: 19, category: "Shoes" },
    { id: 13, title: "Leather Belt", img: product13, price: 22, category: "Women" },
    { id: 14, title: "Wool Scarf", img: product14, price: 17, category: "Shoes" },
    { id: 15, title: "Ankle Boots", img: product15, price: 64, category: "Watches" },
    { id: 16, title: "Printed Dress", img: product16, price: 32, category: "Women" },
];

export default function Products() {
    const [favorites, setFavorites] = useState([]);
    const [search, setSearch] = useState("");
    const [openSearch, setOpenSearch] = useState(false);
    const [selectedCategory, setSelectedCategory] = useState("All Products");
    const [quickViewProduct, setQuickViewProduct] = useState(null);
    const [cart, dispatch] = useReducer(cartReducer, []);

    const handleFavoriteBtn = (id) => {
        setFavorites((prev) =>
            prev.includes(id)
                ? prev.filter(favId => favId !== id)
                : [...prev, id]
        );
    } 

    const handleAddToCart = (product) => {
        dispatch({ type: 'ADD_TO_CART', payload: product });
    }

    // Filter products by search and category
    const filteredProducts = products.filter(product => {
        const matchesSearch = product.title.toLowerCase().includes(search.toLowerCase());
        const matchesCategory = selectedCategory === "All Products" || product.category === selectedCategory;
        return matchesSearch && matchesCategory;
    });

    return (
        <section className="w-full py-12 bg-white">
            <div className="container mx-auto px-4">
                <h1 className="text-4xl font-bold mb-8 uppercase">Product Overview</h1>
                <div className="flex items-center justify-between mb-6 flex-wrap">
                    <div className="flex space-x-8 space-y-1 lg:space-y-0 mb-6 flex-wrap">
                        <button onClick={() => setSelectedCategory("All Products")}>
                            <span className={`text-[#888888] text-[17px] cursor-pointer hover:text-black hover:border-b transition ${selectedCategory === "All Products" ? "text-black border-b" : ""}`}>All Products</span>
                        </button>
                        <button onClick={() => setSelectedCategory("Women")}>
                            <span className={`text-[#888888] text-[17px] cursor-pointer hover:text-black hover:border-b transition ${selectedCategory === "Women" ? "text-black border-b" : ""}`}>Women</span>
                        </button>
                        <button onClick={() => setSelectedCategory("Men")}>
                            <span className={`text-[#888888] text-[17px] cursor-pointer hover:text-black hover:border-b transition ${selectedCategory === "Men" ? "text-black border-b" : ""}`}>Men</span>
                        </button>
                        <button onClick={() => setSelectedCategory("Bag")}>
                            <span className={`text-[#888888] text-[17px] cursor-pointer hover:text-black hover:border-b transition ${selectedCategory === "Bag" ? "text-black border-b" : ""}`}>Bag</span>
                        </button>
                        <button onClick={() => setSelectedCategory("Shoes")}>
                            <span className={`text-[#888888] text-[17px] cursor-pointer hover:text-black hover:border-b transition ${selectedCategory === "Shoes" ? "text-black border-b" : ""}`}>Shoes</span>
                        </button>
                        <button onClick={() => setSelectedCategory("Watches")}> 
                            <span className={`text-[#888888] text-[17px] cursor-pointer hover:text-black hover:border-b transition ${selectedCategory === "Watches" ? "text-black border-b" : ""}`}>Watches</span>
                        </button>
                    </div>
                    <div className="group">
                        <button className="py-2 px-8 text-gray-500 bg-transparent hover:bg-[#6c7ae0] hover:border-[#6c7ae0] border border-[#bbbcc5] rounded-sm transition group-hover:text-white cursor-pointer" onClick={() => setOpenSearch(prev => !prev)}> 
                            {openSearch ? <AiOutlineClose className="inline mr-2 text-black group-hover:text-white" /> : <FaSearch className="inline mr-2 text-black group-hover:text-white" />}
                            Search
                        </button>
                    </div>
                </div>
                {openSearch ? <div className="mb-8 flex justify-center">
                    <input
                        type="text"
                        value={search}
                        onChange={e => setSearch(e.target.value)}
                        placeholder="Search products..."
                        className="border border-gray-300 rounded px-4 py-2 w-full max-w-md focus:outline-none focus:border-[#6c7ae0]"
                    />
                </div> : ""}
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
                {filteredProducts.map((product) => (
                    <div key={product.id} className="bg-gray-50 shadow p-4 flex flex-col items-center duration-300 hover:shadow-xl border border-[#bbbcc5] transition">
                    <div className="relative w-full group">
                        <img src={product.img} alt={product.title} className="w-full h-56 object-cover rounded-lg" />
                        <button onClick={() => setQuickViewProduct(product)} className="absolute bottom-4 left-1/2 -translate-x-1/2 px-4 py-2 bg-white text-black hover:text-black hover:bg-white cursor-pointer rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                        Quick View
                        </button>
                    </div>
                    <div className="flex flex-col items-center mt-4 w-full">
                        <div className="flex items-center justify-between w-full">
                        <button className="text-md font-semibold">{product.title}</button>
                        <button onClick={() => handleFavoriteBtn(product.id)}>
                            {favorites.includes(product.id)
                                ? <FaHeart className="text-[#6c7ae0] ml-2 text-xl cursor-pointer transition-transform duration-200 scale-125" />
                                : <FaRegHeart className="text-[#999] ml-2 text-xl cursor-pointer transition-transform duration-200 hover:scale-125 hover:text-[#6c7ae0]" />}
                        </button>
                        </div>
                        {/* <button className="text-lg font-bold text-gray-800 mt-2">{product.price}</button> */}
                        <div className="flex items-center justify-center">
                            <button onClick={() => setQuickViewProduct(product)} className="px-4 py-1 my-3 bg-black text-white hover:text-black border border-white hover:border-black hover:bg-white cursor-pointer rounded-sm  duration-300">
                            See Details
                            </button>
                        </div>    
                    </div>
                    </div>
                ))}
                </div>
                <div className="flex justify-center mt-8">
                    <button className="py-3.5 px-8 rounded-full font-medium text-[16px] bg-[#ddd9d9] hover:bg-black hover:text-white transition cursor-pointer"><a href="#">LOAD MORE</a></button>
                </div>
            </div>
            {/* Quick View Modal */}
            {quickViewProduct && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60">
                    <div className="bg-white rounded-lg shadow-lg p-8 max-w-xl w-full relative">
                        <button className="absolute top-2 right-3 text-2xl text-gray-700 hover:text-[#6c7ae0] cursor-pointer" onClick={() => setQuickViewProduct(null)}><AiOutlineClose /></button>
                        <div>
                            <img src={quickViewProduct.img} alt={quickViewProduct.title} className="w-full h-64 object-cover rounded mb-4" />
                        </div>
                        <h2 className="text-2xl font-bold mb-2">{quickViewProduct.title}</h2>
                        <p className="text-lg font-semibold text-[#6c7ae0] mb-2">{quickViewProduct.price}</p>
                        <p className="text-gray-500 mb-4">Category: {quickViewProduct.category}</p>
                        <div className="flex items-center mb-4">
                          <label htmlFor="quantity" className="mr-2 font-medium">Quantity:</label>
                          <input
                            id="quantity"
                            type="number"
                            min="1"
                            value={quickViewProduct.qty || 1}
                            onChange={e => setQuickViewProduct({ ...quickViewProduct, qty: Math.max(1, Number(e.target.value)) })}
                            className="w-16 border border-gray-300 rounded px-2 py-1 text-center focus:outline-none"
                          />
                        </div>
                        <button
                          className="w-full py-2 bg-[#6c7ae0] text-white rounded font-bold hover:bg-[#5561b2] transition mb-2 cursor-pointer"
                          onClick={() => {
                            handleAddToCart(quickViewProduct);
                            setQuickViewProduct(null);
                          }}
                        >
                          Add to Cart
                        </button>
                        <button className="w-full py-2 bg-gray-200 text-gray-700 rounded font-bold cursor-pointer hover:bg-gray-300 transition" onClick={() => setQuickViewProduct(null)}>Close</button>
                    </div>
                </div>
            )}
        </section>
    );
}
