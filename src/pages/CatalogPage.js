import React, { useState } from 'react';
import Card from '../components/Card/Card';
import './CatalogPage.css';
import { allGems } from '../data/gemsData';

const priceFilters = [
    { label: 'All', value: 'all' },
    { label: 'Under $5000', value: 'under_5000' },
    { label: '$5000 - $9000', value: 'between_5000_9000' },
    { label: 'Over $9000', value: 'over_9000' },
];

const CatalogPage = () => {
    const [searchTerm, setSearchTerm] = useState('');
    const [priceFilter, setPriceFilter] = useState('all');

    const searchChangeHandler = (event) => {
        setSearchTerm(event.target.value);
    };

    const handleFilterChange = (filterValue) => {
        setPriceFilter(filterValue);
    };

    const displayedGems = allGems
        .filter((gem) => {
            return gem.name.toLowerCase().includes(searchTerm.toLowerCase());
        })
        .filter((gem) => {
            if (priceFilter === 'all') {
                return true;
            }
            if (priceFilter === 'under_5000') {
                return gem.price < 5000;
            }
            if (priceFilter === 'between_5000_9000') {
                return gem.price >= 5000 && gem.price <= 9000;
            }
            if (priceFilter === 'over_9000') {
                return gem.price > 9000;
            }
            return true;
        });

    return (
        <div className="catalog-page">
            <h1>Catalog</h1>

            <div className="filter-container">
                <input
                    type="text"
                    className="search-input"
                    placeholder="Search by name..."
                    value={searchTerm}
                    onChange={searchChangeHandler}
                />
            </div>

            <div className="category-filter">
                {priceFilters.map((filter) => (
                    <button
                        key={filter.value}
                        className={`category-button ${priceFilter === filter.value ? 'active' : ''
                            }`}
                        onClick={() => handleFilterChange(filter.value)}
                    >
                        {filter.label}
                    </button>
                ))}
            </div>

            <div className="catalog-container">
                {displayedGems.map((gem) => (
                    <Card key={gem.id} gem={gem} />
                ))}
            </div>
        </div>
    );
};

export default CatalogPage;