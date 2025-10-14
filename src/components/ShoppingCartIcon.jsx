// src/components/ShoppingCartIcon.jsx
import React, { useContext } from 'react';
import { CartContext } from '../context/CartContext';
import { Link } from 'react-router-dom';

const ShoppingCartIcon = () => {
    const { items } = useContext(CartContext);
    const count = items.length;

    return (
        <div className="col-2">
            <div className="shopping-cart-wrapper text-center mt-2 position-relative">
                <Link to="/checkout">
                    <i className="shopping-cart-icon ">🛒</i>
                </Link>
                <span className="shopping-cart-badge badge text-bg-secondary position-absolute top-3">
          {count}
        </span>
            </div>
        </div>
    );
};

export default ShoppingCartIcon;
