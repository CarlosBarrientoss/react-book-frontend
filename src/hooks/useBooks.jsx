import React, { useState, useEffect } from 'react';
import { books as booksData } from '../data/books.jsx';

const useBooks = () => {
    const [books, setBooks] = useState(booksData.slice(0, 10));
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const fetchBooks = async () => {
            setLoading(true);
            try {
                // Simulate a network request
                await new Promise((resolve) => setTimeout(resolve, 1000));
                setBooks(booksData);
            } catch (err) {
                setError(err.message || "Ocurrió un error al cargar los libros.");
            } finally {
                setLoading(false);
            }
        };

        fetchBooks();
    }, []);

    return { books, loading, error };
}
export default useBooks;
