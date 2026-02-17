

/*---FoodApp--*/

// import React from 'react';
// import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
// import FoodApp from './Components/FoodApp/FoodApp';
// import AllFoods from './Components/FoodApp/AllFoods';
// import BreakFast from './Components/FoodApp/BreakFast';
// import Lunch from './Components/FoodApp/Lunch';
// import Dinner from './Components/FoodApp/Dinner';
// import Cart from './Components/FoodApp/Cart';
// import CartContext from './Components/FoodApp/CartContext';

// const AppRoutes = () => {
//   return (
//     <Router>
//       <Routes>
//          <Route path="/" element={<FoodApp />} />
//          <Route path="AllFoods" element={<AllFoods />} />
//          <Route path="BreakFast" element={<BreakFast />} />
//          <Route path="Lunch" element={<Lunch />} />
//          <Route path="Dinner" element={<Dinner />} />
//          <Route path="Cart" element={<Cart />} />
//          <Route path="CartContext" element={<CartContext />} />
//       </Routes>
//     </Router>
//   )
    
  
// };



// export default AppRoutes;




/*---LoginForm---*/

/*import React from 'react';
import LoginForm from './Components/LoginForm/LoginForm'

function App(){
  return(
    <div>
      <LoginForm/>
    </div>
  )
}
 
export default App


/*----Age Calculator----*/

// import React from 'react'
// import AgeCalculator from './Components/Calculator/AgeCalculator'

// function App(){
//   return(
//     <div>
//       <AgeCalculator/>
//     </div>
//   )
// }

// export default App

/*--------FirstPage-------*/
/*import React from 'react'
import FirstPage from './Components/FirstPage/FirstPage'

function App(){
  return(
    <div>
      <FirstPage/>
    </div>
  )
}

export default App */


/*------------Boutique----------*/
import React, { useState } from 'react'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Boutique from './Components/Boutique/Boutique'
import Home from './Components/Boutique/Home'
import Collection from './Components/Boutique/Collection'
import About from './Components/Boutique/About'
import Contact from './Components/Boutique/Contact'
import ProductDetails from './Components/Boutique/ProductDetails'
import UserManagement from './Components/Boutique/UserManagement';
import PlaceOrder from './Components/Boutique/PlaceOrders';
import OrderTracking from './Components/Boutique/OrderTracking';
import Cart from './Components/Boutique/Cart';
import ShopContextProvider from './Components/Boutique/ShopContext';
import Login from './Components/Boutique/Login';
import Checkout from './Components/Boutique/Checkout';
import Profile from './Components/Boutique/Profile';
import Wishlist from './Components/Boutique/Wishlist';
import Footer from './Components/Boutique/Footer';

function App() {
  const [searchTerm, setSearchTerm] = useState('');
  return(
    <div>
      <ShopContextProvider>
      <Router>
         <Boutique />
        <Routes>
          <Route path="Home" element={<Home />} />
          <Route path="Collection" element={<Collection />} />
          <Route path="About" element={<About />} />
          <Route path="Contact" element={<Contact />} />
          <Route path="/product/:id" element={<ProductDetails />} />
          <Route path="/UserManagement" element={<UserManagement />} />
          <Route path="/PlaceOrder" element={<PlaceOrder />} />
          <Route path="/order-tracking" element={<OrderTracking />} />
          <Route path="/cart" element={<Cart />} />
          <Route path='/Login' element={<Login />} />
          <Route path='/Checkout' element={<Checkout />} />
          <Route path='/Profile' element={<Profile />} />
          <Route path='/Wishlist' element={<Wishlist />} />
          <Route path='/Footer' element={<Footer />} />
        </Routes>
      </Router>
      </ShopContextProvider>
      </div>
  )
}

export default App;

