import React, { useState } from 'react';
import './FeaturedGems.css';
import Button from '../UI/Button/Button';
import Card from '../Card/Card';

import { allGems } from '../../data/gemsData';

const FeaturedGems = () => {
    const [isExpanded, setIsExpanded] = useState(false);

    const showMoreHandler = () => {
        setIsExpanded((prevIsExpanded) => !prevIsExpanded);
    };

    const gemsToShow = isExpanded ? allGems : allGems.slice(0, 4);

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