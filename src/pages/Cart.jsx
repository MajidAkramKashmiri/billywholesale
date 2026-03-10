import { Link } from 'react-router-dom';
import { FiTrash2, FiArrowRight, FiShoppingBag } from 'react-icons/fi';
import { useCart } from '../context/CartContext';

export default function Cart() {
  const { items, removeFromCart, updateQty, totalPrice } = useCart();

  if (items.length === 0) {
    return (
      <section className="section" style={{ textAlign: 'center', minHeight: '60vh', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <div className="container">
          <FiShoppingBag style={{ fontSize: '4rem', color: 'var(--light-grey)', marginBottom: 20 }} />
          <h2 style={{ fontFamily: 'var(--font-heading)', fontSize: '2rem', textTransform: 'uppercase', marginBottom: 15 }}>
            Your Cart Is Empty
          </h2>
          <p style={{ color: 'var(--light-grey)', marginBottom: 30 }}>Looks like you haven't added anything yet.</p>
          <Link to="/shop" className="btn btn-primary">Continue Shopping <FiArrowRight /></Link>
        </div>
      </section>
    );
  }

  return (
    <>
      <section className="page-hero" style={{ height: 200 }}>
        <img
          src="https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=1600&h=400&fit=crop"
          alt="Cart"
        />
        <div className="page-hero-overlay" />
        <div className="page-hero-content">
          <h1>Shopping Cart</h1>
          <div className="breadcrumb">
            <Link to="/">Home</Link> / <span className="current">Cart</span>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 380px', gap: 40, alignItems: 'start' }}>
            {/* Cart Items */}
            <div>
              <div style={{ borderBottom: '1px solid rgba(255,255,255,0.1)', paddingBottom: 15, marginBottom: 20, display: 'grid', gridTemplateColumns: '2fr 1fr 1fr 1fr 40px', gap: 15, fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '1px', color: 'var(--light-grey)' }}>
                <span>Product</span>
                <span>Price</span>
                <span>Quantity</span>
                <span>Total</span>
                <span></span>
              </div>

              {items.map(item => (
                <div key={item.key} style={{ display: 'grid', gridTemplateColumns: '2fr 1fr 1fr 1fr 40px', gap: 15, alignItems: 'center', paddingBottom: 20, marginBottom: 20, borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
                  <div style={{ display: 'flex', gap: 15, alignItems: 'center' }}>
                    <img
                      src={item.product.image}
                      alt={item.product.name}
                      style={{ width: 80, height: 80, objectFit: 'cover' }}
                    />
                    <div>
                      <h4 style={{ fontSize: '0.95rem', marginBottom: 4 }}>{item.product.name}</h4>
                      {item.size && <p style={{ fontSize: '0.8rem', color: 'var(--light-grey)' }}>Size: {item.size}</p>}
                    </div>
                  </div>
                  <span style={{ color: 'var(--light-grey)' }}>${item.product.price.toFixed(2)}</span>
                  <div className="quantity-selector" style={{ transform: 'scale(0.85)', transformOrigin: 'left' }}>
                    <button className="qty-btn" onClick={() => updateQty(item.key, item.qty - 1)}>-</button>
                    <input className="qty-input" type="number" value={item.qty} readOnly />
                    <button className="qty-btn" onClick={() => updateQty(item.key, item.qty + 1)}>+</button>
                  </div>
                  <span style={{ fontWeight: 600, color: 'var(--neon)' }}>${(item.product.price * item.qty).toFixed(2)}</span>
                  <button
                    onClick={() => removeFromCart(item.key)}
                    style={{ background: 'none', border: 'none', color: 'var(--light-grey)', cursor: 'pointer', fontSize: '1.1rem' }}
                    aria-label="Remove"
                  >
                    <FiTrash2 />
                  </button>
                </div>
              ))}
            </div>

            {/* Order Summary */}
            <div style={{ background: 'var(--dark)', border: '1px solid rgba(255,255,255,0.05)', padding: 30 }}>
              <h3 style={{ fontFamily: 'var(--font-heading)', fontSize: '1.3rem', textTransform: 'uppercase', letterSpacing: '1px', marginBottom: 25 }}>
                Order Summary
              </h3>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 12, fontSize: '0.9rem' }}>
                <span style={{ color: 'var(--light-grey)' }}>Subtotal</span>
                <span>${totalPrice.toFixed(2)}</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 12, fontSize: '0.9rem' }}>
                <span style={{ color: 'var(--light-grey)' }}>Shipping</span>
                <span>{totalPrice >= 99 ? 'FREE' : '$5.99'}</span>
              </div>
              <div style={{ borderTop: '1px solid rgba(255,255,255,0.1)', paddingTop: 15, marginTop: 15, display: 'flex', justifyContent: 'space-between', fontSize: '1.1rem', fontWeight: 600 }}>
                <span>Total</span>
                <span style={{ color: 'var(--neon)' }}>
                  ${(totalPrice + (totalPrice >= 99 ? 0 : 5.99)).toFixed(2)}
                </span>
              </div>
              <Link to="/checkout" className="btn btn-primary" style={{ width: '100%', marginTop: 25 }}>
                Proceed to Checkout <FiArrowRight />
              </Link>
              <Link to="/shop" style={{ display: 'block', textAlign: 'center', marginTop: 15, fontSize: '0.85rem', color: 'var(--light-grey)' }}>
                Continue Shopping
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
