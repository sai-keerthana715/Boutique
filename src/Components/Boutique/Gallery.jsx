import React, { useContext } from "react";
import { useNavigate } from "react-router-dom";
import { ShopContext } from "./ShopContext";
import { FaRupeeSign } from "react-icons/fa";

const galleryProducts = [
  { id: 101, img: "/Assets/images/Pic1.jpg", name: "Floral Dress", price: 799 },
  { id: 102, img: "/Assets/images/Pic2.jpg", name: "Evening Frock", price: 899 },
  { id: 103, img: "/Assets/img3.webp", name: "Casual Kurti", price: 599 },
  { id: 104, img: "/Assets/img4.webp", name: "Designer Saree", price: 1499 },
  { id: 105, img: "/Assets/img5.webp", name: "Party Gown", price: 1899 },
];

export default function Gallery() {
  const { addToCart } = useContext(ShopContext);
  const navigate = useNavigate();

  const placeOrder = (product) => {
    addToCart(product);
    navigate("/place-order", { state: { product } });
  };

  return (
    <div style={{ padding: "40px" }}>
      <h1 style={{ textAlign: "center" }}>Our Latest Collection</h1>
      <div style={{ display: "flex", flexWrap: "wrap", gap: "20px", justifyContent: "center" }}>
        {galleryProducts.map((product) => (
          <div key={product.id} style={{ width: "250px", border: "1px solid #ddd", borderRadius: "8px", padding: "10px", textAlign: "center" }}>
            <img
              src={product.img}
              alt={product.name}
              style={{ width: "100%", height: "250px", objectFit: "cover" }}
            />
            <h3>{product.name}</h3>
            <div style={{ fontWeight: "bold", marginBottom: "10px" }}>
              <FaRupeeSign /> {product.price}
            </div>
            <button
              onClick={() => placeOrder(product)}
              style={{ background: "#483D8B", color: "white", padding: "8px", border: "none", borderRadius: "5px", cursor: "pointer" }}
            >
              Order Now
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
