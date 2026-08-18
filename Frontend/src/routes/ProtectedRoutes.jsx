import React, { useState } from 'react'


import { Navigate } from "react-router-dom";
import { useAuth } from "../features/auth/context/AuthProvider";

const ProtectedRoutes = ({ children }) => {
  const { isAuthenticated, token ,authLoading } = useAuth();

  console.log("Protected Route:", {
    isAuthenticated,
    token,
  });


  if (authLoading) {
    return <div>Checking authentication...</div>;
  }

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  return children;
};

export default ProtectedRoutes
