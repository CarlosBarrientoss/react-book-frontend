// src/context/CartContext.jsx
import React, { createContext, useState } from 'react';

export const CartContext = createContext();

export function CartProvider({ children }) {
    const [items, setItems] = useState([]); // array de libros

    const addToCart = book => {
        setItems(prev => [...prev, book]);
    };

    const removeFromCart = book => {
        setItems(items.filter(item => item.id !== book.id))
    };

    const clearCart = () => setItems([]);

    return (
        <CartContext.Provider value={{ items, addToCart, removeFromCart, clearCart }}>
            {children}
        </CartContext.Provider>
    );
}
