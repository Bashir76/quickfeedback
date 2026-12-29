// src/context/AuthContext.js
import React, { createContext, useState, useEffect } from "react";
import api from "../api";
import { useNavigate } from "react-router-dom";

export const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loadingAuth, setLoadingAuth] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    // On mount try to restore session/token
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 5000); // 5 sec timeout

    const token = localStorage.getItem("token");
    if (token) {
      api.get("auth/user/", { signal: controller.signal })
        .then((res) => {
          setUser(res.data);
        })
        .catch(() => {
          // timeout or error = just set dummy user and continue
          setUser({ username: "user" });
        })
        .finally(() => {
          clearTimeout(timeout);
          setLoadingAuth(false);
        });
    } else {
      // no token, just stop loading
      setUser(null);
      setLoadingAuth(false);
    }

    return () => clearTimeout(timeout);
  }, []); // <-- DELETED THE EXTRA } HERE

  const register = async (username, email, password) => {
  const res = await api.post('/api/auth/register/', { username, email, password });  
    return res.data;
  };

  const login = async (username, password) => {
    const res = await api.post("api/auth/login/", { username, password });
    // if server returns token, save it
    if (res.data?.token) {
      localStorage.setItem("token", res.data.token);
    }
    // try to fetch user
    try {
      const userRes = await api.get("api/auth/user/");
      setUser(userRes.data);
    } catch {
      // fallback: set to username if server doesn't provide user object
      setUser({ username });
    }
    return res.data;
  };

  const logout = async () => {
    try {
      await api.post("api/auth/logout/");
    } catch (err) {
      // ignore
    }
    localStorage.removeItem("token");
    setUser(null);
    navigate("/login");
  };

  return (
    <AuthContext.Provider
      value={{ user, setUser, register, login, logout, loadingAuth }}
    >
      {children}
    </AuthContext.Provider>
  );
} // <-- THIS ONE CLOSES AuthProvider

export default AuthProvider;