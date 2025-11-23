// frontend/src/context/CartContext.js
import React, { createContext, useContext, useState, useEffect } from 'react';

// Create the context
const CartContext = createContext();

// Custom hook to use the cart context
export const useCart = () => {
    return useContext(CartContext);
};

export const CartProvider = ({ children }) => {
    const [cartItems, setCartItems] = useState(() => {
        if (typeof window !== 'undefined') {
            const storedCart = localStorage.getItem('cartItems');
            return storedCart ? JSON.parse(storedCart) : [];
        }
        return [];
    });

    useEffect(() => {
        if (typeof window !== 'undefined') {
            localStorage.setItem('cartItems', JSON.stringify(cartItems));
        }
    }, [cartItems]);

    // --- Core Cart Actions ---

    const addItem = (product, quantity = 1) => {
        const itemExists = cartItems.find(item => item._id === product._id);

        if (itemExists) {
            setCartItems(
                cartItems.map(item =>
                    item._id === product._id
                        ? { ...item, qty: item.qty + quantity }
                        : item
                )
            );
        } else {
            setCartItems([...cartItems, { ...product, qty: quantity }]);
        }
    };

    const removeItem = (id) => {
        setCartItems(cartItems.filter(item => item._id !== id));
    };

    const updateQuantity = (id, newQty) => {
        // If the new quantity is 0 or less, remove the item
        if (newQty <= 0) {
            removeItem(id);
            return;
        }

        setCartItems(
            cartItems.map(item =>
                item._id === id
                    ? { ...item, qty: newQty }
                    : item
            )
        );
    };

    const clearCart = () => {
        setCartItems([]);
    };

    // Calculate totals
    const totalItems = cartItems.reduce((acc, item) => acc + item.qty, 0);
    const totalPrice = cartItems.reduce((acc, item) => acc + item.price * item.qty, 0);

    const value = {
        cartItems,
        totalItems,
        totalPrice,
        addItem,
        removeItem,
        updateQuantity,
        clearCart,
    };

    return (
        <CartContext.Provider value={value}>
            {children}
        </CartContext.Provider>
    );
};