import { Link } from 'react-router-dom';
import { FiTarget, FiAward, FiGlobe, FiArrowRight } from 'react-icons/fi';

export default function About() {
  return (
    <>
      <section className="page-hero">
        <img
          src="https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=1600&h=400&fit=crop"
          alt="About Us"
        />
        <div className="page-hero-overlay" />
        <div className="page-hero-content">
          <h1>About Us</h1>
          <div className="breadcrumb">
            <Link to="/">Home</Link> / <span className="current">About</span>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="about-mission">
            <div className="about-mission-text">
              <h2>Our Story</h2>
              <p>
                Founded by Bilal Ali, Billy Wholesale is a wholesale and online retail supplier
                of fitness apparel and activewear. We specialize in gym wear, performance clothing,
                and athletic essentials for men and women.
              </p>
              <p>
                With a passion for fitness and a vision for accessible premium activewear, Bilal
                built Billy Wholesale to deliver performance-driven athletic apparel designed for
                comfort, durability, and modern style. We serve retailers and marketplace partners
                with reliable supply and competitive wholesale pricing.
              </p>
              <p>
                Our mission is to provide high-quality, affordable fitness products to retailers,
                online marketplaces, and bulk buyers. We support distribution across major
                e-commerce platforms including Walmart Marketplace.
              </p>
              <Link to="/contact" className="btn btn-primary" style={{ marginTop: 20 }}>
                Get In Touch <FiArrowRight />
              </Link>
            </div>
            <div style={{ height: 500, overflow: 'hidden' }}>
              <img
                src="https://images.unsplash.com/photo-1526506118085-60ce8714f8c5?w=600&h=700&fit=crop"
                alt="Our story"
                style={{ width: '100%', height: '100%', objectFit: 'cover' }}
              />
            </div>
          </div>
        </div>
      </section>

      <section className="section about-values">
        <div className="container">
          <div className="section-header">
            <h2>Our Values</h2>
            <p>What drives us every day</p>
            <div className="accent-line" />
          </div>
          <div className="values-grid">
            <div className="value-card">
              <div className="icon"><FiTarget /></div>
              <h3>Performance First</h3>
              <p>
                Every product is designed and tested for peak athletic performance.
                We don't compromise on functionality for the sake of style.
              </p>
            </div>
            <div className="value-card">
              <div className="icon"><FiAward /></div>
              <h3>Premium Quality</h3>
              <p>
                We source the finest performance fabrics and apply rigorous quality
                control to ensure every piece meets our high standards.
              </p>
            </div>
            <div className="value-card">
              <div className="icon"><FiGlobe /></div>
              <h3>Global Reach</h3>
              <p>
                From our warehouse to your doorstep, we serve retailers and
                customers across the United States and beyond.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="section brand-story">
        <div className="container">
          <div className="brand-story-grid">
            <div className="brand-story-image">
              <img
                src="https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?w=600&h=700&fit=crop"
                alt="Training"
              />
            </div>
            <div className="brand-story-content">
              <h2>Why Choose Billy Wholesale?</h2>
              <p>
                Under the leadership of founder Bilal Ali, we understand the fitness apparel
                market because we live it. Our team is made up of athletes, designers, and
                supply chain experts who bring years of combined experience to every product we create.
              </p>
              <p>
                Whether you're a retailer looking for reliable wholesale supply,
                a marketplace seller seeking competitive pricing, or an individual
                looking for premium gym wear, Billy Wholesale has you covered.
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
          </div>
        </div>
      </section>
    </>
  );
}
