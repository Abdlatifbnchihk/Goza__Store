import React, { useEffect, useReducer } from "react";
import { MdClose, MdDelete } from "react-icons/md";


import { cartReducer } from "./Reducer/Cart__Reducer";

export default function Cart({ isOpen, onClose }) {
  const [cartItems, dispatch] = useReducer(cartReducer, []);
  

  useEffect(() => {
    dispatch({ type: 'INIT_CART' });
  }, []);
  
  const total = cartItems.reduce((sum, item) => sum + Number(item.price || 0) * Number(item.qty || 1), 0);
  
  const handleDelete = (id) => {
    dispatch({type:'REMOVE_FROM_CART', payload: id});
  };


  if (!isOpen) return null;
  return (
    <aside className="fixed top-0 right-0 w-96 max-w-full h-screen bg-white shadow-lg z-50 flex flex-col transition-all duration-300 overflow-y-auto scrollbar-hide">
      {/* Close Icon */}
      <button className="absolute top-4 right-4 text-3xl text-gray-700 hover:text-[#6c7ae0] cursor-pointer" onClick={onClose}>
        <MdClose />
      </button>
      <div className="mt-14 px-8 py-6 flex-1 flex flex-col">
        <h1 className="text-2xl font-bold mb-6">Shopping Cart</h1>
        {cartItems.length === 0 ? (
          <p className="text-gray-500">Your cart is empty.</p>
        ) : (
          <div className="space-y-6 flex-1 h-full max-h-[50vh] overflow-y-auto">
            {cartItems.map(item => (
                <div key={item.id} className="flex items-center gap-4 bg-gray-50 rounded p-3">
                    <img src={item.img} alt="image" className="w-16 h-16 object-cover rounded" />
                    <div className="flex-1">
                    <h2 className="font-semibold text-lg">{item.title}</h2>
                    <p className="text-gray-500 text-sm">${Number(item.price || 0)} x {Number(item.qty || 1)}</p>
                    </div>
                    <p className="font-bold text-lg">${(Number(item.price || 0) * Number(item.qty || 1))}</p>
                    <button className="ml-2 text-[20px] cursor-pointer text-gray-400 hover:text-red-500 transition" onClick={() => handleDelete(item.id)} title="Remove">
                    <MdDelete />
                    </button>
                </div>
            ))}
          </div>
        )}
        <div className="mt-8 border-t pt-4">
          <div className="flex justify-between items-center mb-4">
            <span className="font-semibold text-lg">Total:</span>
            <span className="font-bold text-xl text-[#6c7ae0]">${total}</span>
          </div>
          <button className="w-full py-3 bg-[#6c7ae0] text-white font-bold rounded hover:bg-[#5561b2] transition cursor-pointer">Checkout</button>
        </div>
      </div>
    </aside>
  );
}