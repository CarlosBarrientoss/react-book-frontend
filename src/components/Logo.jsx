import React from 'react';
import Logoimg from '../assets/Logo.png';
const Logo = () => {
    return (
        <div className="col-3">
            <a href="/" target="_blank">
                <img src={Logoimg} className="logo img-fluid pt-3 pb-3" alt="logo" />
            </a>
        </div>
    );
};

export default Logo;