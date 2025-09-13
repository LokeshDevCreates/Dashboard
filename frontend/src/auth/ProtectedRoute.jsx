// src/auth/ProtectedRoute.jsx
import React, { useContext } from "react";
import { Navigate } from "react-router-dom";
import { useAuth } from "./useAuth";
import AuthMessageContext from "./AuthMessageContext";

const ProtectedRoute = ({ children }) => {
  const { user, loading } = useAuth();
  const { setMessage } = useContext(AuthMessageContext);

  if (loading) {
    return (
      <div className="flex flex-col justify-center items-center h-screen text-center">
        <div className="animate-spin rounded-full h-16 w-16 border-t-4 border-indigo-600 mb-4"></div>
        <h2 className="text-2xl font-bold text-indigo-600">ExcelDash</h2>
        <p className="text-gray-600 dark:text-gray-300">Loading your workspace…</p>
      </div>
    );
  }

  if (!user) {
    setMessage("Please login first to access the Dashboard");
    return <Navigate to="/" replace />;
  }

  return children;
};

export default ProtectedRoute;
