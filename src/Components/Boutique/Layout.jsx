import React from 'react';
import Boutique from './Boutique'; // Navbar
import Footer from './Footer'; // Footer
import Home from './Home';
import Collection from './Collection';
import About from './About';
import Contact from './Contact';
import ProductDetails from './ProductDetails';
import UserManagement from './UserManagement';
import PlaceOrder from './PlaceOrders';
import OrderTracking from './OrderTracking';
import Cart from './Cart';
import Login from './Login';

const Layout = () => {
  return (
    <>
      <Boutique /> {/* Navbar */}
      <main style={{ minHeight: '80vh', padding: '20px' }}>
        {/* All pages rendered here one after another */}
        <Home />
        <Collection />
        <About />
        <Contact />
        <ProductDetails />
        <UserManagement />
        <PlaceOrder />
        <OrderTracking />
        <Cart />
        <Login />
      </main>
      <Footer /> {/* Footer */}
    </>
  );
};

export default Layout;
