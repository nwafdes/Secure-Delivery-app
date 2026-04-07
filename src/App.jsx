import React from 'react';
import { Search, ShoppingBag, User, Utensils, Star, Clock, ArrowRight, Instagram, Twitter, Facebook } from 'lucide-react';

// Random aesthetic dummy data
const CATEGORIES = [
  { id: 1, name: 'Gourmet Burgers', icon: '🍔' },
  { id: 2, name: 'Artisan Pizza', icon: '🍕' },
  { id: 3, name: 'Fresh Sushi', icon: '🍣' },
  { id: 4, name: 'Vegan Bowls', icon: '🥗' },
  { id: 5, name: 'Specialty Coffee', icon: '☕' },
  { id: 6, name: 'Fine Desserts', icon: '🍰' },
];

const RESTAURANTS = [
  {
    id: 1,
    name: 'Noir Steakhouse',
    image: 'https://images.unsplash.com/photo-1544025162-d76694265947?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    tags: ['Steak', 'Premium'],
    time: '30-45 min',
    rating: '4.9',
    price: '$$$$'
  },
  {
    id: 2,
    name: 'The Charcoal Grid',
    image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    tags: ['Burgers', 'American'],
    time: '20-35 min',
    rating: '4.7',
    price: '$$'
  },
  {
    id: 3,
    name: 'Onyx Sushi Bar',
    image: 'https://images.unsplash.com/photo-1553621042-f6e147245754?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    tags: ['Japanese', 'Sushi'],
    time: '40-55 min',
    rating: '4.8',
    price: '$$$'
  },
  {
    id: 4,
    name: 'Monochrome Pasta',
    image: 'https://images.unsplash.com/photo-1473093295043-cdd812d0e601?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    tags: ['Italian', 'Pasta'],
    time: '25-40 min',
    rating: '4.6',
    price: '$$'
  },
  {
    id: 5,
    name: 'Shadow Greens',
    image: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    tags: ['Healthy', 'Vegan'],
    time: '15-25 min',
    rating: '4.9',
    price: '$$$'
  },
  {
    id: 6,
    name: 'Midnight Bakery',
    image: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    tags: ['Desserts', 'Bakery'],
    time: '15-30 min',
    rating: '4.8',
    price: '$'
  }
];

function App() {
  return (
    <div className="app-container">
      {/* Navigation */}
      <nav className="navbar">
        <div className="nav-brand">
          <Utensils size={32} />
          <span>Gourmet<span style={{ color: '#a0a0a0' }}>Drop</span></span>
        </div>
        
        <div className="search-bar">
          <Search size={18} color="#a0a0a0" />
          <input type="text" placeholder="Search for luxury meals..." />
        </div>

        <div className="nav-actions">
          <button className="icon-btn">
            <User size={24} />
          </button>
          <button className="icon-btn">
            <ShoppingBag size={24} />
            <span className="cart-badge">3</span>
          </button>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="hero">
        <div className="hero-content">
          <div className="hero-tag">Premium Delivery</div>
          <h1>Experience Culinary<br />Excellence at Home.</h1>
          <p>
            Curated dishes from top-tier restaurants delivered with precision. 
            Elevate your dining experience with our exclusive dark-themed delivery app.
          </p>
          <button className="cta-button">
            Explore Menu <ArrowRight size={20} />
          </button>
        </div>
        <div className="hero-image-wrapper">
          <img 
            src="https://images.unsplash.com/photo-1504674900247-0877df9cc836?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" 
            alt="Delicious gourmet food presentation" 
            className="hero-image"
          />
        </div>
      </section>

      {/* Categories Section */}
      <section className="categories">
        <h2 className="section-title">Explore Categories</h2>
        <div className="category-list">
          {CATEGORIES.map(cat => (
            <div key={cat.id} className="category-card">
              <div style={{ fontSize: '2.5rem' }}>{cat.icon}</div>
              <span style={{ fontWeight: 600 }}>{cat.name}</span>
            </div>
          ))}
        </div>
      </section>

      {/* Restaurants Section */}
      <section className="restaurants">
        <h2 className="section-title">Exclusive Partners</h2>
        <div className="restaurant-grid">
          {RESTAURANTS.map(restaurant => (
            <div key={restaurant.id} className="restaurant-card">
              <div className="card-img-wrapper">
                <img src={restaurant.image} alt={restaurant.name} className="card-img" />
                <div className="card-overlay">
                  <Star size={14} fill="white" /> Featured
                </div>
              </div>
              <div className="card-content">
                <div className="card-header">
                  <h3 className="card-title">{restaurant.name}</h3>
                  <div className="card-rating">
                    <Star size={14} fill="currentColor" /> {restaurant.rating}
                  </div>
                </div>
                <div className="card-meta">
                  <span>{restaurant.tags.join(' • ')}</span>
                  <span><Clock size={16} /> {restaurant.time}</span>
                </div>
                <div className="card-footer">
                  <span style={{ fontWeight: 800, fontSize: '1.2rem'}}>{restaurant.price}</span>
                  <button className="order-btn">Order Now</button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer>
        <div className="footer-logo">
          <Utensils size={32} /> GourmetDrop
        </div>
        <div className="footer-links">
          <a href="#">About Us</a>
          <a href="#">Careers</a>
          <a href="#">Partner With Us</a>
          <a href="#">Privacy Policy</a>
          <a href="#">Terms of Service</a>
        </div>
        <div className="footer-socials">
          <a href="#" className="social-btn"><Instagram size={20} /></a>
          <a href="#" className="social-btn"><Twitter size={20} /></a>
          <a href="#" className="social-btn"><Facebook size={20} /></a>
        </div>
        <div className="copyright">
          © {new Date().getFullYear()} GourmetDrop. All rights reserved. Built for DevOps App project.
        </div>
      </footer>
    </div>
  );
}

export default App;
