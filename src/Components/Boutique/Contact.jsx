import React from 'react';
import { NavLink } from 'react-router';

const Contact = () => {
  return (
    <div style={{ padding: '50px', maxWidth: '1000px', margin: 'auto', fontFamily: 'Arial' }}>
      <h1 style={{ color: '#483D8B' }}>Contact Us</h1>
      <p style={{ fontSize: '18px', marginTop: '20px' }}>
        We'd love to hear from you! Whether you have a question, feedback, or need help with your order, feel free to reach out.
      </p>

      <div style={{ marginTop: '30px' }}>
        <p><strong>📍 Address:</strong> Aagama, Thirumalgerry, Hyderabad, 500015</p>
        <p><strong>📧 Email:</strong> boutique@aagama.org</p>
        <p><strong>📞 Phone:</strong> +91 XXXXX XXXXX</p>
      </div>

      <form style={{ marginTop: '30px' }}>
        <input type="text" placeholder="Your Name" style={{ padding: '10px', width: '100%', marginBottom: '10px' }} />
        <input type="email" placeholder="Your Email" style={{ padding: '10px', width: '100%', marginBottom: '10px' }} />
        <textarea placeholder="Your Message" style={{ padding: '10px', width: '100%', height: '120px' }}></textarea>
        <button type="submit" style={{ marginTop: '10px', padding: '10px 20px', background: '#483D8B', color: 'white', border: 'none', cursor: 'pointer' }}>
          Send Message
        </button>
      </form>
      <footer className="footer" style={{ marginTop: '100px' , width: '100%' }}>
            <div className="footer-container">
              {/* Logo & Subscribe */}
              <div className="footer-section footer-logo">
                <h1 className="footer-logo-title">SVSC Boutique</h1>
                <p className="footer-desc">Get your special offers, Coupons & More...</p>
                <div className="footer-subscribe">
                  <input type="email" placeholder="Your Email address" />
                  <button>Subscribe</button>
                </div>
              </div>
      
              {/* Useful Links */}
              <div className="footer-section footer-links">
                <h4>Useful Links</h4>
                <NavLink to="/">Home</NavLink>
                <NavLink to="/">All Categories</NavLink>
                <NavLink to="/">All Products</NavLink>
                <NavLink to="/">Offers</NavLink>
              </div>
      
              {/* My Account */}
              <div className="footer-section footer-account">
                <h4>My Account</h4>
                <NavLink to="/login">Login</NavLink>
                <NavLink to="/orders">Purchase History</NavLink>
                <NavLink to="/wishlist">My Wishlist</NavLink>
                <NavLink to="/track">Track Order</NavLink>
                <NavLink to="/profile">My Account</NavLink>
              </div>
      
              {/* Contact Info */}
              <div className="footer-section footer-contact">
                <h4>Contact Us</h4>
                <p><strong>Address:</strong> Aagama, Thirumalgerry, 500015</p>
                <p><strong>Email:</strong> Boutique@aagama.org</p>
                <p><strong>Phone:</strong> +91 XXXXX XXXXX</p>
              </div>
            </div>
      
            {/* Policies */}
            <div className="footer-bottom">
              <NavLink to="/">Return Policy</NavLink>
              <NavLink to="/">Privacy Policy</NavLink>
              <NavLink to="/">Terms & Conditions</NavLink>
              <NavLink to="/">Shipping Policy</NavLink>
            </div>
      
            <div className="footer-copy">
              <p>© {new Date().getFullYear()} SVSC Boutique. All rights reserved.</p>
            </div>
          </footer>
    </div>
  );
};

export default Contact;
