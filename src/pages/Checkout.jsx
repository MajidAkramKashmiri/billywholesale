import { useState } from 'react';
import { Link } from 'react-router-dom';
import { FiCopy, FiCheck, FiShield, FiArrowRight } from 'react-icons/fi';
import { useCart } from '../context/CartContext';

export default function Checkout() {
  const { items, totalPrice, clearCart } = useCart();
  const [copied, setCopied] = useState('');
  const [orderPlaced, setOrderPlaced] = useState(false);
  const [form, setForm] = useState({ name: '', email: '', address: '', reference: '' });

  const shipping = totalPrice >= 99 ? 0 : 5.99;
  const grandTotal = totalPrice + shipping;

  const bankDetails = {
    bankName: 'Barclays',
    sortCode: '23-14-86',
    accountNumber: '15784523',
    beneficiary: 'Bilal Ali',
  };

  const copyToClipboard = (text, field) => {
    navigator.clipboard.writeText(text);
    setCopied(field);
    setTimeout(() => setCopied(''), 2000);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setOrderPlaced(true);
    clearCart();
  };

  if (items.length === 0 && !orderPlaced) {
    return (
      <section className="section" style={{ textAlign: 'center', minHeight: '60vh', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <div className="container">
          <h2 style={{ fontFamily: 'var(--font-heading)', fontSize: '2rem', textTransform: 'uppercase', marginBottom: 15 }}>
            No Items In Cart
          </h2>
          <p style={{ color: 'var(--light-grey)', marginBottom: 30 }}>Add some products before checking out.</p>
          <Link to="/shop" className="btn btn-primary">Go to Shop <FiArrowRight /></Link>
        </div>
      </section>
    );
  }

  if (orderPlaced) {
    return (
      <section className="section" style={{ textAlign: 'center', minHeight: '60vh', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <div className="container">
          <div style={{ width: 80, height: 80, borderRadius: '50%', background: 'var(--neon)', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 25px', fontSize: '2rem', color: 'var(--black)' }}>
            <FiCheck />
          </div>
          <h2 style={{ fontFamily: 'var(--font-heading)', fontSize: '2.5rem', textTransform: 'uppercase', marginBottom: 15 }}>
            Order Placed Successfully!
          </h2>
          <p style={{ color: 'var(--light-grey)', marginBottom: 10, maxWidth: 500, margin: '0 auto 10px' }}>
            Thank you for your order. Please complete your bank transfer using the details provided.
          </p>
          <p style={{ color: 'var(--light-grey)', marginBottom: 30, maxWidth: 500, margin: '0 auto 30px' }}>
            Once we confirm your payment, we will process and ship your order. You will receive a confirmation email shortly.
          </p>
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
          alt="Checkout"
        />
        <div className="page-hero-overlay" />
        <div className="page-hero-content">
          <h1>Checkout</h1>
          <div className="breadcrumb">
            <Link to="/">Home</Link> / <Link to="/cart">Cart</Link> / <span className="current">Checkout</span>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 50, alignItems: 'start' }}>

            {/* Left - Order Details Form */}
            <div>
              <h2 style={{ fontFamily: 'var(--font-heading)', fontSize: '1.5rem', textTransform: 'uppercase', letterSpacing: '1px', marginBottom: 25 }}>
                Your Details
              </h2>
              <form onSubmit={handleSubmit} className="contact-form">
                <div className="form-group">
                  <label>Full Name</label>
                  <input
                    type="text"
                    required
                    placeholder="Your full name"
                    value={form.name}
                    onChange={e => setForm({ ...form, name: e.target.value })}
                  />
                </div>
                <div className="form-group">
                  <label>Email Address</label>
                  <input
                    type="email"
                    required
                    placeholder="your@email.com"
                    value={form.email}
                    onChange={e => setForm({ ...form, email: e.target.value })}
                  />
                </div>
                <div className="form-group">
                  <label>Shipping Address</label>
                  <textarea
                    required
                    placeholder="Full shipping address"
                    value={form.address}
                    onChange={e => setForm({ ...form, address: e.target.value })}
                    style={{ height: 100 }}
                  />
                </div>
                <div className="form-group">
                  <label>Payment Reference / Transaction ID</label>
                  <input
                    type="text"
                    required
                    placeholder="Enter your bank transfer reference"
                    value={form.reference}
                    onChange={e => setForm({ ...form, reference: e.target.value })}
                  />
                  <p style={{ fontSize: '0.75rem', color: 'var(--light-grey)', marginTop: 5 }}>
                    Please use your order email as the payment reference when making the transfer.
                  </p>
                </div>

                {/* Order Summary */}
                <div style={{ background: 'var(--grey)', padding: 20, marginTop: 20, marginBottom: 25 }}>
                  <h4 style={{ fontSize: '0.85rem', textTransform: 'uppercase', letterSpacing: '1px', marginBottom: 15 }}>Order Summary</h4>
                  {items.map(item => (
                    <div key={item.key} style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 8, fontSize: '0.9rem' }}>
                      <span style={{ color: 'var(--light-grey)' }}>
                        {item.product.name} {item.size && `(${item.size})`} x{item.qty}
                      </span>
                      <span>${(item.product.price * item.qty).toFixed(2)}</span>
                    </div>
                  ))}
                  <div style={{ borderTop: '1px solid rgba(255,255,255,0.1)', paddingTop: 10, marginTop: 10, display: 'flex', justifyContent: 'space-between', fontSize: '0.85rem' }}>
                    <span style={{ color: 'var(--light-grey)' }}>Shipping</span>
                    <span>{shipping === 0 ? 'FREE' : `$${shipping.toFixed(2)}`}</span>
                  </div>
                  <div style={{ borderTop: '1px solid rgba(255,255,255,0.1)', paddingTop: 10, marginTop: 10, display: 'flex', justifyContent: 'space-between', fontWeight: 700, fontSize: '1.1rem' }}>
                    <span>Total</span>
                    <span style={{ color: 'var(--neon)' }}>${grandTotal.toFixed(2)}</span>
                  </div>
                </div>

                <button type="submit" className="btn btn-primary" style={{ width: '100%' }}>
                  Confirm Order <FiCheck />
                </button>
              </form>
            </div>

            {/* Right - Bank Transfer Details */}
            <div>
              <h2 style={{ fontFamily: 'var(--font-heading)', fontSize: '1.5rem', textTransform: 'uppercase', letterSpacing: '1px', marginBottom: 25 }}>
                Payment via Bank Transfer
              </h2>

              <div style={{ background: 'var(--dark)', border: '1px solid rgba(255,255,255,0.05)', padding: 30 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 25 }}>
                  <FiShield style={{ color: 'var(--neon)', fontSize: '1.3rem' }} />
                  <span style={{ fontSize: '0.85rem', color: 'var(--light-grey)' }}>Secure Bank Transfer Payment</span>
                </div>

                <p style={{ color: 'var(--light-grey)', fontSize: '0.9rem', lineHeight: 1.7, marginBottom: 25 }}>
                  Please transfer the exact amount shown below to complete your order.
                  Use your email address as the payment reference so we can match your payment.
                </p>

                {/* Amount */}
                <div style={{ background: 'var(--black)', padding: 20, marginBottom: 25, textAlign: 'center', border: '1px solid rgba(57, 255, 20, 0.2)' }}>
                  <p style={{ fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '1px', color: 'var(--light-grey)', marginBottom: 5 }}>Amount to Transfer</p>
                  <p style={{ fontSize: '2.5rem', fontWeight: 700, color: 'var(--neon)', fontFamily: 'var(--font-heading)' }}>
                    ${grandTotal.toFixed(2)}
                  </p>
                </div>

                {/* Bank Details */}
                {[
                  { label: 'Bank Name', value: bankDetails.bankName, key: 'bank' },
                  { label: 'Sort Code', value: bankDetails.sortCode, key: 'sort' },
                  { label: 'Account Number', value: bankDetails.accountNumber, key: 'account' },
                  { label: 'Beneficiary Name', value: bankDetails.beneficiary, key: 'name' },
                ].map(detail => (
                  <div key={detail.key} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '14px 0', borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
                    <div>
                      <p style={{ fontSize: '0.7rem', textTransform: 'uppercase', letterSpacing: '1px', color: 'var(--light-grey)', marginBottom: 3 }}>{detail.label}</p>
                      <p style={{ fontSize: '1.05rem', fontWeight: 600 }}>{detail.value}</p>
                    </div>
                    <button
                      onClick={() => copyToClipboard(detail.value.replace(/-/g, ''), detail.key)}
                      style={{ background: 'var(--grey)', border: 'none', color: copied === detail.key ? 'var(--neon)' : 'var(--light-grey)', padding: '8px 12px', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 5, fontSize: '0.75rem', transition: 'all 0.3s ease' }}
                    >
                      {copied === detail.key ? <><FiCheck /> Copied</> : <><FiCopy /> Copy</>}
                    </button>
                  </div>
                ))}

                {/* Instructions */}
                <div style={{ marginTop: 25, background: 'rgba(57, 255, 20, 0.05)', border: '1px solid rgba(57, 255, 20, 0.1)', padding: 20 }}>
                  <h4 style={{ fontSize: '0.8rem', textTransform: 'uppercase', letterSpacing: '1px', marginBottom: 12, color: 'var(--neon)' }}>
                    Important Instructions
                  </h4>
                  <ul style={{ listStyle: 'disc', marginLeft: 15 }}>
                    <li style={{ color: 'var(--light-grey)', fontSize: '0.85rem', lineHeight: 1.8 }}>
                      Transfer the exact amount: <strong style={{ color: 'var(--white)' }}>${grandTotal.toFixed(2)}</strong>
                    </li>
                    <li style={{ color: 'var(--light-grey)', fontSize: '0.85rem', lineHeight: 1.8 }}>
                      Use your <strong style={{ color: 'var(--white)' }}>email address</strong> as the payment reference
                    </li>
                    <li style={{ color: 'var(--light-grey)', fontSize: '0.85rem', lineHeight: 1.8 }}>
                      After transferring, enter your transaction reference in the form and click <strong style={{ color: 'var(--white)' }}>Confirm Order</strong>
                    </li>
                    <li style={{ color: 'var(--light-grey)', fontSize: '0.85rem', lineHeight: 1.8 }}>
                      Orders are processed within <strong style={{ color: 'var(--white)' }}>24-48 hours</strong> of payment confirmation
                    </li>
                  </ul>
                </div>

                <p style={{ fontSize: '0.8rem', color: 'var(--light-grey)', marginTop: 20, textAlign: 'center' }}>
                  Need help? Contact us at <a href="mailto:Billywholesale123@gmail.com" style={{ color: 'var(--neon)' }}>Billywholesale123@gmail.com</a>
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
