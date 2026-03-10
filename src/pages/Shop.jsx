import { useState, useMemo } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import ProductCard from '../components/ProductCard';
import products from '../data/products';

export default function Shop() {
  const [searchParams] = useSearchParams();
  const initialCategory = searchParams.get('category') || '';

  const [filters, setFilters] = useState({
    category: initialCategory,
    sort: 'featured',
  });
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const categories = ['Men', 'Women', 'Accessories'];
  const types = [...new Set(products.map(p => p.type))];

  const filtered = useMemo(() => {
    let result = [...products];
    if (filters.category) {
      result = result.filter(p => p.category === filters.category);
    }
    switch (filters.sort) {
      case 'price-low': result.sort((a, b) => a.price - b.price); break;
      case 'price-high': result.sort((a, b) => b.price - a.price); break;
      case 'name': result.sort((a, b) => a.name.localeCompare(b.name)); break;
      default: break;
    }
    return result;
  }, [filters]);

  return (
    <>
      <section className="page-hero">
        <img
          src="https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=1600&h=400&fit=crop"
          alt="Shop"
        />
        <div className="page-hero-overlay" />
        <div className="page-hero-content">
          <h1>{filters.category || 'All Products'}</h1>
          <div className="breadcrumb">
            <Link to="/">Home</Link> / <span className="current">{filters.category || 'Shop'}</span>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <button
            className="btn btn-dark filter-toggle"
            onClick={() => setSidebarOpen(!sidebarOpen)}
          >
            {sidebarOpen ? 'Hide Filters' : 'Show Filters'}
          </button>

          <div className="shop-layout">
            <aside className={`shop-sidebar ${sidebarOpen ? 'active' : ''}`}>
              <div className="filter-group">
                <h4>Category</h4>
                <label>
                  <input
                    type="checkbox"
                    checked={filters.category === ''}
                    onChange={() => setFilters(f => ({ ...f, category: '' }))}
                  />
                  All Products
                </label>
                {categories.map(cat => (
                  <label key={cat}>
                    <input
                      type="checkbox"
                      checked={filters.category === cat}
                      onChange={() => setFilters(f => ({ ...f, category: f.category === cat ? '' : cat }))}
                    />
                    {cat}
                  </label>
                ))}
              </div>

              <div className="filter-group">
                <h4>Product Type</h4>
                {types.map(type => (
                  <label key={type}>
                    <input type="checkbox" />
                    {type}
                  </label>
                ))}
              </div>

              <div className="filter-group">
                <h4>Size</h4>
                {['XS', 'S', 'M', 'L', 'XL', 'XXL'].map(size => (
                  <label key={size}>
                    <input type="checkbox" />
                    {size}
                  </label>
                ))}
              </div>
            </aside>

            <div className="shop-main">
              <div className="shop-toolbar">
                <p>Showing {filtered.length} products</p>
                <select
                  value={filters.sort}
                  onChange={(e) => setFilters(f => ({ ...f, sort: e.target.value }))}
                >
                  <option value="featured">Featured</option>
                  <option value="price-low">Price: Low to High</option>
                  <option value="price-high">Price: High to Low</option>
                  <option value="name">Name: A to Z</option>
                </select>
              </div>

              <div className="products-grid">
                {filtered.map(product => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
