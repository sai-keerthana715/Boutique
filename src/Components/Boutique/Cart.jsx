import React, { useContext } from "react";
import { ShopContext } from "./ShopContext";
import { FaRupeeSign } from "react-icons/fa";
import { useNavigate } from "react-router-dom";

const Cart = () => {
  const { cartItems, removeFromCart, updateQuantity, getCartTotal } = useContext(ShopContext);
  const navigate = useNavigate();

  if (cartItems.length === 0) return <div style={{ padding: "40px", fontSize: "18px" }}>Your cart is empty.</div>;

  return (
    <div style={{ padding: "40px", maxWidth: "1200px", margin: "auto" }}>
      <h2 style={{ marginBottom: "20px", color: "#483D8B" }}>My Cart</h2>
      <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'center' }}>
        <thead>
          <tr style={{ borderBottom: '2px solid #ccc', backgroundColor: '#f5f5f5' }}>
            <th style={{ padding: '12px' }}>Image</th>
            <th style={{ padding: '12px' }}>Name</th>
            <th style={{ padding: '12px' }}>Size / Color</th>
            <th style={{ padding: '12px' }}>Price</th>
            <th style={{ padding: '12px' }}>Quantity</th>
            <th style={{ padding: '12px' }}>Subtotal</th>
            <th style={{ padding: '12px' }}>Action</th>
          </tr>
        </thead>
        <tbody>
          {cartItems.map(item => (
            <tr key={item.id} style={{ borderBottom: '1px solid #ddd' }}>
              <td style={{ padding: '10px' }}>
                <img
                  src={item.img || item.Image}
                  alt={item.name}
                  style={{ width: '80px', height: '80px', objectFit: 'cover', borderRadius: '8px' }}
                />
              </td>
              <td style={{ padding: '10px', fontWeight: '500' }}>{item.name}</td>
              <td style={{ padding: '10px' }}>{item.size || '-'} / {item.color || '-'}</td>
              <td style={{ padding: '10px', fontWeight: '500' }}><FaRupeeSign /> {item.price}</td>
              <td style={{ padding: '10px' }}>
                <input
                  type="number"
                  min="1"
                  value={item.quantity}
                  onChange={(e) => updateQuantity(item.id, parseInt(e.target.value))}
                  style={{
                    width: '60px',
                    padding: '5px',
                    textAlign: 'center',
                    borderRadius: '5px',
                    border: '1px solid #ccc'
                  }}
                />
              </td>
              <td style={{ padding: '10px', fontWeight: '500' }}><FaRupeeSign /> {item.price * item.quantity}</td>
              <td style={{ padding: '10px' }}>
                <button
                  onClick={() => removeFromCart(item.id)}
                  style={{
                    background: 'red',
                    color: 'white',
                    border: 'none',
                    padding: '6px 12px',
                    cursor: 'pointer',
                    borderRadius: '5px'
                  }}
                >
                  Remove
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      <div style={{ marginTop: '30px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap' }}>
        <h3>Total: <FaRupeeSign /> {getCartTotal()}</h3>
        <button
          style={{
            padding: '12px 25px',
            background: '#483D8B',
            color: 'white',
            border: 'none',
            borderRadius: '5px',
            cursor: 'pointer'
          }}
          onClick={() => navigate('/checkout')}
        >
          Proceed to Checkout
        </button>
      </div>
    </div>
  );
};

export default Cart;
