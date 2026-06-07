import React from 'react';

/**
 * ProductCard Component
 * - Displays individual product information (image, name, price, category)
 * - Shows "Add to Cart" button
 * - Includes hover effects for better UX
 * 
 * Props:
 * @param {number} id - Unique product identifier
 * @param {string} name - Product name
 * @param {number} price - Product price
 * @param {string} category - Product category
 * @param {string} image - Product image URL or emoji
 * @param {function} onAddToCart - Callback function when "Add to Cart" is clicked
 */
const ProductCard = ({ id, name, price, category, image, onAddToCart }) => {
    return (
        <div className="product-card">
            {/* Product Image */}
            <div className="product-image">
                <div className="image-placeholder">{image}</div>
                <span className="category-badge">{category}</span>
            </div>

            {/* Product Information */}
            <div className="product-info">
                <h3 className="product-name">{name}</h3>
                <p className="product-category">Category: {category}</p>

                {/* Price Section */}
                <div className="price-section">
                    <span className="product-price">${price.toFixed(2)}</span>
                    <span className="discount-badge">SALE</span>
                </div>

                {/* Rating (Optional) */}
                <div className="product-rating">
                    <span className="stars">⭐⭐⭐⭐⭐</span>
                    <span className="rating-text">(125 reviews)</span>
                </div>
            </div>

            {/* Add to Cart Button */}
            <button
                className="add-to-cart-btn"
                onClick={() => onAddToCart(id, name, price)}
            >
                🛒 Add to Cart
            </button>
        </div>
    );
};

export default ProductCard;
