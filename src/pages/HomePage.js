import React from 'react';
import HeroBanner from '../components/HeroBanner/HeroBanner';
import FeaturedGems from '../components/FeaturedGems/FeaturedGems';

const HomePage = () => {
    return (
        <div className="homepage">
            <HeroBanner />
            <FeaturedGems />
        </div>
    );
};

export default HomePage;