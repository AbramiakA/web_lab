import React, { useState, useEffect } from 'react';
import Card from '../components/Card/Card';
import Spinner from '../components/Spinner/Spinner';
import './CatalogPage.css';
import { fetchGems } from '../api/api';

const priceFilters = [
    { label: 'All', value: 'all' },
    { label: 'Under $5000', value: 'under_5000' },
    { label: '$5000 - $9000', value: 'between_5000_9000' },
    { label: 'Over $9000', value: 'over_9000' },
];

const CatalogPage = () => {
    const [gems, setGems] = useState([]);
    const [isLoading, setIsLoading] = useState(true);
    const [searchTerm, setSearchTerm] = useState('');
    const [priceFilter, setPriceFilter] = useState('all');

    useEffect(() => {
        const loadData = async () => {
            setIsLoading(true);

            const params = {};

            if (searchTerm) {
                params.q = searchTerm;
            }

            if (priceFilter === 'under_5000') {
                params.price_lte = 5000;
            } else if (priceFilter === 'between_5000_9000') {
                params.price_gte = 5000;
                params.price_lte = 9000;
            } else if (priceFilter === 'over_9000') {
                params.price_gte = 9000;
            }

            try {
                const data = await fetchGems(params);
                setGems(data);
            } catch (error) {
                console.error("Error fetching data:", error);
            } finally {
                setIsLoading(false);
            }
        };

        loadData();

    }, [searchTerm, priceFilter]);

    const searchChangeHandler = (event) => {
        setSearchTerm(event.target.value);
    };

    const handleFilterChange = (filterValue) => {
        setPriceFilter(filterValue);
    };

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

            {isLoading ? (
                <Spinner />
            ) : (
                <div className="catalog-container">
                    {gems.length > 0 ? (
                        gems.map((gem) => <Card key={gem.id} gem={gem} />)
                    ) : (
                        <p>No gems found matching your criteria.</p>
                    )}
                </div>
            )}
        </div>
    );
};

export default CatalogPage;