import React from "react";
import { Navigate } from "react-router-dom";

const ProtectedRoute = ({ element: Component, allowedRole }) => {
  const token = localStorage.getItem("token");
  const userRole = localStorage.getItem("user_role");

  if (!token) {

    return <Navigate to="/" replace />;
  }

  if (allowedRole && userRole !== allowedRole) {
    
    return <Navigate to="/" replace />;
  }


  return <Component />;
};

export default ProtectedRoute;
