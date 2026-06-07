import { useState } from "react";
import "./App.css";

function App() {
  const [cartCount, setCartCount] = useState(0);
  const [search, setSearch] = useState("");

  const products = [
    {
      id: 1,
      name: "MacBook Pro",
      category: "Laptop",
      price: 85000,
      image:
        "https://images.unsplash.com/photo-1517336714739-489689fd1ca8?w=500",
    },
    {
      id: 2,
      name: "iPhone 15",
      category: "Mobile",
      price: 65000,
      image:
        "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=500",
    },
    {
      id: 3,
      name: "Sony Headphones",
      category: "Audio",
      price: 5000,
      image:
        "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500",
    },
    {
      id: 4,
      name: "Smart Watch",
      category: "Wearable",
      price: 7000,
      image:
        "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500",
    },
    {
      id: 5,
      name: "Gaming Mouse",
      category: "Accessories",
      price: 2000,
      image:
        "https://images.unsplash.com/photo-1527814050087-3793815479db?w=500",
    },
    {
      id: 6,
      name: "Mechanical Keyboard",
      category: "Accessories",
      price: 4500,
      image:
        "https://images.unsplash.com/photo-1511467687858-23d96c32e4ae?w=500",
    },
  ];

  const addToCart = () => {
    setCartCount(cartCount + 1);
  };

  const filteredProducts = products.filter((product) =>
    product.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div>
      {/* Navbar */}
      <nav className="navbar">
        <h2 className="logo">ShopHub</h2>

        <ul className="nav-links">
          <li>Home</li>
          <li>Products</li>
          <li>Deals</li>
          <li>Contact</li>
        </ul>

        <div className="cart">
          🛒 Cart ({cartCount})
        </div>
      </nav>

      {/* Hero */}
      <section className="hero">
        <div className="hero-content">
          <h1>Welcome to ShopHub</h1>
          <p>Discover amazing products at unbeatable prices.</p>
          <button>Shop Now</button>
        </div>
      </section>

      {/* Search */}
      <div className="search-section">
        <input
          type="text"
          placeholder="Search products..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      {/* Products */}
      <section className="products-section">
        <h2>Featured Products</h2>

        <div className="product-grid">
          {filteredProducts.map((product) => (
            <div className="card" key={product.id}>
              <img src={product.image} alt={product.name} />

              <div className="card-content">
                <h3>{product.name}</h3>
                <p>{product.category}</p>
                <h4>₹{product.price}</h4>

                <button onClick={addToCart}>
                  Add To Cart
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

export default App;