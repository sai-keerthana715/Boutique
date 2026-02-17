import React, { useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { ShopContext } from './ShopContext';
import { FaTrash } from 'react-icons/fa';
import { IoCartOutline } from 'react-icons/io5';

const Wishlist = () => {
  const { wishlist, removeFromWishlist, addToCart } = useContext(ShopContext);
  const navigate = useNavigate();

  if (wishlist.length === 0) {
    return <h2 style={{ textAlign: 'center', marginTop: '40px' }}>Your wishlist is empty ❤️</h2>;
  }

  return (
    <div style={{ padding: '40px' }}>
      <h2 style={{ marginBottom: '20px', textAlign: 'center' }}>My Wishlist</h2>

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(4, 1fr)', // 4 products per row
          gap: '20px',
        }}
      >
        {wishlist.map((product) => (
          <div
            key={product.id}
            style={{
              border: '1px solid #ddd',
              borderRadius: '10px',
              padding: '15px',
              textAlign: 'center',
              background: '#fff',
            }}
          >
            <img
              src={product.Image || product.img}
              alt={product.name}
              style={{
                width: '100%',
                height: '220px',
                objectFit: 'cover',
                borderRadius: '8px',
                cursor: 'pointer',
              }}
              onClick={() => navigate(`/product/${product.id}`, { state: { product } })}
            />

            <h3 style={{ marginTop: '10px' }}>{product.name}</h3>
            <p style={{ fontWeight: 'bold' }}>₹{product.price}</p>

            {/* Action buttons */}
            <div style={{ display: 'flex', justifyContent: 'center', gap: '10px', marginTop: '10px' }}>
              {/* ✅ Add only clicked product to cart */}
              <button
                onClick={() => {
                  addToCart(product); // only this product
                  navigate('/cart');  // go to cart page
                }}
                style={{
                  padding: '8px 12px',
                  background: '#483D8B',
                  color: '#fff',
                  border: 'none',
                  borderRadius: '5px',
                  cursor: 'pointer',
                }}
              >
                <IoCartOutline style={{ marginRight: '6px' }} />
                Add to Cart
              </button>

              {/* Remove from Wishlist */}
              <button
                onClick={() => removeFromWishlist(product.id)}
                style={{
                  padding: '8px 12px',
                  background: '#ff4d4d',
                  color: '#fff',
                  border: 'none',
                  borderRadius: '5px',
                  cursor: 'pointer',
                }}
              >
                <FaTrash style={{ marginRight: '6px' }} />
                Remove
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Wishlist;
