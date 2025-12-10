import React, { useState, useEffect } from 'react';
import './FeaturedGems.css';
import Button from '../UI/Button/Button';
import Card from '../Card/Card';
import Spinner from '../Spinner/Spinner';
import { fetchGems } from '../../api/api'; // Беремо функцію для всіх товарів

const FeaturedGems = () => {
  const [gems, setGems] = useState([]); // Всі товари з сервера
  const [isLoading, setIsLoading] = useState(true);
  const [isExpanded, setIsExpanded] = useState(false);

  useEffect(() => {
    const loadData = async () => {
      setIsLoading(true);
      try {
        // Завантажуємо всі товари, щоб потім їх різати/показувати
        const data = await fetchGems(); 
        setGems(data);
      } catch (error) {
        console.error(error);
      } finally {
        setIsLoading(false);
      }
    };
    loadData();
  }, []);

  const showMoreHandler = () => {
    setIsExpanded((prev) => !prev);
  };

  // Логіка відображення (як у 8-й лабі, але з даними з API)
  const gemsToShow = isExpanded ? gems : gems.slice(0, 4);

  if (isLoading) {
    return <Spinner />;
  }

  return (
    <section className="featured-gems">
      <h2>Featured Products</h2>
      <div className="cards-container">
        {gemsToShow.map((gem) => (
          <Card key={gem.id} gem={gem} />
        ))}
      </div>

      <Button onClick={showMoreHandler}>
        {isExpanded ? 'Show less' : 'View more'}
      </Button>
    </section>
  );
};

export default FeaturedGems;