import React from 'react';

/**
 * Hero Component
 * - Displays promotional banner at the top of the page
 * - Includes a search bar to filter products
 * 
 * Props:
 * @param {string} searchValue - The current search input value
 * @param {function} onSearchChange - Callback function when search input changes
 */
const Hero = ({ searchValue, onSearchChange }) => {
    return (
        <section className="hero">
            <div className="hero-content">
                {/* Promotional Text */}
                <h2 className="hero-title">Welcome to ShopHub</h2>
                <p className="hero-subtitle">
                    Discover amazing products at unbeatable prices.
                    <br />
                    Exclusive deals just for you!
                </p>
                <p className="hero-discount">🎉 UP TO 50% OFF ON SELECTED ITEMS 🎉</p>

                {/* Search Bar */}
                <div className="search-container">
                    <input
                        type="text"
                        className="search-bar"
                        placeholder="Search products... (e.g., laptop, phone, watch)"
                        value={searchValue}
                        onChange={(e) => onSearchChange(e.target.value)}
                    />
                    <button className="search-btn">Search</button>
                </div>
            </div>
        </section>
    );
};

export default Hero;
