import React from 'react';
import './Card.css';

const Card = (props) => {
    const { gem } = props;

    return (
        <div className="card">
            <img src={gem.img} alt={gem.name} className="card-image" />
            <h4 className="card-name">{gem.name}</h4>
            <p className="card-info">Carats: {gem.carats}</p>
            <p className="card-info">Price: ${gem.price}</p>
        </div>
    );
};

export default Card;