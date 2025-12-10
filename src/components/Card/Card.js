import React from 'react';
import './Card.css';
import { Link } from 'react-router-dom';

const Card = (props) => {
    const { gem } = props;

    return (
        <Link to={`/catalog/${gem.id}`} className="card-link">
            <div className="card">
                <img src={gem.img} alt={gem.name} className="card-image" />
                <h4 className="card-name">{gem.name}</h4>
                <p className="card-info">Carats: {gem.carats}</p>
                <p className="card-info">Price: ${gem.price}</p>
            </div>
        </Link>
    );
};

export default Card;