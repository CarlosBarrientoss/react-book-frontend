// src/components/Book.jsx
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Bookimage from '../assets/placeholder_img.png';
import { CartContext } from '../context/CartContext';
import { useContext } from 'react';
import './Book.css';

const Book = ({ book, viewMode, bookCheckout }) => {
    console.log("Viewmode", viewMode);
    const isGrid = viewMode === "grid";
    const navigate = useNavigate();
    const { addToCart, removeFromCart } = useContext(CartContext);

    
    return (
        <div className={isGrid ? "col-lg-3 col-12 mb-3" : "col-12" }> 
            <div className="card mb-3">
                <div className="card-body">
                    <div className="row book">
                        <div className={isGrid ? "col-12" : "col-lg-3 col-12 mb-4 mb-lg-0"}>
                            <div className="book_image">
                                <a onClick={() => navigate(`/books/${book.id}`)}>
                                    <img src={Bookimage} className="img-fluid" alt="Imagen del libro" />
                                </a>
                            </div>
                        </div>
                        <div className={isGrid ? "col-12" : "col-lg-6 col-12 mb-4 mb-lg-0"}>
                            <h3 className="book_title">{book.titulo}</h3>
                            <div className="book_reviews d-flex flex-row">
                                <div className="mb-1 me-2">
                                    <i className="star">&#9733;</i>
                                    <i className="star">&#9733;</i>
                                    <i className="star">&#9733;</i>
                                    <i className="star">&#9733;</i>
                                    <i className="star">&#9733;</i>
                                </div>
                            </div>
                            <div className={isGrid ? "visually-hidden" : "book_details"}>
                                <span className="book_details_author">{book.autor}</span><br />
                                <span className="book_details_description">{book.descripcion}</span><br />
                                <span className="book_details_status"></span><br />
                            </div>
                        </div>
                        <div className={isGrid ? "col-12" : "col-lg-3 col-12 mb-4 mb-lg-0"}>
                            <div className="d-flex flex-column mb-3"><span className="book__price"> ${book.price} </span></div>
                            <div className="d-flex flex-column book_buttons">
                                {
                                    !bookCheckout?(
                                        <>
                                            <button className="btn btn-info mb-3 book_buttons_details" onClick={() => navigate(`/books/${book.id}`)} >
                                                Ver Detalles
                                            </button>
                                            <button className="btn btn-warning mb-3 book_buttons_addcart" onClick={() => addToCart(book)} >
                                                Agregar al carrito
                                            </button>
                                        </>
                                    )
                                    :
                                    (
                                        <>
                                            <button className="btn btn-danger mb-3" onClick={() => removeFromCart(book)} >
                                                Eliminar del carrito
                                            </button>
                                        </>
                                    )
                                }
                                

                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Book;
