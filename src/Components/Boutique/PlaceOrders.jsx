import React from "react";
import { useLocation, useNavigate } from "react-router-dom";

export default function PlaceOrders() {
  const location = useLocation();
  const navigate = useNavigate();
  const product = location.state?.product;

  const confirmOrder = () => {
    const existing = JSON.parse(localStorage.getItem("orders") || "[]");
    existing.push({ ...product, date: new Date().toLocaleString() });
    localStorage.setItem("orders", JSON.stringify(existing));
    alert("Order placed successfully!");
    navigate("/orders");
  };

  if (!product) return <div style={{ padding: "40px" }}>No product selected.</div>;

  return (
    <div style={{ padding: "40px" }}>
      <h2>Confirm Your Order</h2>
      <img src={product.img} alt={product.name} style={{ width: "250px" }} />
      <h3>{product.name}</h3>
      <p>Price: ₹{product.price}</p>
      <button onClick={confirmOrder} style={{ background: "#483D8B", color: "white", padding: "10px", border: "none", borderRadius: "5px" }}>
        Confirm Order
      </button>
    </div>
  );
}
