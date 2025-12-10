import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { Link } from 'react-router-dom';
import './CartPage.css';
import {
    removeItemFromCart,
    increaseQuantity,
    decreaseQuantity
} from '../redux/cartSlice';

const CartPage = () => {
    //вичитую дані з складу
    const cartItems = useSelector((state) => state.cart.cartItems);
    const dispatch = useDispatch();

    //рахую ксть
    const totalAmount = cartItems.reduce((total, item) => {
        return total + item.price * item.quantity;
    }, 0);

    return (
        <div className="cart-page">
            <h1>Shopping Cart</h1>

            {cartItems.length === 0 ? (
                <div className="empty-cart">
                    <p>Your cart is empty.</p>
                    <Link to="/catalog" className="back-btn">Go to Catalog</Link>
                </div>
            ) : (
                <div className="cart-content">
                    <div className="cart-items">
                        {cartItems.map((item) => (
                            <div key={item.id} className="cart-item">
                                <img src={item.img} alt={item.name} className="cart-item-img" />

                                <div className="cart-item-info">
                                    <h3>{item.name}</h3>
                                    <p>Price: ${item.price}</p>
                                </div>

                                <div className="cart-item-controls">
                                    <button onClick={() => dispatch(decreaseQuantity(item.id))}>-</button>
                                    <span>{item.quantity}</span>
                                    <button onClick={() => dispatch(increaseQuantity(item.id))}>+</button>
                                </div>

                                <div className="cart-item-total">
                                    ${item.price * item.quantity}
                                </div>

                                <button
                                    className="remove-btn"
                                    onClick={() => dispatch(removeItemFromCart(item.id))}
                                >
                                    ×
                                </button>
                            </div>
                        ))}
                    </div>

                    <div className="cart-summary">
                        <h2>Total Amount:</h2>
                        <div className="total-price">${totalAmount}</div>
                        <div className="summary-buttons">
                            <Link to="/catalog" className="back-btn">Back to Catalog</Link>
                            <button className="checkout-btn">Continue</button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default CartPage;