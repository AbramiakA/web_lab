import React from 'react';
import './Header.css';

const Header = () => {
    return (
        <header className="header">
            <div className="header-container">
                <div className="logo">💎 GemStore</div>
                <nav className="navigation">
                    <a href="#">Home</a>
                    <a href="#">Catalog</a>
                </nav>
                <div className="cart-icon">
                    <a href="#">🛒 Cart (0)</a>
                </div>
            </div>
        </header>
    );
};

export default Header;