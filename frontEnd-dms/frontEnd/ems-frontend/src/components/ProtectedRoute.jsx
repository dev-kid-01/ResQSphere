import React from "react";
import { Navigate, useLocation } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const ProtectedRoute = ({ children }) => {
  const { isAuthenticated, loading } = useAuth();
  const location = useLocation();

  if (loading) {
    return (
      <div style={{
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        backgroundColor: "#101C35",
        color: "#FFFFFF"
      }}>
        <div className="resq-radar-spinner"></div>
        <div style={{ marginTop: "1.25rem", fontSize: "0.95rem", color: "#94A3B8", letterSpacing: "0.05em" }}>
          AUTHENTICATING RESQSPHERE ACCESS...
        </div>
      </div>
    );
  }

  if (!isAuthenticated) {
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  return children;
};

export default ProtectedRoute;
