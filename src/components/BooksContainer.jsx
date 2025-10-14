import React from 'react';
import { Book } from './Book';
import useBooks from '../hooks/useBooks';

const BooksContainer = () => {
    const { books, loading } = useBooks();
    if (loading) {
        return <div>Loading...</div>;
    }
    return (
        <div>
            <h1>Books</h1>
            {books.map((book) => (
                <Book key={book.id} book={book} bookCheckout={false}/>
            )) }
        </div>
    );
};

export default BooksContainer;