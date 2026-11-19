import React from "react";
import { Navigate } from "react-router-dom";
import { useAuth } from "../features/auth/context/AuthProvider";

const ProtectedRoutes = ({ children }) => {
  const { isAuthenticated, authLoading } = useAuth();

  if (authLoading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-gray-800 text-white" role="status">
        Checking authentication...
      </div>
    );
  }

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  return children;
};

export default ProtectedRoutes
