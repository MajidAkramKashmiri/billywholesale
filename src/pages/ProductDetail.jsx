import { useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { FiHeart } from 'react-icons/fi';
import products from '../data/products';
import ProductCard from '../components/ProductCard';
import { useCart } from '../context/CartContext';

export default function ProductDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart } = useCart();
  const product = products.find(p => p.id === parseInt(id));
  const [selectedSize, setSelectedSize] = useState('');
  const [qty, setQty] = useState(1);
  const [mainImage, setMainImage] = useState(0);
  const [activeTab, setActiveTab] = useState('description');
  const [addedMsg, setAddedMsg] = useState(false);

  if (!product) {
    return (
      <div className="section" style={{ textAlign: 'center' }}>
        <div className="container">
          <h2>Product not found</h2>
          <Link to="/shop" className="btn btn-primary" style={{ marginTop: 20 }}>Back to Shop</Link>
        </div>
      </div>
    );
  }

  const related = products
    .filter(p => p.category === product.category && p.id !== product.id)
    .slice(0, 4);

  return (
    <>
      <section className="product-detail">
        <div className="container">
          <div className="breadcrumb" style={{ marginBottom: 30 }}>
            <Link to="/">Home</Link> / <Link to="/shop">Shop</Link> / <Link to={`/shop?category=${product.category}`}>{product.category}</Link> / <span className="current">{product.name}</span>
          </div>

          <div className="product-detail-grid">
            {/* Gallery */}
            <div className="product-gallery">
              <div className="gallery-thumbs">
                {product.images.map((img, i) => (
                  <div
                    key={i}
                    className={`gallery-thumb ${i === mainImage ? 'active' : ''}`}
                    onClick={() => setMainImage(i)}
                  >
                    <img src={img} alt={`${product.name} ${i + 1}`} />
                  </div>
                ))}
              </div>
              <div className="gallery-main">
                <img src={product.images[mainImage]} alt={product.name} />
              </div>
            </div>

            {/* Info */}
            <div className="product-detail-info">
              <h1>{product.name}</h1>
              <p className="product-sku">SKU: {product.sku}</p>
              <div className="detail-price">
                ${product.price.toFixed(2)}
                {product.originalPrice && (
                  <span style={{ textDecoration: 'line-through', color: 'var(--light-grey)', fontSize: '1.2rem', marginLeft: 15 }}>
                    ${product.originalPrice.toFixed(2)}
                  </span>
                )}
              </div>
              <p className="detail-description">{product.description}</p>

              {/* Size */}
              <div className="detail-option">
                <h4>Size</h4>
                <div className="size-options">
                  {product.sizes.map(size => (
                    <button
                      key={size}
                      className={`size-btn ${selectedSize === size ? 'active' : ''}`}
                      onClick={() => setSelectedSize(size)}
                    >
                      {size}
                    </button>
                  ))}
                </div>
              </div>

              {/* Color */}
              <div className="detail-option">
                <h4>Color</h4>
                <div className="product-colors">
                  {product.colors.map((color, i) => (
                    <span
                      key={i}
                      className={`color-dot ${i === 0 ? 'active' : ''}`}
                      style={{ backgroundColor: color, width: 24, height: 24 }}
                    />
                  ))}
                </div>
              </div>

              {/* Quantity */}
              <div className="detail-option">
                <h4>Quantity</h4>
                <div className="quantity-selector">
                  <button className="qty-btn" onClick={() => setQty(Math.max(1, qty - 1))}>-</button>
                  <input className="qty-input" type="number" value={qty} readOnly />
                  <button className="qty-btn" onClick={() => setQty(qty + 1)}>+</button>
                </div>
              </div>

              <div className="add-to-cart-section">
                <button
                  className="btn btn-primary"
                  style={addedMsg ? { background: '#39ff14', color: '#000' } : {}}
                  onClick={() => {
                    addToCart(product, selectedSize || product.sizes[0], product.colors[0], qty);
                    setAddedMsg(true);
                    setTimeout(() => setAddedMsg(false), 2000);
                  }}
                >
                  {addedMsg ? 'Added to Cart!' : 'Add to Cart'}
                </button>
                <button className="btn btn-dark"><FiHeart /></button>
              </div>

              {/* Meta */}
              <div className="product-meta">
                <p>Category: <Link to={`/shop?category=${product.category}`}>{product.category}</Link></p>
                <p>Free shipping on orders over $99</p>
                <p>
                  <Link to="/returns-policy">30-Day Return Policy</Link> | <Link to="/shipping-policy">Shipping Info</Link>
                </p>
              </div>

              {/* Size Chart */}
              <div className="size-chart">
                <h4 style={{ marginBottom: 15, fontSize: '0.85rem', textTransform: 'uppercase', letterSpacing: '1px' }}>Size Chart</h4>
                <table>
                  <thead>
                    <tr>
                      <th>Size</th><th>Chest (in)</th><th>Waist (in)</th><th>Hips (in)</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr><td>XS</td><td>32-34</td><td>26-28</td><td>34-36</td></tr>
                    <tr><td>S</td><td>34-36</td><td>28-30</td><td>36-38</td></tr>
                    <tr><td>M</td><td>36-38</td><td>30-32</td><td>38-40</td></tr>
                    <tr><td>L</td><td>38-40</td><td>32-34</td><td>40-42</td></tr>
                    <tr><td>XL</td><td>40-42</td><td>34-36</td><td>42-44</td></tr>
                    <tr><td>XXL</td><td>42-44</td><td>36-38</td><td>44-46</td></tr>
                  </tbody>
                </table>
              </div>
            </div>
          </div>

          {/* Tabs */}
          <div className="product-tabs">
            <div className="tabs-nav">
              {['description', 'shipping', 'returns'].map(tab => (
                <button
                  key={tab}
                  className={`tab-btn ${activeTab === tab ? 'active' : ''}`}
                  onClick={() => setActiveTab(tab)}
                >
                  {tab === 'description' ? 'Description' : tab === 'shipping' ? 'Shipping Info' : 'Returns'}
                </button>
              ))}
            </div>
            <div className="tab-content active">
              {activeTab === 'description' && (
                <div>
                  <p>{product.description}</p>
                  <p style={{ marginTop: 15 }}>
                    All Billy Wholesale products are crafted with premium materials, rigorously tested
                    for durability, and designed to enhance your athletic performance. Our commitment
                    to quality means every stitch, seam, and fabric choice is intentional.
                  </p>
                </div>
              )}
              {activeTab === 'shipping' && (
                <div>
                  <p>We offer free standard shipping on all orders over $99. Standard shipping typically takes 5-7 business days.</p>
                  <p style={{ marginTop: 10 }}>Express shipping (2-3 business days) is available at checkout for an additional fee.</p>
                  <p style={{ marginTop: 10 }}>International shipping is available to select countries. Rates calculated at checkout.</p>
                </div>
              )}
              {activeTab === 'returns' && (
                <div>
                  <p>We offer a 30-day return policy on all unworn items with original tags attached.</p>
                  <p style={{ marginTop: 10 }}>To initiate a return, please contact our customer service team at Billywholesale123@gmail.com</p>
                  <p style={{ marginTop: 10 }}>Refunds are processed within 5-7 business days after we receive the returned item.</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Related Products */}
      {related.length > 0 && (
        <section className="section" style={{ background: 'var(--dark)' }}>
          <div className="container">
            <div className="section-header">
              <h2>You May Also Like</h2>
              <div className="accent-line" />
            </div>
            <div className="products-grid">
              {related.map(p => <ProductCard key={p.id} product={p} />)}
            </div>
          </div>
        </section>
      )}
    </>
  );
}
