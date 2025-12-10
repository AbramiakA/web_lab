import React from 'react';
import './FeaturedGems.css';

import diamondImg from '../../img/diamond.jpeg';
import rubyImg from '../../img/ruby.jpg';
import sapphireImg from '../../img/sapfir.jpeg';
import emeraldImg from '../../img/smaraht.jpg';

const featuredGems = [
    {
        id: 1,
        name: 'Diamond',
        price: 10000,
        carats: 10,
        img: diamondImg,
    },
    {
        id: 2,
        name: 'Ruby',
        price: 5000,
        carats: 3,
        img: rubyImg,
    },
    {
        id: 3,
        name: 'Sapphire',
        price: 7000,
        carats: 4,
        img: sapphireImg,
    },
    {
        id: 4,
        name: 'Emerald',
        price: 8000,
        carats: 6,
        img: emeraldImg,
    },
];

const FeaturedGems = () => {
    return (
        <section className="featured-gems">
            <h2>Featured Products</h2>
            <div className="cards-container">
                {featuredGems.map((gem) => (
                    <div className="card" key={gem.id}>
                        <img src={gem.img} alt={gem.name} />


                        <p>Carats: {gem.carats}</p>
                        <p>Price: ${gem.price}</p>
                    </div>
                ))}
            </div>
            <button className="view-more-button">View more</button>
        </section>
    );
};

export default FeaturedGems;