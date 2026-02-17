import React, { useContext, useState } from 'react';
import { IoCartOutline } from 'react-icons/io5';
import { CiHeart } from 'react-icons/ci';
import { FaHeart, FaRupeeSign } from 'react-icons/fa';
import { Link, useNavigate, useLocation, NavLink } from 'react-router-dom';
import { ShopContext } from './ShopContext';  

// Product images
import Pic1 from './Assets/Pic1.jpg';
import Pic2 from './Assets/Pic2.jpg';
import Pic3 from './Assets/Pic3.webp';
import Pic4 from './Assets/Pic4.webp';
import Pic5 from './Assets/Pic5.webp';
import Pic6 from './Assets/Pic6.webp';
import Pic7 from './Assets/Pic7.webp';
import Pic8 from './Assets/Pic8.webp';
import Pic9 from './Assets/Pic9.webp';
import Pic10 from './Assets/Pic10.webp';
import Pic11 from './Assets/Pic11.webp';
import Pic12 from './Assets/Pic12.webp';
import Pic13 from './Assets/Pic13.jpg';
import Pic14 from './Assets/Pic14.webp';
import Pic15 from './Assets/Pic15.webp';
import Pic16 from './Assets/Pic16.jpg';
import Pic17 from './Assets/Pic17.jpg';
import Pic18 from './Assets/Pic18.jpg';
import Pic19 from './Assets/Pic19.jpg';
import Pic20 from './Assets/Pic20.webp';
import Pic21 from './Assets/Pic21.jpg';
import Pic22 from './Assets/Pic22.jpg';
import Pic23 from './Assets/Pic23.jpg';
import Pic24 from './Assets/Pic24.webp';
import Pic25 from './Assets/Pic25.webp';
import Pic26 from './Assets/Pic26.webp';
import Pic27 from './Assets/Pic27.webp';
import Pic28 from './Assets/Pic28.jpg';
import Pic29 from './Assets/Pic29.webp';
import Pic30 from './Assets/Pic30.jpg';
import Pic31 from './Assets/Pic31.webp';
import Pic32 from './Assets/Pic32.webp';
import Pic33 from './Assets/Pic33.jpg';
import Pic34 from './Assets/Pic34.webp';
import Pic35 from './Assets/Pic35.webp';
import Pic36 from './Assets/Pic36.png';
import Pic37 from './Assets/Pic37.jpg';
import Pic38 from './Assets/Pic38.webp';
import Pic39 from './Assets/Pic39.jpg';
import Pic40 from './Assets/Pic40.webp';
import Pic41 from './Assets/Pic41.jpg';
import Pic42 from './Assets/Pic42.jpg';
import Pic43 from './Assets/Pic43.jpg';
import Pic44 from './Assets/Pic44.webp';
import Pic45 from './Assets/Pic45.webp';
import Pic46 from './Assets/Pic46.jpg';
import Pic47 from './Assets/Pic47.jpg';
import Pic48 from './Assets/Pic48.jpg';
import Pic49 from './Assets/Pic49.avif';
import Pic50 from './Assets/Pic50.jpg';
import Pic51 from './Assets/Pic51.jpg';
import Pic53 from './Assets/Pic53.jpg';
import Pic54 from './Assets/Pic54.jpg';
import Pic55 from './Assets/Pic55.jpg';
import Pic56 from './Assets/Pic56.jpg';
import Pic57 from './Assets/Pic57.avif';
import Pic58 from './Assets/Pic58.jpg';
import Pic59 from './Assets/Pic59.jpg';
import Pic60 from './Assets/Pic60.jpg';


// ✅ Updated Product Data with category
const productsData = [
  { id: 1, name: 'Tops', price: 724, size: 'M', color: 'Red', img: Pic1, category: 'Tops' },
  { id: 2, name: 'Ethnic Wear', price: 2540, size: 'XL', color: 'Peach', img: Pic2, category: 'Ethnic Wear' },
  { id: 3, name: 'Tops', price: 375, size: 'S', color: 'Dark Green', img: Pic3, category: 'Tops' },

  // Skirts
  { id: 4, name: 'Skirt', price: 500, size: 'Free Size', color: 'Orange', img: Pic4, category: 'Skirts' },
  { id: 46, name: 'Skirts', price: 1800, size: 'M', color: 'Pink', img: Pic46, category: 'Skirts' },
  { id: 47, name: 'Skirts', price: 900, size: 'S', color: 'White', img: Pic47, category: 'Skirts' },
  { id: 48, name: 'Skirts', price: 1300, size: 'L', color: 'Gray', img: Pic48, category: 'Skirts' },
  { id: 49, name: 'Skirts', price: 1200, size: 'M', color: 'Blue', img: Pic49, category: 'Skirts' },
  { id: 50, name: 'Skirts', price: 1500, size: 'L', color: 'Black', img: Pic50, category: 'Skirts' },
  { id: 51, name: 'Skirts', price: 1800, size: 'M', color: 'Pink', img: Pic51, category: 'Skirts' },
  { id: 53, name: 'Skirts', price: 1300, size: 'L', color: 'Gray', img: Pic53, category: 'Skirts' },
  { id: 54, name: 'Skirts', price: 1200, size: 'M', color: 'Blue', img: Pic54, category: 'Skirts' },
  { id: 55, name: 'Skirts', price: 1500, size: 'L', color: 'Black', img: Pic55, category: 'Skirts' },

  // Ethnic Wear
  { id: 5, name: 'Top', price: 1200, size: 'M', color: 'Blue', img: Pic5, category: 'Ethnic Wear' },
  { id: 6, name: 'Ethnic Wear', price: 1500, size: 'L', color: 'Black', img: Pic6, category: 'Ethnic Wear' },

  // Sarees
  { id: 7, name: 'Saree 1', price: 1800, size: 'M', color: 'Pink', img: Pic7, category: 'Sarees' },
  { id: 8, name: 'Saree 2', price: 900, size: 'S', color: 'White', img: Pic8, category: 'Sarees' },
  { id: 9, name: 'Saree 3', price: 1300, size: 'L', color: 'Gray', img: Pic9, category: 'Sarees' },
  { id: 10, name: 'Saree 4', price: 2000, size: 'M', color: 'Navy', img: Pic10, category: 'Sarees' },
  { id: 11, name: 'Saree 5', price: 750, size: 'S', color: 'Light Blue', img: Pic11, category: 'Sarees' },
  { id: 12, name: 'Saree 6', price: 2500, size: 'XL', color: 'Black', img: Pic12, category: 'Sarees' },
  { id: 13, name: 'Saree 7', price: 1800, size: 'M', color: 'Pink', img: Pic13, category: 'Sarees' },
  { id: 14, name: 'Saree 8', price: 900, size: 'S', color: 'White', img: Pic14, category: 'Sarees' },
  { id: 15, name: 'Saree 9', price: 1300, size: 'L', color: 'Gray', img: Pic15, category: 'Sarees' },
  { id: 16, name: 'Saree 10', price: 2000, size: 'M', color: 'Navy', img: Pic16, category: 'Sarees' },
  { id: 36, name: 'Sarees 11', price: 1800, size: 'M', color: 'Pink', img: Pic36, category: 'Sarees' },
  { id: 38, name: 'Sarees 12', price: 1300, size: 'L', color: 'Gray', img: Pic38, category: 'Sarees' },

  // Tops
  { id: 17, name: 'Tops', price: 900, size: 'S', color: 'White', img: Pic17, category: 'Tops' },
  { id: 18, name: 'Tops', price: 1300, size: 'L', color: 'Gray', img: Pic18, category: 'Tops' },
  { id: 19, name: 'Tops', price: 1200, size: 'M', color: 'Blue', img: Pic19, category: 'Tops' },
  { id: 20, name: 'Tops', price: 1500, size: 'L', color: 'Black', img: Pic20, category: 'Tops' },
  { id: 21, name: 'Tops', price: 2000, size: 'M', color: 'Navy', img: Pic21, category: 'Tops' },
  { id: 22, name: 'Tops', price: 900, size: 'S', color: 'White', img: Pic22, category: 'Tops' },
  { id: 28, name: 'Tops', price: 1300, size: 'L', color: 'Gray', img: Pic28, category: 'Tops' },
  { id: 29, name: 'Tops', price: 2000, size: 'M', color: 'Navy', img: Pic29, category: 'Tops' },

  // Kurthis
  { id: 23, name: 'Kurthis', price: 1300, size: 'L', color: 'Gray', img: Pic23, category: 'Kurthis' },
  { id: 24, name: 'Kurthis', price: 1200, size: 'M', color: 'Blue', img: Pic24, category: 'Kurthis' },
  { id: 25, name: 'Kurthis', price: 1500, size: 'L', color: 'Black', img: Pic25, category: 'Kurthis' },
  { id: 26, name: 'Kurthis', price: 1800, size: 'M', color: 'Pink', img: Pic26, category: 'Kurthis' },
  { id: 27, name: 'Kurthis', price: 900, size: 'S', color: 'White', img: Pic27, category: 'Kurthis' },
  { id: 30, name: 'Kurthis', price: 750, size: 'S', color: 'Light Blue', img: Pic30, category: 'Kurthis' },

  // Blouses
  { id: 37, name: 'Blouses', price: 900, size: 'S', color: 'White', img: Pic37, category: 'Blouses' },
  { id: 39, name: 'Blouses', price: 1200, size: 'M', color: 'Blue', img: Pic39, category: 'Blouses' },
  { id: 40, name: 'Blouses', price: 1500, size: 'L', color: 'Black', img: Pic40, category: 'Blouses' },
  { id: 41, name: 'Blouses', price: 1800, size: 'M', color: 'Pink', img: Pic41, category: 'Blouses' },
  { id: 42, name: 'Blouses', price: 900, size: 'S', color: 'White', img: Pic42, category: 'Blouses' },
  { id: 43, name: 'Blouses', price: 1300, size: 'L', color: 'Gray', img: Pic43, category: 'Blouses' },
  { id: 44, name: 'Blouses', price: 2000, size: 'M', color: 'Navy', img: Pic44, category: 'Blouses' },
  { id: 45, name: 'Blouses', price: 750, size: 'S', color: 'Light Blue', img: Pic45, category: 'Blouses' },

  // Jewellery
  { id: 31, name: 'Jewellery', price: 1800, size: 'M', color: 'Pink', img: Pic31, category: 'Jewellery' },
  { id: 32, name: 'Jewellery', price: 900, size: 'S', color: 'White', img: Pic32, category: 'Jewellery' },
  { id: 33, name: 'Jewellery', price: 1300, size: 'L', color: 'Gray', img: Pic33, category: 'Jewellery' },
  { id: 34, name: 'Jewellery', price: 2000, size: 'M', color: 'Navy', img: Pic34, category: 'Jewellery' },
  { id: 35, name: 'Jewellery', price: 750, size: 'S', color: 'Light Blue', img: Pic35, category: 'Jewellery' },

  // Bottom Wear / Western Wear
  { id: 56, name: 'Bottom wear', price: 2000, size: 'M', color: 'Navy', img: Pic56, category: 'Bottom Wear' },
  { id: 57, name: 'Bottom Wear', price: 900, size: 'S', color: 'White', img: Pic57, category: 'Bottom Wear' },
  { id: 58, name: 'Bottom Wear', price: 1300, size: 'L', color: 'Gray', img: Pic58, category: 'Bottom Wear' },
  { id: 59, name: 'Bottom Wear', price: 1200, size: 'M', color: 'Blue', img: Pic59, category: 'Bottom Wear' },
  { id: 60, name: 'Bottom Wear', price: 1500, size: 'L', color: 'Black', img: Pic60, category: 'Western Wear' }
];

const CollectionPage = () => {
  const [size, setSize] = useState('');
  const [color, setColor] = useState('');
  const [sort, setSort] = useState('');
  const navigate = useNavigate();
  const location = useLocation();

  const selectedCategory = location.state?.category || '';
  const { addToCart, addToWishlist, removeFromWishlist, wishlist } = useContext(ShopContext);

  const filteredProducts = productsData
    .filter(product => (selectedCategory ? product.category === selectedCategory : true))
    .filter(product => (size ? product.size === size : true))
    .filter(product => (color ? product.color === color : true))
    .sort((a, b) => {
      if (sort === 'lowToHigh') return a.price - b.price;
      if (sort === 'highToLow') return b.price - a.price;
      return 0;
    });

  const isInWishlist = (id) => wishlist.some(item => item.id === id);

  return (
    <div style={{ padding: '20px', maxWidth: '1200px', margin: 'auto', backgroundColor: '#f5f5f5' }}>
      <h2>{selectedCategory ? selectedCategory : 'Our Collection'}</h2>

      {/* Filters */}
      <div style={{ display: 'flex', gap: '20px', marginBottom: '20px' }}>
        <select value={size} onChange={(e) => setSize(e.target.value)}>
          <option value="">All Sizes</option>
          <option value="S">S</option>
          <option value="M">M</option>
          <option value="L">L</option>
          <option value="XL">XL</option>
          <option value="Free Size">Free Size</option>
        </select>

        <select value={color} onChange={(e) => setColor(e.target.value)}>
          <option value="">All Colors</option>
          <option value="Red">Red</option>
          <option value="Violet">Violet</option>
          <option value="Black">Black</option>
          <option value="Pink">Pink</option>
          <option value="Blue">Blue</option>
          <option value="White">White</option>
          <option value="Gray">Gray</option>
        </select>

        <select value={sort} onChange={(e) => setSort(e.target.value)}>
          <option value="">Sort By</option>
          <option value="lowToHigh">Price: Low to High</option>
          <option value="highToLow">Price: High to Low</option>
        </select>
      </div>

      {/* Product Grid */}
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '30px' }}>
        {filteredProducts.map((product) => (
          <div key={product.id} style={{
            width: '230px',
            border: '1px solid #ccc',
            borderRadius: '10px',
            padding: '10px',
            textAlign: 'center',
            backgroundColor: '#fff'
          }}>
            <Link to={`/product/${product.id}`} style={{ textDecoration: 'none', color: 'inherit' }}>
              <img
                src={product.img}
                alt={product.name}
                style={{
                  width: '100%',
                  height: '300px',
                  objectFit: 'cover',
                  borderRadius: '8px',
                  cursor: 'pointer'
                }}
              />
              <div style={{ marginTop: '10px', fontSize: '16px', fontWeight: 'bold' }}>
                {product.name}
              </div>
            </Link>
            <div style={{ fontSize: '14px', color: '#555' }}>
              {product.size} | {product.color}
            </div>
            <div style={{ marginTop: '8px', fontSize: '18px', fontWeight: 'bold' }}>
              <FaRupeeSign style={{ verticalAlign: 'middle' }} /> {product.price}
            </div>

            <div style={{ display: 'flex', justifyContent: 'center', gap: '10px', marginTop: '10px' }}>
              <button
                onClick={() => { addToCart(product); navigate('/cart'); }}
                style={{ background: '#483D8B', color: 'white', padding: '6px 10px', borderRadius: '5px', border: 'none', cursor: 'pointer' }}>
                <IoCartOutline /> Add to Cart
              </button>

              <button
                onClick={() => { isInWishlist(product.id) ? removeFromWishlist(product.id) : addToWishlist(product); }}
                style={{
                  background: 'white',
                  color: isInWishlist(product.id) ? 'red' : '#ff4d4f',
                  padding: '6px 10px',
                  border: `1px solid ${isInWishlist(product.id) ? 'red' : '#ff4d4f'}`,
                  borderRadius: '5px',
                  cursor: 'pointer'
                }}>
                {isInWishlist(product.id) ? <FaHeart /> : <CiHeart />}
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Footer */}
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
  );
};

export default CollectionPage;
