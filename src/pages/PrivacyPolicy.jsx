import { Link } from 'react-router-dom';

export default function PrivacyPolicy() {
  return (
    <div className="legal-content">
      <h1>Privacy Policy</h1>
      <p className="last-updated">Last Updated: March 7, 2026</p>

      <p>Billy Wholesale Ltd, Company No. 16558297 ("we," "us," or "our") operates the website billywholesale.shop. This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you visit our website or make a purchase.</p>

      <h2>Information We Collect</h2>
      <p>We collect information that you voluntarily provide to us when you:</p>
      <ul>
        <li>Create an account or place an order</li>
        <li>Subscribe to our newsletter</li>
        <li>Contact us through our website</li>
        <li>Participate in surveys or promotions</li>
      </ul>
      <p>This information may include your name, email address, mailing address, phone number, and payment information.</p>

      <h2>Automatically Collected Information</h2>
      <p>When you visit our website, we may automatically collect certain information about your device, including your IP address, browser type, operating system, referring URLs, and browsing behavior on our site.</p>

      <h2>How We Use Your Information</h2>
      <p>We use the information we collect to:</p>
      <ul>
        <li>Process and fulfill your orders</li>
        <li>Communicate with you about orders, products, and promotions</li>
        <li>Improve our website and customer experience</li>
        <li>Prevent fraud and maintain security</li>
        <li>Comply with legal obligations</li>
      </ul>

      <h2>Information Sharing</h2>
      <p>We do not sell, trade, or rent your personal information to third parties. We may share your information with trusted service providers who assist us in operating our website, processing payments, and delivering orders.</p>

      <h2>Data Security</h2>
      <p>We implement industry-standard security measures to protect your personal information, including SSL encryption, secure payment processing, and regular security audits. However, no method of transmission over the Internet is 100% secure.</p>

      <h2>Cookies</h2>
      <p>We use cookies and similar tracking technologies to enhance your browsing experience. For more information, please see our <Link to="/cookie-policy" style={{ color: 'var(--neon)' }}>Cookie Policy</Link>.</p>

      <h2>Your Rights</h2>
      <p>You have the right to access, correct, or delete your personal information. You may also opt out of marketing communications at any time by clicking the "unsubscribe" link in our emails or contacting us directly.</p>

      <h2>Children's Privacy</h2>
      <p>Our website is not intended for children under the age of 13. We do not knowingly collect personal information from children under 13.</p>

      <h2>Changes to This Policy</h2>
      <p>We may update this Privacy Policy from time to time. We will notify you of any changes by posting the new policy on this page and updating the "Last Updated" date.</p>

      <h2>Contact Us</h2>
      <p>If you have questions about this Privacy Policy, please contact us at:</p>
      <p>Billy Wholesale Ltd (Company No. 16558297)<br />Unit 20 B88 Withworth House, 28 Charles Street, Stockport, Greater Manchester, SK1 3JR, United Kingdom<br />Email: Billywholesale123@gmail.com<br />Phone: +44 7460 663903</p>
    </div>
  );
}
