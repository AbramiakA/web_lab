import React from 'react';
import './ItemPage.css';
import { useParams } from 'react-router-dom';
import { allGems } from '../data/gemsData';

const ItemPage = () => {
    const { id } = useParams();
    const gem = allGems.find((gem) => gem.id == id);

    if (!gem) {
        return (
            <div className="item-page">
                <h1>Gem not found</h1>
                <p>Sorry, we couldn't find the gem you're looking for.</p>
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