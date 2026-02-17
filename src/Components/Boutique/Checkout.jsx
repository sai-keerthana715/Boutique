import React, { useState, useContext, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { ShopContext } from "./ShopContext";

const Checkout = () => {
  const navigate = useNavigate();
  const { cartItems, clearCart, user, addToOrders } = useContext(ShopContext);

  const [formData, setFormData] = useState({
    fullName: "",
    address: "",
    city: "",
    state: "",
    zip: "",
    phone: "",
    payment: "",
    onlinePaymentType: "",
    upiId: "",
    amount: ""
  });

  const [transactionDone, setTransactionDone] = useState(false);

  // Auto-fill Full Name if user is logged in
  useEffect(() => {
    if (user) {
      setFormData((prev) => ({
        ...prev,
        fullName: user.name || "",
      }));
    }
  }, [user]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // Simulate payment transaction
  const handleTransaction = () => {
    if (!formData.upiId || !formData.amount) {
      alert("Please enter UPI ID and amount to proceed with transaction.");
      return;
    }
    alert(`Transaction successful via ${formData.onlinePaymentType}!\nAmount: ₹${formData.amount}`);
    setTransactionDone(true);
  };

  const handlePlaceOrder = () => {
    if (cartItems.length === 0) {
      alert("Your cart is empty!");
      return;
    }

    // For online payment, require transaction confirmation
    if (formData.payment === "Online Payment" && !transactionDone) {
      alert("Please complete the transaction before placing order!");
      return;
    }

    // Validate all fields
    const requiredFields = ["fullName", "address", "city", "state", "zip", "phone", "payment"];
    for (let field of requiredFields) {
      if (!formData[field].trim()) {
        alert("Please fill in all shipping and payment details!");
        return;
      }
    }

    // Add cart items to orders in ShopContext
    addToOrders(cartItems);

    // Navigate to order tracking page
    navigate("/order-tracking", {
      state: {
        customer: formData,
        items: cartItems,
        trackingStatus: "Order Placed",
        location: "Warehouse"
      }
    });

    // Clear the cart
    clearCart();
  };

  return (
    <div style={{ margin: "100px auto", maxWidth: "800px" }}>
      <h2 style={{ marginBottom: "20px", textAlign: "center" }}>Checkout</h2>

      <div style={sectionStyle}>
        <h3 style={{ marginBottom: "15px" }}>Shipping Details</h3>
        <form>
          <input type="text" name="fullName" placeholder="Full Name" value={formData.fullName} onChange={handleChange} style={inputStyle} />
          <input type="text" name="address" placeholder="Address" value={formData.address} onChange={handleChange} style={inputStyle} />
          <input type="text" name="city" placeholder="City" value={formData.city} onChange={handleChange} style={inputStyle} />
          <input type="text" name="state" placeholder="State" value={formData.state} onChange={handleChange} style={inputStyle} />
          <input type="text" name="zip" placeholder="Zip Code" value={formData.zip} onChange={handleChange} style={inputStyle} />
          <input type="text" name="phone" placeholder="Phone Number" value={formData.phone} onChange={handleChange} style={inputStyle} />
        </form>
      </div>

      <div style={sectionStyle}>
        <h3 style={{ marginBottom: "15px" }}>Payment Method</h3>
        <div>
          <input
            type="radio"
            name="payment"
            value="Cash on Delivery"
            checked={formData.payment === "Cash on Delivery"}
            onChange={handleChange}
          /> Cash on Delivery
        </div>
        <div>
          <input
            type="radio"
            name="payment"
            value="Online Payment"
            checked={formData.payment === "Online Payment"}
            onChange={handleChange}
          /> Online Payment
        </div>

        {formData.payment === "Online Payment" && (
          <div style={{ marginTop: "10px" }}>
            <select
              name="onlinePaymentType"
              value={formData.onlinePaymentType}
              onChange={handleChange}
              style={{ ...inputStyle, marginBottom: "10px" }}
            >
              <option value="">Select Payment Option</option>
              <option value="PhonePe">PhonePe</option>
              <option value="Google Pay">Google Pay</option>
              <option value="Paytm">Paytm</option>
              <option value="Other">Other</option>
            </select>

            {formData.onlinePaymentType && (
              <>
                <input
                  type="text"
                  name="upiId"
                  placeholder={`${formData.onlinePaymentType} UPI ID / Number`}
                  value={formData.upiId}
                  onChange={handleChange}
                  style={inputStyle}
                />
                <input
                  type="number"
                  name="amount"
                  placeholder="Amount to Pay"
                  value={formData.amount}
                  onChange={handleChange}
                  style={inputStyle}
                />

                {!transactionDone && (
                  <button
                    type="button"
                    onClick={handleTransaction}
                    style={{ ...buttonStyle, backgroundColor: "#28a745", marginTop: "10px" }}
                  >
                    Pay ₹{formData.amount || 0} via {formData.onlinePaymentType}
                  </button>
                )}

                {transactionDone && <p style={{ color: "green", fontWeight: "bold", marginTop: "10px" }}>Transaction Completed ✅</p>}
              </>
            )}
          </div>
        )}
      </div>

      <div style={{ textAlign: "center", marginTop: "20px" }}>
        <button onClick={handlePlaceOrder} style={buttonStyle}>Place Order</button>
      </div>
    </div>
  );
};

const sectionStyle = {
  backgroundColor: "#f8f8f8",
  padding: "20px",
  borderRadius: "8px",
  marginBottom: "20px"
};

const inputStyle = {
  display: "block",
  width: "100%",
  padding: "10px",
  marginBottom: "10px",
  border: "1px solid #ccc",
  borderRadius: "5px"
};

const buttonStyle = {
  backgroundColor: "#007bff",
  color: "white",
  padding: "14px 22px",
  border: "none",
  borderRadius: "5px",
  cursor: "pointer",
  fontSize: "18px"
};

export default Checkout;
