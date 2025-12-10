import React from 'react';
import './HeroBanner.css';
import heroImage from '../../img/all-gems.jpg';

const HeroBanner = () => {
    return (
        <section className="hero-banner">
            <img
                src={heroImage}
                alt="Collection of gemstones"
                className="hero-image"
            />

            <div className="hero-content">
                <h1>Welcome to GemStore</h1>
                <p>
                    Discover the world's most exquisite gemstones. Browse our
                    collection of certified diamonds, rubies, sapphires, and more.
                </p>
            </div>
        </section>
    );
};

export default HeroBanner;