import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import toast, { Toaster } from "react-hot-toast";
import "bootstrap/dist/css/bootstrap.min.css";


export default function AdminLogin() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();

    const adminEmail = "admin@example.com";
    const adminPassword = "123456";

    if (email === adminEmail && password === adminPassword) {
      toast.success("✅ Login Successful!", {
        position: "top-center",
        duration: 2000,
      });
       localStorage.setItem("isAuthenticated", "true");

      setTimeout(() => {
        navigate("/admin/dashboard");
      }, 2000);
    } else {
      setError("Invalid email or password");
      toast.error("❌ Invalid email or password", {
        position: "top-center",
        duration: 3000,
      });
    }
  };

  return (
    <div className="login-container d-flex justify-content-center align-items-center vh-100">
      <div className="card p-4 shadow-lg" style={{ width: "380px", borderRadius: "15px" }}>
        <h3 className="text-center mb-4">Admin Login</h3>

        <form onSubmit={handleLogin}>
          <div className="mb-3">
            <label className="form-label">Email address</label>
            <input
              type="email"
              className="form-control"
              placeholder="Enter email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          <div className="mb-3">
            <label className="form-label">Password</label>
            <input
              type="password"
              className="form-control"
              placeholder="Enter password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>

          {error && <p className="text-danger text-center">{error}</p>}

          <div className="d-grid">
            <button type="submit" className="btn btn-primary">
              Login
            </button>
          </div>
        </form>
      </div>

      {/* Toast Container */}
      <Toaster />
    </div>
  );
}
