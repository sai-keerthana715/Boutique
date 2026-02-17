import React, { useContext, useState } from 'react';
import { NavLink } from 'react-router-dom';
import './Boutique.css';
import Logo from './Assets/Logo.jpg';
import { IoCartOutline } from "react-icons/io5";
import { FaHeart } from "react-icons/fa";
import { CiMenuFries, CiSearch, CiUser } from "react-icons/ci";
import { ShopContext } from './ShopContext';
import Auth from './Auth'; // Login/Signup modal

const Boutique = () => {
  const { getCartCount, wishlist, user, logoutUser } = useContext(ShopContext);
  const [showProfile, setShowProfile] = useState(false);
  const [showMenu, setShowMenu] = useState(false);
  const [activeLink, setActiveLink] = useState('/home');
  const [showSearch, setShowSearch] = useState(false);
  const [showAuthModal, setShowAuthModal] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');

  const toggleProfile = () => setShowProfile(!showProfile);
  const toggleMenu = () => setShowMenu(!showMenu);
  const toggleSearch = () => setShowSearch(!showSearch);
  const toggleAuthModal = () => setShowAuthModal(!showAuthModal);

  const handleLinkClick = (path) => {
    setActiveLink(path);
    setShowMenu(false);
    setShowProfile(false);
  };

  const handleLogout = () => {
    logoutUser();
    setShowProfile(false);
  };

  return (
    <header className="navbar-box" style={{ background: "#fffefc", boxShadow: "0 2px 6px rgba(0,0,0,0.1)" }}>
      <div className="navbar" style={{ padding: "10px 20px", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        
        {/* Left - Logo */}
        <div className="navbar-left">
          <NavLink to="/home">
            <img src={Logo} alt="Logo" className="logo" style={{ height: "50px" }} />
          </NavLink>
        </div>

        {/* Center - Navigation */}
        <nav className="navbar-center" style={{ display: "flex", gap: "20px", alignItems: "center" }}>
          <NavLink to="/home" className={activeLink === '/home' ? 'active' : ''} onClick={() => handleLinkClick('/home')}>Home</NavLink>
          <NavLink to="/collection" className={activeLink === '/collection' ? 'active' : ''} onClick={() => handleLinkClick('/collection')}>Collection</NavLink>
          <NavLink to="/about" className={activeLink === '/about' ? 'active' : ''} onClick={() => handleLinkClick('/about')}>About</NavLink>
          <NavLink to="/contact" className={activeLink === '/contact' ? 'active' : ''} onClick={() => handleLinkClick('/contact')}>Contact</NavLink>

          {!user && (
            <button className="login-btn" onClick={toggleAuthModal} style={{ marginLeft: "10px", padding: "5px 12px", background: "#FFD580", border: "none", borderRadius: "5px", cursor: "pointer" }}>Login / Signup</button>
          )}
        </nav>

        {/* Right - Icons */}
        <div className="navbar-right" style={{ display: "flex", alignItems: "center", gap: "15px" }}>
          
          {/* Search */}
          <CiSearch onClick={toggleSearch} className="icon" style={{ fontSize: "24px", cursor: "pointer", color: "#333" }} />
          {showSearch && (
            <div className="search-box" style={{
              position: "absolute",
              top: "60px",
              right: "140px",
              background: "#FFFDE7",
              padding: "5px 10px",
              borderRadius: "5px",
              boxShadow: "0 2px 12px rgba(0,0,0,0.15)",
              zIndex: 1000
            }}>
              <input
                type="text"
                placeholder="Search products..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                style={{ padding: "5px", borderRadius: "5px", border: "1px solid #ccc" }}
              />
            </div>
          )}

          {/* User Icon */}
          <div style={{ position: 'relative' }}>
            <CiUser
              onClick={user ? toggleProfile : toggleAuthModal}
              className="icon"
              style={{ fontSize: '24px', cursor: 'pointer', color: '#333' }}
            />
            {user && showProfile && (
              <div style={{
                position: 'absolute',
                top: '35px',
                right: 0,
                background: "#FFF7E6",
                padding: '10px',
                boxShadow: '0 2px 12px rgba(0,0,0,0.2)',
                borderRadius: '8px',
                zIndex: 1000,
                minWidth: "160px"
              }}>
                <span style={{ display: 'block', marginBottom: '10px', fontWeight: "bold" }}>
                  Hello, {user.name || user.email}
                </span>
                <NavLink to="/profile" onClick={() => setShowProfile(false)} style={{ display: 'block', margin: '5px 0', color: "#333" }}>My Profile</NavLink>
                <NavLink to="/orders" onClick={() => setShowProfile(false)} style={{ display: 'block', margin: '5px 0', color: "#333" }}>Orders</NavLink>
                <NavLink to="/wishlist" onClick={() => setShowProfile(false)} style={{ display: 'block', margin: '5px 0', color: "#333" }}>Wishlist</NavLink>
                <button
                  onClick={handleLogout}
                  style={{
                    background: 'none',
                    border: 'none',
                    cursor: 'pointer',
                    color: '#483D8B',
                    padding: '5px 0',
                    textAlign: 'left',
                    width: '100%',
                    fontWeight: "bold"
                  }}
                >
                  Logout
                </button>
              </div>
            )}
          </div>

          {/* Wishlist */}
          <NavLink to="/wishlist" className="wishlist-icon">
            <FaHeart style={{ fontSize: "22px", color: "#FF7043", cursor: "pointer" }} />
          </NavLink>

          {/* Cart */}
          <NavLink to="/cart" className="cart-icon" style={{ position: 'relative' }}>
            <IoCartOutline style={{ fontSize: "28px", color: "#6A5ACD" }} />
            {getCartCount() > 0 && (
              <div style={{
                backgroundColor: "#FF6F00",
                color: "#fff",
                fontSize: '12px',
                width: '18px',
                height: '18px',
                lineHeight: '18px',
                top: '-6px',
                right: '-6px',
                borderRadius: '50%',
                display: 'flex',
                justifyContent: 'center',
                alignItems: 'center',
                position: 'absolute',
              }}>
                {getCartCount()}
              </div>
            )}
          </NavLink>

          {/* Menu */}
          <CiMenuFries onClick={toggleMenu} className="menu-icon" style={{ fontSize: "28px", cursor: "pointer", color: "#333" }} />
          {showMenu && (
            <div style={{
              position: "absolute",
              top: "60px",
              right: "10px",
              background: "#FFF3E0",
              padding: "10px",
              borderRadius: "8px",
              boxShadow: "0 2px 12px rgba(0,0,0,0.2)",
              display: "flex",
              flexDirection: "column",
              zIndex: 1000
            }}>
              <NavLink to="/home" onClick={() => handleLinkClick('/home')}>Home</NavLink>
              <NavLink to="/collection" onClick={() => handleLinkClick('/collection')}>Collection</NavLink>
              <NavLink to="/about" onClick={() => handleLinkClick('/about')}>About</NavLink>
              <NavLink to="/contact" onClick={() => handleLinkClick('/contact')}>Contact</NavLink>
              <NavLink to="/wishlist" onClick={() => handleLinkClick('/wishlist')}>Wishlist</NavLink>
              <NavLink to="/cart" onClick={() => handleLinkClick('/cart')}>Cart</NavLink>
            </div>
          )}
        </div>
      </div>

      {/* Auth Modal */}
      {showAuthModal && (
        <div style={{
          position: "fixed",
          top: 0,
          left: 0,
          width: "100%",
          height: "100%",
          background: "rgba(0,0,0,0.4)",
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          zIndex: 2000
        }}>
          <div style={{
            background: "#FFF8E1",
            padding: "30px",
            borderRadius: "10px",
            position: "relative",
            width: "400px",
            maxWidth: "90%"
          }}>
            <Auth closeModal={toggleAuthModal} />
            <button 
              onClick={toggleAuthModal}
              style={{
                position: "absolute",
                top: "10px",
                right: "10px",
                background: "#FF7043",
                color: "#fff",
                border: "none",
                borderRadius: "50%",
                width: "25px",
                height: "25px",
                cursor: "pointer"
              }}
            >
              X
            </button>
          </div>
          <footer className="footer">
                  <div className="footer-container">
                    <div className="footer-section footer-logo">
                      <h1 className="footer-logo-title">SVSC Boutique</h1>
                      <p className="footer-desc">Get your special offers, Coupons & More...</p>
                      <div className="footer-subscribe">
                        <input type="email" placeholder="Your Email address" />
                        <button>Subscribe</button>
                      </div>
                    </div>
          
                    <div className="footer-section footer-links">
                      <h4>Useful Links</h4>
                      <NavLink to="/">Home</NavLink>
                      <NavLink to="/">All Categories</NavLink>
                      <NavLink to="/">All Products</NavLink>
                      <NavLink to="/">Offers</NavLink>
                    </div>
          
                    <div className="footer-section footer-account">
                      <h4>My Account</h4>
                      <NavLink to="/login">Login</NavLink>
                      <NavLink to="/orders">Purchase History</NavLink>
                      <NavLink to="/wishlist">My Wishlist</NavLink>
                      <NavLink to="/track">Track Order</NavLink>
                      <NavLink to="/profile">My Account</NavLink>
                    </div>
          
                    <div className="footer-section footer-contact">
                      <h4>Contact Us</h4>
                      <p><strong>Address:</strong> Aagama, Thirumalgerry, 500015</p>
                      <p><strong>Email:</strong> Boutique@aagama.org</p>
                      <p><strong>Phone:</strong> +91 XXXXX XXXXX</p>
                    </div>
                  </div>
          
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
      )}
    </header>
  );
};

export default Boutique;
