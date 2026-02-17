import React, { useContext } from "react";
import { useParams } from "react-router-dom";
import { IoCartOutline } from "react-icons/io5";
import { FaHeart } from "react-icons/fa"; // heart icon
import { ShopContext } from "./ShopContext";
import Pic1 from "./Assets/Pic1.jpg";
import Pic2 from "./Assets/Pic2.jpg";
import Pic3 from "./Assets/Pic3.webp";
import img1 from "./Assets/img1.jpg";

const productsData = [
  { id: 4, name: "Dress", Image: img1, price: 999 },
  { id: 1, name: "Women Floral Printed Fit & Flare Midi Dress", price: 724, category: "Women", size: "M", color: "Red", Image: Pic1 },
  { id: 2, name: "Frock", price: 2540, category: "Women", size: "XL", color: "Peach", Image: Pic2 },
  { id: 3, name: "Women Gown Multicolor Maxi/Full Length Dress", price: 375, category: "Women", size: "S", color: "Dark Green", Image: Pic3 },
];

const ProductDetails = () => {
  const { id } = useParams();
  const product = productsData.find((p) => p.id === parseInt(id));

  const { addToCart, addToWishlist, removeFromWishlist, wishlist } = useContext(ShopContext);

  if (!product) {
    return <h2 style={{ padding: "20px", textAlign: "center" }}>Product not found</h2>;
  }

  const isInWishlist = wishlist.some((item) => item.id === product.id);

  return (
    <div style={{ display: "flex", padding: "40px", gap: "10px", flexWrap: "wrap" }}>
      {/* Image Section */}
      <div style={{ flex: "1", position: "relative" }}>
        <img
          src={product.Image || ""}
          alt={product.name || "Product"}
          style={{ width: "100%", maxWidth: "400px", borderRadius: "10px" }}
        />

        {/* ❤️ Heart Icon (wishlist) */}
        <FaHeart
          onClick={() => (isInWishlist ? removeFromWishlist(product.id) : addToWishlist(product))}
          style={{
            position: "absolute",
            bottom: "15px",
            right: "15px",
            fontSize: "28px",
            cursor: "pointer",
            color: isInWishlist ? "red" : "#ccc",
            transition: "0.3s"
          }}
        />
      </div>

      {/* Details Section */}
      <div style={{ flex: "1.5", maxWidth: "1200px", marginTop: "50px" }}>
        <h2 style={{ fontSize: "28px", marginBottom: "20px" }}>{product.name}</h2>
        <p style={{ fontSize: "22px", marginBottom: "10px" }}>₹{product.price}</p>

        <p><strong>Color:</strong> {product.color || "N/A"}</p>
        <p><strong>Category:</strong> {product.category || "N/A"}</p>

        <div style={{ display: "flex", gap: "20px", marginTop: "30px" }}>
          <button
            onClick={() => addToCart(product)}
            style={{
              backgroundColor: "#483D8B",
              color: "white",
              padding: "10px 20px",
              borderRadius: "5px",
              border: "none",
              fontSize: "16px",
              cursor: "pointer"
            }}
          >
            <IoCartOutline style={{ marginRight: "8px" }} />
            Buy Now
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductDetails;
