import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import Book from '../components/Book';
import SearchBar from '../components/SearchBar';
import useBooks from '../hooks/useBooks';

const Home = ({ book }) => {
    const { books, loading } = useBooks();
    const [viewMode, setViewMode] = useState("grid");
    return (
        <main className="home">
            <div className="container">
                <div className="row">
                    <div className="col-12 text-center mt-3 mb-3">
                        <h1>Proyecto transversal del máster:<br /> Relatos de papel</h1>
                        <p>Explora nuestros libros.</p>
                    </div>
                </div>
                {viewMode === "grid"
                    ? books.reduce((rows, book, index) => {
                        if (index % 4 === 0) {
                            //creo un nuevo array de 4 libros
                            const rowBooks = books.slice(index, index + 4);
                            rows.push(
                                <div className="row grid-row" key={`row-${index}`}>
                                    {rowBooks.map((b) => (
                                        <Book key={b.id} book={b} viewMode={viewMode} />
                                    ))}
                                </div>
                            );
                        }
                        return rows;
                    }, [])
                    : books.map((book) => (
                        <Book key={book.id} book={book} viewMode={viewMode} />
                    ))
                }
            </div>
        </main>
    );
};

export default Home;