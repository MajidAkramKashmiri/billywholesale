import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { FiSearch, FiUser, FiShoppingBag, FiX } from 'react-icons/fi';
import { useCart } from '../context/CartContext';

export default function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();
  const { totalItems } = useCart();

  const isActive = (path) => location.pathname === path ? 'active' : '';

  return (
    <>
      <div className="announcement-bar">
        FREE SHIPPING ON ORDERS OVER $99 &mdash; USE CODE: BILLY20 FOR 20% OFF
      </div>
      <header className="header">
        <nav className="nav">
          <Link to="/" className="logo">
            BILLY<span>.</span>
          </Link>

          <div className="nav-links">
            <Link to="/" className={isActive('/')}>Home</Link>
            <Link to="/shop" className={isActive('/shop')}>Shop</Link>
            <Link to="/shop?category=Men" className={isActive('/men')}>Men</Link>
            <Link to="/shop?category=Women" className={isActive('/women')}>Women</Link>
            <Link to="/shop?category=Accessories" className={isActive('/accessories')}>Accessories</Link>
            <Link to="/about" className={isActive('/about')}>About</Link>
            <Link to="/contact" className={isActive('/contact')}>Contact</Link>
          </div>

          <div className="nav-icons">
            <button aria-label="Search"><FiSearch /></button>
            <Link to="/contact" aria-label="Account"><FiUser /></Link>
            <Link to="/cart" className="cart-icon" aria-label="Cart">
              <FiShoppingBag />
              <span className="cart-count">{totalItems}</span>
            </Link>
            <button className="hamburger" onClick={() => setMobileOpen(true)} aria-label="Menu">
              <span></span>
              <span></span>
              <span></span>
            </button>
          </div>
        </nav>
      </header>

      <div className={`mobile-nav ${mobileOpen ? 'active' : ''}`}>
        <button className="mobile-nav-close" onClick={() => setMobileOpen(false)}><FiX /></button>
        <Link to="/" onClick={() => setMobileOpen(false)}>Home</Link>
        <Link to="/shop" onClick={() => setMobileOpen(false)}>Shop</Link>
        <Link to="/shop?category=Men" onClick={() => setMobileOpen(false)}>Men</Link>
        <Link to="/shop?category=Women" onClick={() => setMobileOpen(false)}>Women</Link>
        <Link to="/shop?category=Accessories" onClick={() => setMobileOpen(false)}>Accessories</Link>
        <Link to="/about" onClick={() => setMobileOpen(false)}>About</Link>
        <Link to="/contact" onClick={() => setMobileOpen(false)}>Contact</Link>
        <Link to="/cart" onClick={() => setMobileOpen(false)}>Cart ({totalItems})</Link>
      </div>
    </>
  );
}
