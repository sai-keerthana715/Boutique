import React, { useContext } from "react";
import { useNavigate, NavLink } from "react-router-dom";
import { ShopContext } from "./ShopContext";
import { FaRupeeSign } from "react-icons/fa";
import { IoCartOutline } from "react-icons/io5";
import { CiHeart } from "react-icons/ci";
import { FaHeart } from "react-icons/fa";

// Categories images
import sari from './Assets/sari.webp';
import tops from './Assets/tops.webp';
import blouse from './Assets/blouse.jpg';
import ethnic from './Assets/ethnic.jpg';
import kurthis from './Assets/kurthis.webp';
import pants from './Assets/pants.jpg';
import skirts from './Assets/skirts.jpg';
import jew from './Assets/jew.webp';

// Product images
import img1 from './Assets/img1.jpg';
import img2 from './Assets/img2.webp';
import img3 from './Assets/img3.webp';
import img4 from './Assets/img4.webp';
import img5 from './Assets/img5.webp';
import img6 from './Assets/img6.webp';
import img7 from './Assets/img7.webp';
import img8 from './Assets/img8.webp';

// ✅ Product Data with category
const productData = [
  { id: 1, name: "Frock", img: img1, price: 999, category: "Dresses" },
  { id: 2, name: "Top", img: img2, price: 899, category: "Dresses" },
  { id: 3, name: "Ethnic Wear", img: img3, price: 749, category: "Dresses" },
  { id: 4, name: "Frock", img: img4, price: 1299, category: "Dresses" },
  { id: 5, name: "Saree 1", img: img5, price: 1599, category: "Sarees" },
  { id: 6, name: "Saree 2", img: img6, price: 1399, category: "Sarees" },
  { id: 7, name: "Top 1", img: img7, price: 899, category: "Tops" },
  { id: 8, name: "Top 2", img: img8, price: 999, category: "Tops" },
];

const Home = () => {
  const { addToCart, addToWishlist, removeFromWishlist, wishlist } = useContext(ShopContext);
  const navigate = useNavigate();

  const categories = [
    { name: "Sarees", image: sari },
    { name: "Tops", image: tops },
    { name: "Blouses", image: blouse },
    { name: "Ethnic Wear", image: ethnic },
    { name: "Kurthis", image: kurthis },
    { name: "Bottom Wear", image: pants },
    { name: "Skirts", image: skirts },
    { name: "Jewellery", image: jew },
  ];

  const toggleWishlist = (product) => {
    const exists = wishlist.find((item) => item.id === product.id);
    if (exists) {
      removeFromWishlist(product.id);
    } else {
      addToWishlist(product);
    }
  };

  // ✅ Navigate to collection with selected category
  const handleCategoryClick = (categoryName) => {
    navigate('/collection', { state: { category: categoryName } });
  };

  return (
    <div>
      {/* Categories */}
      <h2 style={{ marginTop: "30px", marginLeft: "20px", border: "1px solid black", background: "#900C3F", color: "white" }}>
        Categories
      </h2>
      <div style={{ marginTop: "40px", display: "flex", gap: "15px", flexWrap: "wrap", marginLeft: "40px" }}>
        {categories.map((category, index) => (
          <div key={index} style={{ textAlign: "center", cursor: "pointer" }} onClick={() => handleCategoryClick(category.name)}>
            <img
              src={category.image}
              alt={category.name}
              style={{ width: "100px", height: "100px", borderRadius: "50%" }}
            />
            <p style={{ marginTop: "8px", fontWeight: "bold" }}>{category.name}</p>
          </div>
        ))}
      </div>

      {/* New Launch */}
      <h1 style={{ margin: "20px" }}>New Launch</h1>
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(4, 1fr)",
          gap: "20px",
          padding: "20px",
        }}
      >
        {productData.map((product) => {
          const inWishlist = wishlist.some((item) => item.id === product.id);

          return (
            <div
              key={product.id}
              style={{
                border: "1px solid #ccc",
                borderRadius: "10px",
                padding: "15px",
                textAlign: "center",
                background: "#fff",
              }}
            >
              <img
                src={product.img}
                alt={product.name}
                style={{ width: "100%", height: "220px", objectFit: "cover", borderRadius: "8px", cursor: "pointer" }}
                onClick={() =>
                  navigate(`/product/${product.id}`, { state: { product } })
                }
              />
              <h3 style={{ marginTop: "10px" }}>{product.name}</h3>
              <div style={{ marginTop: "5px", fontSize: "18px", fontWeight: "bold" }}>
                <FaRupeeSign /> {product.price}
              </div>

              {/* Buttons */}
              <div style={{ marginTop: "10px", display: "flex", justifyContent: "center", gap: "10px" }}>
                <button
                  onClick={() => {
                    addToCart(product);
                    navigate("/cart");
                  }}
                  style={{
                    backgroundColor: "#483D8B",
                    color: "white",
                    border: "none",
                    borderRadius: "5px",
                    padding: "8px 12px",
                    cursor: "pointer",
                  }}
                >
                  <IoCartOutline /> Add
                </button>

                <button
                  onClick={() => toggleWishlist(product)}
                  style={{
                    background: "white",
                    color: inWishlist ? "red" : "#ff4d4f",
                    border: "1px solid #ff4d4f",
                    borderRadius: "5px",
                    padding: "6px 10px",
                    cursor: "pointer",
                  }}
                >
                  {inWishlist ? <FaHeart /> : <CiHeart />}
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default Home;
