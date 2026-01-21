import React from 'react';
import {  Routes, Route } from "react-router-dom";
import Home from '../screens/home';
import ProductDetail from '../screens/productDetail';
import SignUp from '../screens/signup';
import Login from '../screens/login';
import Logout from '../screens/logout';
import CartScreen from '../screens/cart';
import CheckOut from '../screens/checkout';



const Approuter = () => {
  return (
    
     <Routes>
     
       <Route path="/" element={<Home />} />
        <Route path="/signup" element={<SignUp />} />
         <Route path="/login" element={<Login />} />
          <Route path="/logout" element={<Logout />} />
           <Route path="/productdetail/:id" element={<ProductDetail />} />
            <Route path="/cart" element={<CartScreen />} />
             <Route path="/checkout" element={<CheckOut />} />

         </Routes>
    
  )
}



export default Approuter;