import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useState } from 'react';

export default function ProductCard({ product }) {
  const { addToCart } = useCart();
  const [added, setAdded] = useState(false);

  const handleAdd = (e) => {
    e.preventDefault();
    e.stopPropagation();
    addToCart(product, product.sizes[1] || product.sizes[0], product.colors[0]);
    setAdded(true);
    setTimeout(() => setAdded(false), 1500);
  };

  return (
    <div className="product-card">
      <Link to={`/product/${product.id}`}>
        <div className="product-img">
          {product.badge && <span className="product-badge">{product.badge}</span>}
          <img src={product.image} alt={product.name} loading="lazy" />
          <div className="product-quick-actions">
            <button
              className="btn btn-primary"
              onClick={handleAdd}
              style={added ? { background: '#39ff14', color: '#000' } : {}}
            >
              {added ? 'Added!' : 'Add to Cart'}
            </button>
          </div>
        </div>
        <div className="product-info">
          <p className="product-category">{product.category}</p>
          <h4>{product.name}</h4>
          <p className="product-price">
            ${product.price.toFixed(2)}
            {product.originalPrice && (
              <span className="original-price">${product.originalPrice.toFixed(2)}</span>
            )}
          </p>
          <div className="product-colors">
            {product.colors.map((color, i) => (
              <span
                key={i}
                className={`color-dot${i === 0 ? ' active' : ''}`}
                style={{ backgroundColor: color }}
              />
            ))}
          </div>
        </div>
      </Link>
    </div>
  );
}
