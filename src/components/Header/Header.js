import React from 'react';
import './Header.css';
import { Link } from 'react-router-dom';

const Header = () => {
    return (
        <header className="header">
            <div className="header-container">
                <Link to="/" className="logo">
                    💎 GemStore
                </Link>
                <nav className="navigation">
                    <Link to="/">Home</Link>
                    <Link to="/catalog">Catalog</Link>
                </nav>
                <div className="cart-icon">
                    <a href="#">🛒 Cart (0)</a>
                </div>
            </div>
        </header>
    );
};

export default Header;