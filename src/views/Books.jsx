import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import Book from '../components/Book';
import SearchBar from '../components/SearchBar';
import useBooks from '../hooks/useBooks';

const Books = ({ book }) => {
    const { books, loading } = useBooks();
    const [viewMode, setViewMode] = useState("list"); /*Seteamos List por default */
      /*Title search */
    const [searchTerm, setSearchTerm] = useState(''); /*Setearlo vacio para el loading inicial*/
    const [filteredBooks, setFilteredBooks] = useState(books);
 
    //console.log("Books", books);
    useEffect(() => {
        if (searchTerm.trim() === "") {
            setFilteredBooks([]);
        } else {
            const results = books.filter(book =>
                book.titulo?.toLowerCase().includes(searchTerm.toLowerCase())
            );
            //console.log("Results", results);
            setFilteredBooks(results);
        }      
    }, [searchTerm, books]);   
    
    /*Condicionales de acuerdo al filtro, view mode o el default list*/
    const renderBooks = () => {
        console.log("viewMode dentro de la funcion:", viewMode);
        console.log("books filtrados :", filteredBooks);

        const isSearching = searchTerm.trim().length > 0;
        
        if (isSearching && filteredBooks.length > 0) {
            return filteredBooks.map(book => (
                <Book key={book.id} book={book} viewMode={viewMode} bookCheckout={false} />
            ));
        }

        if (viewMode === 'grid') {
            return books.reduce((rows, book, index) => {
                if (index % 4 === 0) {
                    const rowBooks = books.slice(index, index + 4);
                    rows.push(
                        <div className="row grid-row" key={`row-${index}`}>
                            {rowBooks.map((b) => (
                                <Book key={b.id} book={b} viewMode={viewMode} bookCheckout={false} />
                            ))}
                        </div>
                    );
                }
                return rows;
            }, []);
        }
     
        
        return books.map(book => (
            <Book key={book.id} book={book} viewMode={viewMode} bookCheckout={false} />
        ));
    };

    if (loading) {
        return <div>Loading...</div>;
    }
   
   
    return (
        <>
            <SearchBar value={searchTerm} onChange={setSearchTerm} viewMode={viewMode} setViewMode={setViewMode}  />
            
            <h1>Libros</h1>
         
            <div className="books-container">
                {renderBooks()}
            </div>

        </>
    );       

};

export default Books;