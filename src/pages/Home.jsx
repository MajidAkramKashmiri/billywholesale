import { Link } from 'react-router-dom';
import { FiArrowRight, FiTruck, FiShield, FiRefreshCw, FiHeadphones } from 'react-icons/fi';
import ProductCard from '../components/ProductCard';
import products from '../data/products';

export default function Home() {
  const featured = products.slice(0, 8);

  return (
    <>
      {/* HERO */}
      <section className="hero">
        <div className="hero-bg">
          <img
            src="https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=1600&h=900&fit=crop"
            alt="Gym training"
          />
        </div>
        <div className="hero-overlay" />
        <div className="hero-content">
          <span className="hero-tag">New Collection 2026</span>
          <h1>Train Hard.<br />Look Harder.</h1>
          <p>
            Premium performance apparel engineered for athletes who demand more.
            Built for the gym. Styled for the street.
          </p>
          <div className="hero-buttons">
            <Link to="/shop" className="btn btn-primary">Shop Now <FiArrowRight /></Link>
            <Link to="/shop?category=Men" className="btn btn-outline">Men's Collection</Link>
          </div>
        </div>
      </section>

      {/* FEATURES BAR */}
      <section className="features-bar">
        <div className="container">
          <div className="features-grid">
            <div className="feature-item">
              <div className="feature-icon"><FiTruck /></div>
              <h4>Free Shipping</h4>
              <p>On orders over $99</p>
            </div>
            <div className="feature-item">
              <div className="feature-icon"><FiShield /></div>
              <h4>Premium Quality</h4>
              <p>Performance-tested fabrics</p>
            </div>
            <div className="feature-item">
              <div className="feature-icon"><FiRefreshCw /></div>
              <h4>30-Day Returns</h4>
              <p>Hassle-free returns</p>
            </div>
            <div className="feature-item">
              <div className="feature-icon"><FiHeadphones /></div>
              <h4>24/7 Support</h4>
              <p>Dedicated customer care</p>
            </div>
          </div>
        </div>
      </section>

      {/* CATEGORIES */}
      <section className="section">
        <div className="container">
          <div className="section-header">
            <h2>Shop By Category</h2>
            <p>Find the perfect gear for your training style</p>
            <div className="accent-line" />
          </div>
          <div className="categories-grid">
            <Link to="/shop?category=Men" className="category-card">
              <img
                src="https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?w=600&h=800&fit=crop"
                alt="Men's Collection"
              />
              <div className="category-card-overlay">
                <h3>Men</h3>
                <span className="shop-link">Shop Collection <FiArrowRight /></span>
              </div>
            </Link>
            <Link to="/shop?category=Women" className="category-card">
              <img
                src="https://images.unsplash.com/photo-1518310383802-640c2de311b2?w=600&h=800&fit=crop"
                alt="Women's Collection"
              />
              <div className="category-card-overlay">
                <h3>Women</h3>
                <span className="shop-link">Shop Collection <FiArrowRight /></span>
              </div>
            </Link>
            <Link to="/shop?category=Accessories" className="category-card">
              <img
                src="https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=600&h=800&fit=crop"
                alt="Accessories"
              />
              <div className="category-card-overlay">
                <h3>Accessories</h3>
                <span className="shop-link">Shop Collection <FiArrowRight /></span>
              </div>
            </Link>
          </div>
        </div>
      </section>

      {/* FEATURED PRODUCTS */}
      <section className="section" style={{ background: 'var(--dark)' }}>
        <div className="container">
          <div className="section-header">
            <h2>Featured Products</h2>
            <p>Our top picks for peak performance</p>
            <div className="accent-line" />
          </div>
          <div className="products-grid">
            {featured.map(product => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
          <div style={{ textAlign: 'center', marginTop: 40 }}>
            <Link to="/shop" className="btn btn-outline">View All Products <FiArrowRight /></Link>
          </div>
        </div>
      </section>

      {/* FEATURED BANNER */}
      <section className="featured-banner">
        <img
          src="https://images.unsplash.com/photo-1517836357463-d25dfeac3438?w=1600&h=700&fit=crop"
          alt="Training banner"
        />
        <div className="featured-banner-overlay">
          <div className="featured-banner-content">
            <h2>Wholesale Pricing Available</h2>
            <p>
              Partner with Billy Wholesale for competitive bulk pricing.
              We support distribution across major e-commerce platforms including Walmart Marketplace.
            </p>
            <Link to="/contact" className="btn btn-primary">Get In Touch <FiArrowRight /></Link>
          </div>
        </div>
      </section>

      {/* BRAND STORY */}
      <section className="section brand-story">
        <div className="container">
          <div className="brand-story-grid">
            <div className="brand-story-content">
              <h2>Our Mission</h2>
              <p>
                Billy Wholesale is committed to delivering performance-driven athletic apparel
                designed for comfort, durability, and modern style.
              </p>
              <p>
                We serve retailers and marketplace partners with reliable supply and competitive
                wholesale pricing. Our mission is to provide high-quality, affordable fitness
                products to retailers, online marketplaces, and bulk buyers.
              </p>
              <div className="brand-stats">
                <div className="stat">
                  <h3>500+</h3>
                  <p>Products</p>
                </div>
                <div className="stat">
                  <h3>10K+</h3>
                  <p>Happy Customers</p>
                </div>
                <div className="stat">
                  <h3>50+</h3>
                  <p>Retail Partners</p>
                </div>
              </div>
            </div>
            <div className="brand-story-image">
              <img
                src="https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?w=600&h=700&fit=crop"
                alt="Brand story"
              />
            </div>
          </div>
        </div>
      </section>

      {/* NEWSLETTER */}
      <section className="section newsletter">
        <div className="container">
          <h2>Join The Movement</h2>
          <p>Subscribe for exclusive drops, wholesale deals, and early access</p>
          <form className="newsletter-form" onSubmit={(e) => e.preventDefault()}>
            <input type="email" placeholder="Enter your email address" required />
            <button type="submit" className="btn btn-primary">Subscribe</button>
          </form>
        </div>
      </section>
    </>
  );
}
