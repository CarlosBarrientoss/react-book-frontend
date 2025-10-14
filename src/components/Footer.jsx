import React from 'react';
import Logo from '../assets/Logo.png'
const Footer = () => {
    return (
        <footer>
            <div className="container">
                <div className="row justify-content-center">
                    <div className="col-4 p-3">
                        <a href="/" target="_blank">
                            <img src={Logo} className="logo img-fluid" alt="logo" />
                        </a>
                    </div>
                </div>
                <div className="row justify-content-center">
                    <div className="col-12 text-center">
                        <p>&copy; {new Date().getFullYear()} Relatos de Papel. All rights reserved.</p>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;