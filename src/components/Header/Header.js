import React from 'react';
import './Header.css';
import { Link } from 'react-router-dom';
import { useSelector } from 'react-redux'; 

const Header = () => {
  // Дістаємо список товарів зі складу
  const cartItems = useSelector((state) => state.cart.cartItems);
  
  // Рахуємо загальну кількість штук
  const totalCount = cartItems.reduce((total, item) => total + item.quantity, 0);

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
          <Link to="/cart">🛒 Cart ({totalCount})</Link>
        </div>
      </div>
    </header>
  );
};

export default Header;