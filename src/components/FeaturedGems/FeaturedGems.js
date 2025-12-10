import React from 'react';
import './FeaturedGems.css';
import Button from '../UI/Button/Button';
import Card from '../Card/Card';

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
                    <Card key={gem.id} gem={gem} />
                ))}
            </div>
            <Button>View more</Button>
        </section>
    );
};

export default FeaturedGems;