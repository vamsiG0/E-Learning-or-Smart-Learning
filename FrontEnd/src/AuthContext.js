// src/AuthContext.js
import React, { createContext, useContext, useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { apiGetCurrentUser } from "./api";

const AuthContext = createContext();

const normalizeRole = (r) =>
  r ? r.toString().trim().replace("ROLE_", "").toUpperCase() : null;

export const AuthProvider = ({ children }) => {
  const navigate = useNavigate();

  // IMPORTANT: use sessionStorage instead of localStorage
  const [token, setToken] = useState(sessionStorage.getItem("token") || null);
  const [role, setRole] = useState(sessionStorage.getItem("role") || null);
  const [user, setUser] = useState(null);

  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const init = async () => {
      if (!token) {
        setLoading(false);
        return;
      }

      try {
        const me = await apiGetCurrentUser(token);
        setUser(me);

        const finalRole = normalizeRole(me.role);
        setRole(finalRole);
        sessionStorage.setItem("role", finalRole);
      } catch (err) {
        console.error("Invalid session", err);
        handleLogout();
      } finally {
        setLoading(false);
      }
    };

    init();
  }, [token]);

  const handleLoginSuccess = async (tokenValue, roleFromApi) => {
    const finalRole = normalizeRole(roleFromApi);

    sessionStorage.setItem("token", tokenValue);
    sessionStorage.setItem("role", finalRole);

    setToken(tokenValue);
    setRole(finalRole);

    const me = await apiGetCurrentUser(tokenValue);
    setUser(me);

    navigate(finalRole === "ADMIN" ? "/admin/dashboard" : "/user/dashboard");
  };

  const handleLogout = () => {
    sessionStorage.removeItem("token");
    sessionStorage.removeItem("role");

    setToken(null);
    setRole(null);
    setUser(null);

    navigate("/login", { replace: true });
  };

  return (
    <AuthContext.Provider
      value={{
        token,
        role,
        user,
        isAuthenticated: !!token,
        loading,
        handleLoginSuccess,
        handleLogout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
