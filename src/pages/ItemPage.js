import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import Spinner from '../components/Spinner/Spinner';
import './ItemPage.css';
import { fetchGemById } from '../api/api';

import { useDispatch } from 'react-redux';
import { addItemToCart } from '../redux/cartSlice';

const ItemPage = () => {
  const { id } = useParams();
  const [gem, setGem] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  // ФУНКЦІЯ DISPATCH
  const dispatch = useDispatch();

  useEffect(() => {
    const loadGem = async () => {
      setIsLoading(true);
      try {
        const data = await fetchGemById(id);
        setGem(data);
      } catch (error) {
        console.error("Error fetching gem:", error);
      } finally {
        setIsLoading(false);
      }
    };

    loadGem();
  }, [id]);

  const handleAddToCart = () => {
    if (gem) {
      dispatch(addItemToCart(gem)); // Відправляємо товар на склад
      alert(`${gem.name} added to cart!`); // Тимчасове повідомлення
    }
  };

  if (isLoading) {
    return <Spinner />;
  }

  if (!gem) {
    return (
      <div className="item-page">
        <h1>Gem not found</h1>
        <p>Sorry, we couldn't find the gem details.</p>
      </div>
    );
  }

  return (
    <div className="item-page">
      <h1>{gem.name}</h1>
      <div className="item-content">
        <div className="item-image-container">
          <img src={gem.img} alt={gem.name} className="item-image" />
        </div>
        <div className="item-details">
          <p className="item-price">Price: ${gem.price}</p>
          <p className="item-carats">Carats: {gem.carats}</p>
          <p className="item-description">{gem.description}</p>
          
          <button className="add-to-cart-button" onClick={handleAddToCart}>
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  );
};

export default ItemPage;