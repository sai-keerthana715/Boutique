import React, { useContext, useEffect, useState } from "react";
import { ShopContext } from "./ShopContext";
import { FaRupeeSign } from "react-icons/fa";

const Orders = () => {
  const { orders, user } = useContext(ShopContext);
  const [userOrders, setUserOrders] = useState([]);

  // Filter orders for the logged-in user
  useEffect(() => {
    if (user) {
      const filtered = orders.filter(order => order.userId === user.id);
      setUserOrders(filtered);
    } else {
      setUserOrders([]);
    }
  }, [orders, user]);

  if (!user) {
    return <div style={{ padding: "40px" }}>Please log in to see your orders.</div>;
  }

  if (!userOrders.length) {
    return <div style={{ padding: "40px" }}>No orders yet.</div>;
  }

  return (
    <div style={{ padding: "40px" }}>
      <h2>Your Orders</h2>
      {userOrders.map((order, idx) => (
        <div key={idx} style={{
          border: "1px solid #ddd",
          borderRadius: "5px",
          padding: "10px",
          margin: "10px 0"
        }}>
          <div style={{ marginBottom: "10px", fontWeight: "bold" }}>Order #{order.id} - Ordered on: {order.date}</div>
          {order.items.map((item, i) => (
            <div key={i} style={{ display: "flex", alignItems: "center", marginBottom: "10px" }}>
              <img src={item.img} alt={`product-${item.id}`} style={{ width: "100px", height: "100px", objectFit: "cover", borderRadius: "5px" }} />
              <div style={{ marginLeft: "20px" }}>
                <div>Product #{item.id}</div>
                <div>Price: <FaRupeeSign /> {item.price}</div>
                <div>Quantity: {item.quantity}</div>
              </div>
            </div>
          ))}
        </div>
      ))}
    </div>
  );
};

export default Orders;
