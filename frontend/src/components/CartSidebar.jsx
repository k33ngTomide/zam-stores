// frontend/src/components/CartSidebar.jsx
import React, { useState } from 'react';
import { useCart } from '../context/CartContext';
import { X, Minus, Plus, ShoppingCart, Trash2 } from 'lucide-react'; 
import Image from 'next/image';

const CartSidebar = () => {
    const { 
        cartItems, 
        totalItems, 
        totalPrice, 
        removeItem, 
        updateQuantity, 
         
    } = useCart();
    
    // State to control sidebar visibility
    const [isOpen, setIsOpen] = useState(false);

    const toggleSidebar = () => setIsOpen(!isOpen);

    return (
        <>
            {/* Floating Cart Button */}
            <button
                className="fixed bottom-6 right-6 z-50 p-4 bg-pink-600 text-white rounded-full shadow-2xl hover:bg-pink-700 transition duration-300 transform hover:scale-105 flex items-center justify-center"
                onClick={toggleSidebar}
                aria-label="Open shopping cart"
            >
                <ShoppingCart size={24} />
                {totalItems > 0 && (
                    <span className="absolute top-0 right-0 inline-flex items-center justify-center px-2 py-1 text-xs font-bold leading-none text-red-100 transform translate-x-1/2 -translate-y-1/2 bg-red-600 rounded-full">
                        {totalItems}
                    </span>
                )}
            </button>

            {/* Sidebar Overlay */}
            <div 
                className={`fixed inset-0 bg-gray-900 bg-opacity-50 z-[90] transition-opacity duration-300 ${isOpen ? 'opacity-100 visible' : 'opacity-0 invisible'}`}
                onClick={toggleSidebar}
            ></div>

            {/* Sidebar Content */}
            <div 
                className={`fixed top-0 right-0 h-full w-full max-w-sm bg-white shadow-2xl z-[100] transform transition-transform duration-300 ease-in-out ${isOpen ? 'translate-x-0' : 'translate-x-full'}`}
            >
                <div className="flex justify-between items-center p-5 border-b border-gray-200">
                    <h2 className="text-2xl font-bold text-gray-800 flex items-center">
                        <ShoppingCart size={24} className="mr-2 text-pink-600" />
                        Your Cart ({totalItems})
                    </h2>
                    <button onClick={toggleSidebar} className="p-2 text-gray-500 hover:text-pink-600 rounded-full transition">
                        <X size={24} />
                    </button>
                </div>

                <div className="p-5 flex flex-col h-[calc(100vh-180px)] overflow-y-auto">
                    {cartItems.length === 0 ? (
                        <div className="text-center py-20 text-gray-500">
                            <ShoppingCart size={48} className="mx-auto mb-4 text-gray-300" />
                            <p className="text-lg">Your cart is empty.</p>
                        </div>
                    ) : (
                        <div className="space-y-4">
                            {cartItems.map(item => (
                                <div key={item._id} className="flex items-center border-b pb-4 last:border-b-0">
                                    <div className="w-16 h-16 bg-gray-100 rounded-lg mr-4 flex-shrink-0 flex items-center justify-center text-xs font-semibold text-gray-600">
                                        <Image
                                            src={item.imageUrl || `https://placehold.co/64x64/E9D5FF/7C3AED?text=${encodeURIComponent(item.name.substring(0, 1))}`}
                                            alt={item.name}
                                            width={64}
                                            height={64}
                                            className="rounded-lg"
                                            style={{ objectFit: 'cover' }}
                                            unoptimized
                                        />
                                    </div>
                                    
                                    <div className="flex-grow">
                                        <h3 className="font-semibold text-gray-800 line-clamp-1">{item.name}</h3>
                                        <p className="text-pink-600 font-bold">N{(item.price * item.qty).toFixed(2)}</p>
                                    </div>

                                    <div className="flex items-center space-x-2 ml-4 flex-shrink-0">
                                        <button 
                                            onClick={() => updateQuantity(item._id, item.qty - 1)}
                                            className="p-1 border rounded-full hover:bg-gray-100 transition"
                                            aria-label="Decrease quantity"
                                        >
                                            <Minus size={16} />
                                        </button>
                                        <span className="w-6 text-center text-sm font-medium">{item.qty}</span>
                                        <button 
                                            onClick={() => updateQuantity(item._id, item.qty + 1)}
                                            className="p-1 border rounded-full hover:bg-gray-100 transition"
                                            aria-label="Increase quantity"
                                        >
                                            <Plus size={16} />
                                        </button>
                                    </div>
                                    <button 
                                        onClick={() => removeItem(item._id)}
                                        className="ml-2 p-1 text-red-500 hover:text-red-700 transition"
                                        aria-label="Remove item"
                                    >
                                        <Trash2 size={20} />
                                    </button>
                                </div>
                            ))}
                        </div>
                    )}
                </div>

                {/* Cart Summary and Checkout */}
                <div className="absolute bottom-0 w-full p-5 bg-white border-t border-gray-200 shadow-t-xl">
                    <div className="flex justify-between font-semibold text-lg mb-4 text-gray-800">
                        <span>Total:</span>
                        <span className="text-pink-600">N{totalPrice.toFixed(2)}</span>
                    </div>
                    
                    <button
                        onClick={() => { console.log('Proceeding to Checkout...'); toggleSidebar(); }}
                        disabled={cartItems.length === 0}
                        className="w-full py-3 bg-green-600 text-white font-bold rounded-lg hover:bg-green-700 transition disabled:bg-gray-400 shadow-lg"
                    >
                        Proceed to Checkout
                    </button>
                </div>
            </div>
        </>
    );
};

export default CartSidebar;