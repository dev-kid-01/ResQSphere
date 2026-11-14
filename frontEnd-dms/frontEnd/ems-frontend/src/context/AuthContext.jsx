import React, { createContext, useContext, useState, useEffect } from "react";
import { loginUser, registerUser, getCurrentUser, logoutUser } from "../services/AuthService";

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(() => {
    const saved = localStorage.getItem("resqsphere_user");
    try {
      return saved ? JSON.parse(saved) : null;
    } catch {
      return null;
    }
  });
  const [token, setToken] = useState(() => localStorage.getItem("resqsphere_token") || null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const verifyToken = async () => {
      const storedToken = localStorage.getItem("resqsphere_token");
      if (storedToken) {
        try {
          const profile = await getCurrentUser(storedToken);
          setUser(profile);
          localStorage.setItem("resqsphere_user", JSON.stringify(profile));
        } catch (err) {
          console.warn("Session check failed or expired:", err);
          // Only clear if 401
          if (err.response?.status === 401) {
            logout();
          }
        }
      }
      setLoading(false);
    };

    verifyToken();
  }, []);

  const login = async (email, password) => {
    const data = await loginUser(email, password);
    setToken(data.token);
    setUser(data.user);
    localStorage.setItem("resqsphere_token", data.token);
    localStorage.setItem("resqsphere_user", JSON.stringify(data.user));
    return data;
  };

  const register = async (userData) => {
    const data = await registerUser(userData);
    setToken(data.token);
    setUser(data.user);
    localStorage.setItem("resqsphere_token", data.token);
    localStorage.setItem("resqsphere_user", JSON.stringify(data.user));
    return data;
  };

  const logout = async () => {
    if (token) {
      await logoutUser(token);
    }
    setToken(null);
    setUser(null);
    localStorage.removeItem("resqsphere_token");
    localStorage.removeItem("resqsphere_user");
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        token,
        isAuthenticated: !!token && !!user,
        loading,
        login,
        register,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
};
