import React from 'react';

import { CartContext } from '../context/CartContext';
import { useContext } from 'react';
import './Book.css';
import Book from './Book';
import { useNavigate } from 'react-router-dom';

const CheckoutSummary = () => {

    const { items, clearCart } = useContext(CartContext);
    const navigate = useNavigate()

    const procesarPedido = ()=>{
        if (items.length){
            alert(`El pedido de ${items.length} libros ha sido procesado correctamente`);
            clearCart();
            navigate('/home');
        }else{
            alert("Ningún libro en el carrito")
        }
    }


    return (
        <div>
            <h2>Checkout Summary</h2>
            <button className="btn btn-primary mb-3" onClick={()=>procesarPedido()} >
                Procesar pedido
            </button>
            <div>
                {items.map((item) => (
                    <Book key={item.id} book={item} bookCheckout={true} />
                )) }
            </div>
        </div>
    );
};

export default CheckoutSummary;