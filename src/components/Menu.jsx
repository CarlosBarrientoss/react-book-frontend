import React, { useState } from 'react';
import { Link } from 'react-router-dom';

const Menu = () => {

    const [isNavCollapsed, setIsNavCollapsed] = useState(true);

    const handleNavCollapse = () => setIsNavCollapsed(!isNavCollapsed);


    return (
        <div className="col-6">
            <nav className="navbar navbar-expand-lg"> 
                <button 
                    className="navbar-toggler" 
                    type="button" 
                    data-bs-toggle="collapse" 
                    data-bs-target="#navbarNav" 
                    aria-controls="navbarNav" 
                    aria-expanded={!isNavCollapsed ? true : false} 
                    aria-label="Toggle navigation" 
                    onClick={handleNavCollapse}
                >
                    <span className="navbar-toggler-icon"></span>
                </button>
                <div className={`${isNavCollapsed ? 'collapse' : ''} navbar-collapse m-2`} id="navbarNav">
                    <nav>
                        <ul className="navbar-nav me-auto mb-2 mb-lg-0">
                            <li className="nav-item" onClick={()=> setIsNavCollapsed(!isNavCollapsed)}><Link className="nav-link" to="/home">Home</Link></li>
                            <li className="nav-item" onClick={()=> setIsNavCollapsed(!isNavCollapsed)}><Link className="nav-link" to="/books">Libros</Link></li>
                            {/* <li className="nav-item" onClick={()=> setIsNavCollapsed(!isNavCollapsed)}><Link className="nav-link" to="/profile">Mi Perfil</Link></li> */}
                            {/* <li className="nav-item" onClick={()=> setIsNavCollapsed(!isNavCollapsed)}><Link className="nav-link" to="/login">Login</Link></li> */}
                        </ul> 
                    </nav>
                </div>
            </nav>
        </div>
    );
};

export default Menu;