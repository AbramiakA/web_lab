import React from 'react';
import Card from '../components/Card/Card';
import './CatalogPage.css';

import diamondImg from '../img/diamond.jpeg';
import rubyImg from '../img/ruby.jpg';
import sapphireImg from '../img/sapfir.jpeg';
import emeraldImg from '../img/smaraht.jpg';
import ametystImg from '../img/ametyst.jpg';
import topazImg from '../img/topaz.jpg';



const catalogGems = [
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
    {
        id: 5,
        name: 'Amethyst',
        price: 4000,
        carats: 2,
        img: ametystImg,
    },
    {
        id: 6,
        name: 'Topaz',
        price: 3000,
        carats: 1,
        img: topazImg,
    },
    {
        id: 7,
        name: 'Star Sapphire',
        price: 12000,
        carats: 8,
        img: sapphireImg,
    },
    {
        id: 8,
        name: 'Dark Emerald',
        price: 9000,
        carats: 7,
        img: emeraldImg,
    },
];

const CatalogPage = () => {
    return (
        <div className="catalog-page">
            <h1>Catalog</h1>

            <div className="catalog-container">
                {catalogGems.map((gem) => (
                    <Card key={gem.id} gem={gem} />
                ))}
            </div>
        </div>
    );
};

export default CatalogPage;