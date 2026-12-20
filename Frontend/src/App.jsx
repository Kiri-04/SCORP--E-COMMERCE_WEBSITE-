import React from "react";

import Navbar from "./components/Navbar";
import SearchBar from "./components/SearchBar";

import Home from "./Pages/Home";
import Collection from "./Pages/Collection";
import About from "./Pages/About";
import Contact from "./Pages/Contact";
import Product from "./Pages/Product";
import Cart from "./Pages/Cart";
import Login from "./Pages/Login";
import Order from "./Pages/Order";
import Placeorder from "./Pages/Placeorder";

import { Routes, Route } from "react-router-dom";
import { ToastContainer } from "react-toastify";
import Verify from "./Pages/Verify";

const App = () => {
  return (
    <div>
       <ToastContainer /> 

      <Navbar />

      <SearchBar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/collection" element={<Collection />} />
        <Route path="/About" element={<About />} />
        <Route path="/Contact" element={<Contact />} />

        <Route path="/product/:productId" element={<Product />} />

        <Route path="/cart" element={<Cart />} />
        <Route path="/login" element={<Login />} />
        <Route path="/place-order" element={<Placeorder />} />
        <Route path="/orders" element={<Order />} />
        <Route path="/verify-stripe" element={<Verify />} />
      </Routes>
    </div>
  );
};

export default App;
