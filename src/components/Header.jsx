import React from 'react';
import Logo from '../components/Logo';
import Menu from '../components/Menu';
import ShoppingCartIcon from '../components/ShoppingCartIcon';

const Header = () => {
    return (
        <header>
            <div className="container">
                <div className="row">
                    <Logo />
                    <Menu />                    
                    <ShoppingCartIcon />
                </div>                
            </div>   
        </header>
    );
};

export default Header;