import React, { useState } from 'react';
import './SearchBar.css'
import ViewToggle from './ViewToggle';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';

const SearchBar = ({ value, onChange, viewMode, setViewMode }) => {
    

    return (
        <div className="col-lg-12 pt-3 pb-3">
            <div className="search-bar border-bottom border-body">
                <div className="input-group mb-3" >
                    <button className="btn btn-outline-secondary dropdown-toggle" type="button" data-bs-toggle="dropdown" aria-expanded="false">All</button>
                    <ul className="dropdown-menu">
                        <li><a className="dropdown-item" href="#">Título</a></li>
                        <li><a className="dropdown-item" href="#">Autor</a></li>
                        <li><a className="dropdown-item" href="#">Género</a></li>
                        <li><hr className="dropdown-divider" /></li>
                        <li><a className="dropdown-item" href="#">Separated link</a></li>
                    </ul>                    
                    <input
                        type="text"
                        className="form-control"
                        aria-label="Text input with dropdown button"
                        value={ value }
                        onChange={e => onChange?.(e.target.value)}
                        placeholder="Búsqueda por título"
                    />
                    <ViewToggle viewMode={viewMode} setViewMode={setViewMode} />
                </div>
            </div >
        </div>
    );
};

export default SearchBar;

