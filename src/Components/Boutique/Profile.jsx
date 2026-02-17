import React, { useContext, useRef, useState, useEffect } from "react";
import { ShopContext } from "./ShopContext";
import { useNavigate } from "react-router-dom";
import { FaCheckCircle } from "react-icons/fa"; // ✅ Tick icon

const Profile = () => {
  const { user, setUser, orders, cartItems } = useContext(ShopContext);
  const navigate = useNavigate();

  const fileInputRef = useRef(null);
  const [profilePic, setProfilePic] = useState(
    localStorage.getItem("profilePic") ||
      "https://cdn-icons-png.flaticon.com/512/847/847969.png"
  );

  useEffect(() => {
    const savedPic = localStorage.getItem("profilePic");
    if (savedPic) setProfilePic(savedPic);
  }, []);

  if (!user) {
    return (
      <div style={{ padding: "50px", textAlign: "center" }}>
        <h2 style={{ color: "#483D8B" }}>You are not logged in.</h2>
        <button
          onClick={() => navigate("/login")}
          style={{
            padding: "12px 25px",
            marginTop: "20px",
            background: "#483D8B",
            color: "#fff",
            border: "none",
            borderRadius: "8px",
            cursor: "pointer",
          }}
        >
          Go to Login
        </button>
      </div>
    );
  }

  const handleLogout = () => {
    setUser(null);
    localStorage.removeItem("user");
    navigate("/home");
  };

  const handleImageClick = () => fileInputRef.current.click();

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setProfilePic(reader.result);
        localStorage.setItem("profilePic", reader.result);
      };
      reader.readAsDataURL(file);
    }
  };

  return (
    <div
      style={{
        maxWidth: "1000px",
        margin: "50px auto",
        padding: "20px",
        display: "flex",
        flexDirection: "column",
        gap: "30px",
        fontFamily: "Arial, sans-serif",
      }}
    >
      {/* Profile Header */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: "20px",
          background: "#FFF0F5", // soft pink
          padding: "20px",
          borderRadius: "15px",
          boxShadow: "0px 5px 15px rgba(0,0,0,0.1)",
        }}
      >
        <img
          src={profilePic}
          alt="profile"
          onClick={handleImageClick}
          style={{
            width: "120px",
            height: "120px",
            borderRadius: "50%",
            cursor: "pointer",
            border: "4px solid #483D8B",
            objectFit: "cover",
          }}
        />
        <input
          type="file"
          accept="image/*"
          ref={fileInputRef}
          style={{ display: "none" }}
          onChange={handleFileChange}
        />
        <div>
          <h2 style={{ margin: 0, color: "#483D8B" }}>
            {user.name || "Boutique User"}
          </h2>
          <p style={{ margin: "5px 0", color: "#555" }}>{user.email}</p>
          <p style={{ margin: "5px 0", color: "#777" }}>
            {user.gender ? `Gender: ${user.gender}` : ""}
            {user.age ? ` | Age: ${user.age}` : ""}
          </p>
        </div>
      </div>

      {/* Info Cards */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
          gap: "20px",
        }}
      >
        {/* Personal Info */}
        <div
          style={{
            background: "#FFFAE3", // light yellow
            padding: "20px",
            borderRadius: "15px",
            boxShadow: "0px 4px 20px rgba(0,0,0,0.08)",
          }}
        >
          <h3 style={{ marginBottom: "15px", color: "#FFA500" }}>
            My Information
          </h3>
          <p>
            <FaCheckCircle style={{ color: "#32CD32", marginRight: "6px" }} />
            <strong>Full Name:</strong> {user.name || "N/A"}
          </p>
          <p>
            <FaCheckCircle style={{ color: "#32CD32", marginRight: "6px" }} />
            <strong>Email:</strong> {user.email}
          </p>
          <p>
            <FaCheckCircle style={{ color: "#32CD32", marginRight: "6px" }} />
            <strong>Gender:</strong> {user.gender || "N/A"}
          </p>
          <p>
            <FaCheckCircle style={{ color: "#32CD32", marginRight: "6px" }} />
            <strong>Age:</strong> {user.age || "N/A"}
          </p>
        </div>

        {/* Boutique Stats */}
        <div
          style={{
            background: "#E3F6FF", // light cyan
            padding: "20px",
            borderRadius: "15px",
            boxShadow: "0px 4px 20px rgba(0,0,0,0.08)",
          }}
        >
          <h3 style={{ marginBottom: "15px", color: "#1E90FF" }}>
            My Boutique Stats
          </h3>
          <p>
            <FaCheckCircle style={{ color: "#32CD32", marginRight: "6px" }} />
            <strong>Items in Cart:</strong> {cartItems.length}
          </p>
          <p>
            <FaCheckCircle style={{ color: "#32CD32", marginRight: "6px" }} />
            <strong>Orders Placed:</strong> {orders.length}
          </p>
        </div>

        {/* Quick Actions */}
        <div
          style={{
            background: "#FFF0F5", // soft lavender
            padding: "20px",
            borderRadius: "15px",
            boxShadow: "0px 4px 20px rgba(0,0,0,0.08)",
            display: "flex",
            flexDirection: "column",
            gap: "12px",
          }}
        >
          <h3 style={{ marginBottom: "10px", color: "#8A2BE2" }}>
            Quick Actions
          </h3>
          <button
            onClick={() => navigate("/orders")}
            style={{
              padding: "12px",
              background: "#8A2BE2",
              color: "#fff",
              border: "none",
              borderRadius: "8px",
              cursor: "pointer",
              fontWeight: "bold",
            }}
          >
            View Orders
          </button>
          <button
            onClick={() => navigate("/cart")}
            style={{
              padding: "12px",
              background: "#6A5ACD",
              color: "#fff",
              border: "none",
              borderRadius: "8px",
              cursor: "pointer",
              fontWeight: "bold",
            }}
          >
            Go to Cart
          </button>
          <button
            onClick={handleLogout}
            style={{
              padding: "12px",
              background: "#DC143C",
              color: "#fff",
              border: "none",
              borderRadius: "8px",
              cursor: "pointer",
              fontWeight: "bold",
            }}
          >
            Logout
          </button>
        </div>
      </div>
    </div>
  );
};

export default Profile;
