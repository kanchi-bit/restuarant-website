import React from "react";
import { Navigate } from "react-router-dom";

const ProtectedRoute = ({ children, requireAdmin = false }) => {

  const userToken = localStorage.getItem("token");
  const adminToken = localStorage.getItem("adminToken");

  // If normal route requires login
  if (!requireAdmin && !userToken) {
    return <Navigate to="/login" replace state={{ from: window.location.pathname }} />;

  }

  // If admin route
  if (requireAdmin && !adminToken) {
    return <Navigate to="/admin/login" replace />;
  }

  return children;
};

export default ProtectedRoute;
