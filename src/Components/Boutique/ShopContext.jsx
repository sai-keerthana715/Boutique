import React, { createContext, useState, useEffect } from "react";

export const ShopContext = createContext();

export const ShopProvider = ({ children }) => {
  const [cartItems, setCartItems] = useState([]);
  const [orders, setOrders] = useState([]);
  const [wishlist, setWishlist] = useState([]);
  const [user, setUser] = useState(null);

  // ---------------- CART ----------------
  const addToCart = (product) => {
    const exists = cartItems.find((item) => item.id === product.id);
    if (exists) {
      setCartItems(
        cartItems.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        )
      );
    } else {
      setCartItems([...cartItems, { ...product, quantity: 1 }]);
    }
  };

  const removeFromCart = (id) =>
    setCartItems(cartItems.filter((item) => item.id !== id));

  const clearCart = () => setCartItems([]);

  const updateQuantity = (id, quantity) => {
    setCartItems(
      cartItems.map((item) =>
        item.id === id ? { ...item, quantity } : item
      )
    );
  };

  const getCartCount = () =>
    cartItems.reduce((total, item) => total + item.quantity, 0);

  const getCartTotal = () =>
    cartItems.reduce((total, item) => total + item.price * item.quantity, 0);

  // ---------------- WISHLIST ----------------
  const addToWishlist = (product) => {
    if (!wishlist.find((item) => item.id === product.id)) {
      setWishlist([...wishlist, product]);
    }
  };

  const removeFromWishlist = (id) =>
    setWishlist(wishlist.filter((item) => item.id !== id));

  const toggleWishlist = (product) => {
    if (wishlist.find((item) => item.id === product.id)) {
      removeFromWishlist(product.id);
    } else {
      addToWishlist(product);
    }
  };

  const isInWishlist = (id) => wishlist.some((item) => item.id === id);

  // ---------------- ORDERS ----------------
  const addToOrders = (order) => {
    const orderWithDate = { ...order, date: new Date().toLocaleString() };
    const updatedOrders = [...orders, orderWithDate];
    setOrders(updatedOrders);
    localStorage.setItem("orders", JSON.stringify(updatedOrders));
    clearCart();
  };

  // Load orders from localStorage on refresh
  useEffect(() => {
    const savedOrders = localStorage.getItem("orders");
    if (savedOrders) {
      setOrders(JSON.parse(savedOrders));
    }
  }, []);

  // ---------------- USER ----------------
  const loginUser = (userData) => setUser(userData);
  const logoutUser = () => setUser(null);

  // ---------------- PROVIDER ----------------
  return (
    <ShopContext.Provider
      value={{
        cartItems,
        orders,
        wishlist,
        user,
        addToCart,
        removeFromCart,
        clearCart,
        updateQuantity,
        addToOrders,
        getCartCount,
        getCartTotal,
        addToWishlist,
        removeFromWishlist,
        toggleWishlist,
        isInWishlist,
        loginUser,
        logoutUser,
      }}
    >
      {children}
    </ShopContext.Provider>
  );
};

export default ShopProvider;
