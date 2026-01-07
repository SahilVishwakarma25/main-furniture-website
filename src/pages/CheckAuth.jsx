// src/components/CheckAuth.jsx
import React from "react";
import { Navigate, useLocation } from "react-router-dom";

export default function CheckAuth({  children }) {
  const location = useLocation();
  const isAuthenticated =localStorage.getItem("isAuthenticated")=="true";

  // If not authenticated, redirect to login
  if (!isAuthenticated) {
    return <Navigate to="/auth/login" state={{ from: location }} replace />;
  }

  // If authenticated, allow access
  return children;
}
