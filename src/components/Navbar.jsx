import React from 'react';

/**
 * Navbar Component
 * - Displays the website logo/brand name
 * - Shows the shopping cart counter
 * - Responsive navigation bar
 * 
 * Props:
 * @param {number} cartCount - The total number of items in the shopping cart
 */
const Navbar = ({ cartCount }) => {
    return (
        <nav className="navbar">
            <div className="navbar-container">
                {/* Brand/Logo Section */}
                <div className="navbar-brand">
                    <h1 className="brand-name">🛍️ ShopHub</h1>
                    <p className="brand-tagline">Modern E-Commerce Store</p>
                </div>

                {/* Navigation Links */}
                <ul className="nav-links">
                    <li><a href="#home">Home</a></li>
                    <li><a href="#products">Products</a></li>
                    <li><a href="#about">About</a></li>
                    <li><a href="#contact">Contact</a></li>
                </ul>

                {/* Shopping Cart Counter */}
                <div className="cart-section">
                    <button className="cart-btn">
                        <span className="cart-icon">🛒</span>
                        <span className="cart-text">Cart</span>
                        <span className="cart-count">{cartCount}</span>
                    </button>
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
