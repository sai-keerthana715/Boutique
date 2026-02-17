import React, { useState, useContext } from "react";
import { ShopContext } from "./ShopContext";

const Auth = ({ closeModal }) => {
  const { loginUser } = useContext(ShopContext);
  const [isLogin, setIsLogin] = useState(true);
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    gender: "",
    age: "",
    phone: "",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const toggleMode = () => {
    setIsLogin(!isLogin);
    setForm({ name: "", email: "", password: "", gender: "", age: "", phone: "" });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (isLogin) {
      // Login
      const savedUser = JSON.parse(localStorage.getItem("user"));
      if (
        savedUser &&
        savedUser.email === form.email &&
        savedUser.password === form.password
      ) {
        loginUser(savedUser);
        alert("Login successful!");
        closeModal();
      } else {
        alert("Invalid email or password.");
      }
    } else {
      // Signup
      localStorage.setItem("user", JSON.stringify(form));
      loginUser(form);
      alert("Signup successful!");
      closeModal();
    }
  };

  return (
    <div
      style={{
        padding: "20px",
        maxWidth: "400px",
        margin: "auto",
        background: "#fff",
        borderRadius: "8px",
      }}
    >
      <h2 style={{ textAlign: "center" }}>
        {isLogin ? "Login" : "Create Account"}
      </h2>
      <form onSubmit={handleSubmit}>
        {!isLogin && (
          <>
            <input
              type="text"
              name="name"
              placeholder="Full Name"
              value={form.name}
              onChange={handleChange}
              required
              style={{ width: "100%", padding: "10px", margin: "10px 0" }}
            />
            <select
              name="gender"
              value={form.gender}
              onChange={handleChange}
              required
              style={{ width: "100%", padding: "10px", margin: "10px 0" }}
            >
              <option value="">Select Gender</option>
              <option value="Female">Female</option>
              <option value="Male">Male</option>
              <option value="Other">Other</option>
            </select>
            <input
              type="number"
              name="age"
              placeholder="Age"
              value={form.age}
              onChange={handleChange}
              required
              min="10"
              max="120"
              style={{ width: "100%", padding: "10px", margin: "10px 0" }}
            />
            <input
              type="tel"
              name="phone"
              placeholder="Phone Number"
              value={form.phone}
              onChange={handleChange}
              required
              pattern="[0-9]{10}"
              style={{ width: "100%", padding: "10px", margin: "10px 0" }}
            />
          </>
        )}

        <input
          type="email"
          name="email"
          placeholder="Email"
          value={form.email}
          onChange={handleChange}
          required
          style={{ width: "100%", padding: "10px", margin: "10px 0" }}
        />
        <input
          type="password"
          name="password"
          placeholder="Password"
          value={form.password}
          onChange={handleChange}
          required
          style={{ width: "100%", padding: "10px", margin: "10px 0" }}
        />

        <button
          type="submit"
          style={{
            width: "100%",
            padding: "10px",
            background: "#483D8B",
            color: "#fff",
            border: "none",
            borderRadius: "5px",
            cursor: "pointer",
          }}
        >
          {isLogin ? "Login" : "Signup"}
        </button>
      </form>

      <p style={{ textAlign: "center", marginTop: "10px" }}>
        {isLogin ? "Don't have an account?" : "Already have an account?"}{" "}
        <span
          onClick={toggleMode}
          style={{ color: "#483D8B", cursor: "pointer", fontWeight: "bold" }}
        >
          {isLogin ? "Signup" : "Login"}
        </span>
      </p>
    </div>
  );
};

export default Auth;
