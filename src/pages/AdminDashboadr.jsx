import React, { useState } from "react";
import AddProductSheet from "./AddProductSheet";
import { useNavigate } from "react-router-dom";
import toast,{Toaster} from "react-hot-toast";

export default function AdminDashboard() {

  const [products, setProducts] = useState([]);

  const handleProductAdded = (product) => {
    setProducts([...products, product]);
      toast.success("Product Added!");
  };
   const navigate = useNavigate();

  const handleLogout = () => {
      // 1️⃣ Remove login session
  localStorage.removeItem("isAuthenticated");

  // 2️⃣ Show toast
  toast.success("👋 Logged out successfully", {
    position: "top-center",
    duration: 2000,
  });

  // 3️⃣ Redirect after short delay
  setTimeout(() => {
    navigate("/admin/login");
  }, 1500);
   
  }
  

  return (
    <div className="p-6 dshaboard ">


      <h1 className="text-2xl font-bold mb-4">Admin Dashboard  <button className="btn btn-danger mt-3 logoutButton" onClick={handleLogout}>
        Logout
      </button> </h1>
      
      <AddProductSheet onProductAdded={handleProductAdded} />
      

      <div className="grid grid-cols-3 gap-4 mt-6">
        {products.map((p, index) => (
          <div key={index} className="border rounded-lg shadow p-4">
            <img src={p.image} alt={p.name} className="w-full h-40 object-cover rounded" />
            <h3 className="font-semibold mt-2">{p.name}</h3>
            <p>₹{p.price}</p>
            <p className="text-sm text-gray-600">{p.description}</p>
          </div>
        ))}

      </div>
      <Toaster/>
    </div>
  );
}
