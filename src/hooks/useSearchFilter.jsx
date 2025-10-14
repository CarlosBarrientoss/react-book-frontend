import { useState, useEffect } from "react";

function useSearchFilter(data, searchTerm) {
    const [title, setTitle] = useState('');
    const [books, setBooks] = useState([]);  
    const [filteredData, setFilteredData] = useState(data);

    useEffect(() => {
        if (title === '') return; //No buscar si es vacio

        const timeout = setTimeout(() => {
            fetch(`https://openlibrary.org/search.json?title=${query}`)
                .then(res => res.json())
                .then(data => {
                    const results = data.docs.slice(0, 5); // solo 5 libros
                    setBooks(results);
                });
        }, 500); 

        if (searchTerm) {
        const lowerCaseSearchTerm = searchTerm.toLowerCase();
        const filtered = data.filter((item) =>
            item.name.toLowerCase().includes(lowerCaseSearchTerm)
        );
        setFilteredData(filtered);
        } else {
        setFilteredData(data);
        }
  }, [data, searchTerm]);

  return filteredData;
}
