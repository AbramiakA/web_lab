import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import Spinner from '../components/Spinner/Spinner';
import './ItemPage.css';
import { fetchGemById } from '../api/api'; // Імпортуємо нову функцію

const ItemPage = () => {
  const { id } = useParams();
  const [gem, setGem] = useState(null); // Стан для товару
  const [isLoading, setIsLoading] = useState(true); // Стан для спінера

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
          <button className="add-to-cart-button">Add to Cart</button>
        </div>
      </div>
    </div>
  );
};

export default ItemPage;