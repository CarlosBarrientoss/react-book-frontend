// src/components/BookDetails.jsx
import React, { useContext } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import BookImage from '../assets/placeholder_img.png';
import { books } from '../data/books';
import { CartContext } from '../context/CartContext';
import './BookDetails.css';

// Datos de ejemplo para “Libros destacados”
const featuredBooks = [
    { id: 101, titulo: 'Recién llegado', genero: 'Misterio' },
    { id: 102, titulo: 'Selección del editor', genero: 'Fantasía' },
];

export default function BookDetails() {
    const { bookId } = useParams();
    const navigate = useNavigate();
    const { addToCart } = useContext(CartContext);

    // Busca el libro en tu array real
    const book = books.find(b => b.id === Number(bookId));

    if (!book) {
        return (
            <div className="container py-4">
                <button className="btn btn-link mb-3" onClick={() => navigate(-1)}>
                    ← Volver
                </button>
                <h2>Libro no encontrado</h2>
            </div>
        );
    }

    return (
        <div className="container py-4">
            <button className="btn btn-link mb-3" onClick={() => navigate(-1)}>
                ← Volver
            </button>
            <h1 className="mb-4">{book.titulo}</h1>
            <div className="d-flex align-items-center mb-4">
                <img src={BookImage} alt="Avatar autor" className="rounded-circle me-3 author-avatar" />
                <div>
                    <small className="text-muted">Autor</small>
                    <h5 className="mb-0">{book.autor}</h5>
                </div>
            </div>

            <h6 className="text-uppercase text-muted mb-2">Descripción</h6>
            <div className="card description-card mb-5">
                <div className="row g-0">
                    <div className="col-4">
                        <img src={BookImage} alt="Portada libro" className="img-fluid rounded-start" />
                    </div>
                    <div className="col-8">
                        <div className="card-body">
                            <h6 className="card-title">{book.titulo}</h6>
                            <p className="card-text">{book.descripcion}</p>
                            <ul className="list-unstyled mt-3">
                                <li><strong>Publicado:</strong> {book.fechaPublicacion}</li>
                                <li><strong>Lenguaje:</strong> {book.lenguaje}</li>
                                <li><strong>ISBN:</strong> {book.ISBN}</li>
                                <li><strong>Páginas:</strong> {book.numeroPaginas}</li>
                                <li><strong>Precio:</strong> ${book.price}</li>
                            </ul>
                        </div>
                    </div>
                </div>
            </div>

            <h6 className="text-uppercase text-muted mb-3">Libros destacados</h6>
            <div className="row mb-5">
                {featuredBooks.map(fb => (
                    <div key={fb.id} className="col-6 mb-4">
                        <div className="card featured-card h-100 text-center p-2">
                            <div className="featured-image-placeholder mb-2">
                                {fb.titulo}
                            </div>
                            <h6 className="mb-1">{fb.titulo}</h6>
                            <small className="text-muted d-block mb-2">
                                Género: {fb.genero}
                            </small>
                            <div className="featured-icons">
                                <span role="img" aria-label="carrito">🛒</span>
                                <span role="img" aria-label="favorito">❤️</span>
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            <div className="d-grid gap-2 mb-4">
                <button className="btn btn-outline-primary" onClick={() => {}}>
                    Añadir a la lista de deseos
                </button>
                <button className="btn btn-primary" onClick={() => addToCart(book)} >
                    Añadir al carrito
                </button>
            </div>
        </div>
    );
}
