import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import Products from "./pages/Products";
import About from "./pages/About";
import Contact from "./pages/Contact";
import Gallery from "./pages/Gallery";
import Layout from "./components/Layout";
import { Navigate } from "react-router-dom";
import AddProductSheet from "./pages/AddProductSheet";
import AdminDashboard from "./pages/AdminDashboadr";
import AdminLogin from "./pages/AdminLogin";
import CheckAuth from "./pages/CheckAuth";
import { Toaster } from "react-hot-toast";
import ProductDetails from "./pages/ProductDetails";

function App() {
  return (
    <div>
      
      <Routes>
        <Route path="/" element={<Layout/>}>
          <Route path="/" element={<Home/>} />

          <Route path="/product/:id" element={<ProductDetails/>} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/gallery" element={<Gallery />} />
          <Route path="*" element={<Navigate to="/home" replace />} />
        </Route>
        <Route path="/admin/login" element={<AdminLogin/>} />
        <Route
          path="/admin/dashboard"
          element={
            <CheckAuth>
              <AdminDashboard />
            </CheckAuth>
          }
        />
      </Routes>
    </div>
  );
}

export default App;
