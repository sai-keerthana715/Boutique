import React from "react";
import { useLocation, useNavigate } from "react-router-dom";

const OrderTracking = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { customer, items, trackingStatus, location: currentLocation } = location.state || {};

  if (!customer || !items) {
    return (
      <div style={{ padding: "50px", textAlign: "center" }}>
        <h2 style={{ color: "#FF7F50", fontWeight: "bold" }}>No order found</h2>
        <button
          onClick={() => navigate("/")}
          style={{
            padding: "12px 25px",
            background: "#20B2AA",
            color: "#fff",
            border: "none",
            borderRadius: "10px",
            cursor: "pointer",
            marginTop: "20px",
            fontWeight: "bold",
          }}
        >
          Go Home
        </button>
      </div>
    );
  }

  // Define the order steps
  const steps = [
    { label: "Order Placed", emoji: "🛒" },
    { label: "Packed", emoji: "📦" },
    { label: "Out for Delivery", emoji: "🚚" },
    { label: "Delivered", emoji: "🏠" },
  ];

  // Map current tracking status to index
  const currentStepIndex = steps.findIndex(
    step => trackingStatus.toLowerCase() === step.label.toLowerCase()
  );

  return (
    <div style={{ margin: "50px auto", maxWidth: "950px", fontFamily: "Arial, sans-serif" }}>
      <h2 style={{ textAlign: "center", color: "#6A5ACD", fontWeight: "bold", marginBottom: "40px" }}>🌟 Order Tracking 🌟</h2>

      {/* Customer Info */}
      <div
        style={{
          background: "linear-gradient(135deg, #D8BFD8 0%, #E6E6FA 100%)",
          padding: "25px",
          borderRadius: "15px",
          boxShadow: "0px 8px 20px rgba(0,0,0,0.15)",
          marginBottom: "35px",
          border: "2px solid #9370DB",
        }}
      >
        <h3 style={{ color: "#9370DB", marginBottom: "15px" }}>Customer Information</h3>
        <p><strong>Name:</strong> {customer.fullName}</p>
        <p><strong>Address:</strong> {customer.address}, {customer.city}, {customer.state}, {customer.zip}</p>
        <p><strong>Phone:</strong> {customer.phone}</p>
        <p><strong>Payment Method:</strong> {customer.payment}</p>
      </div>

      {/* Ordered Items */}
      <div
        style={{
          background: "linear-gradient(135deg, #98FB98 0%, #F0FFF0 100%)",
          padding: "25px",
          borderRadius: "15px",
          boxShadow: "0px 8px 20px rgba(0,0,0,0.15)",
          marginBottom: "35px",
          border: "2px solid #32CD32",
        }}
      >
        <h3 style={{ color: "#32CD32", marginBottom: "20px" }}>Ordered Items</h3>
        {items.map((item, index) => (
          <div
            key={index}
            style={{
              display: "flex",
              gap: "20px",
              alignItems: "center",
              marginBottom: "15px",
              padding: "15px",
              background: "#FFF",
              borderRadius: "10px",
              boxShadow: "0px 4px 12px rgba(0,0,0,0.1)",
              borderLeft: "6px solid #FF8C00",
            }}
          >
            <img
              src={item.img || item.Image}
              alt={item.name}
              style={{ width: "80px", height: "80px", objectFit: "cover", borderRadius: "10px" }}
            />
            <div>
              <p style={{ fontWeight: "bold", color: "#FF8C00", fontSize: "16px" }}>{item.name}</p>
              <p style={{ color: "#555" }}>Qty: {item.quantity || 1}</p>
              <p style={{ color: "#555" }}>Price: ₹{item.price}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Visual Tracking Status */}
      <div
        style={{
          background: "linear-gradient(135deg, #FFDAB9 0%, #FFE4B5 100%)",
          padding: "25px",
          borderRadius: "15px",
          boxShadow: "0px 8px 20px rgba(0,0,0,0.15)",
          border: "2px solid #FF7F50",
          marginBottom: "35px",
        }}
      >
        <h3 style={{ color: "#FF7F50", marginBottom: "25px" }}>Tracking Status</h3>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          {steps.map((step, index) => {
            const completed = index <= currentStepIndex;
            return (
              <div key={index} style={{ textAlign: "center", flex: 1 }}>
                <div
                  style={{
                    width: "40px",
                    height: "40px",
                    borderRadius: "50%",
                    background: completed ? "#32CD32" : "#eee",
                    margin: "0 auto",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: "20px",
                    color: completed ? "#fff" : "#888",
                    fontWeight: "bold",
                    border: completed ? "3px solid #228B22" : "3px solid #ccc",
                  }}
                >
                  {completed ? "✔" : step.emoji}
                </div>
                <p style={{ marginTop: "8px", fontWeight: "bold", color: completed ? "#228B22" : "#555" }}>{step.label}</p>
                {index < steps.length - 1 && (
                  <div
                    style={{
                      height: "4px",
                      background: completed ? "#32CD32" : "#ccc",
                      margin: "0 auto",
                      marginTop: "-22px",
                      width: "100%",
                      zIndex: "-1",
                    }}
                  />
                )}
              </div>
            );
          })}
        </div>
      </div>

      <div style={{ textAlign: "center", marginTop: "40px" }}>
        <button
          onClick={() => navigate("/")}
          style={{
            padding: "12px 30px",
            background: "#20B2AA",
            color: "#fff",
            border: "none",
            borderRadius: "12px",
            cursor: "pointer",
            fontWeight: "bold",
            fontSize: "16px",
          }}
        >
          Back to Home
        </button>
      </div>
    </div>
  );
};

export default OrderTracking;
