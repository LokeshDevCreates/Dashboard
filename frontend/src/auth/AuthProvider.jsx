import React, { useCallback, useEffect, useState } from "react";
import api from "../api";
import AuthContext from "./AuthContext";
import AuthMessageContext from "./AuthMessageContext";

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState(null); // NEW

  const fetchUser = useCallback(async () => {
    try {
      const res = await api.get("/me/");
      setUser(res.data);
    } catch {
      setUser(null);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    const access = localStorage.getItem("access");
    if (access) {
      fetchUser();
    } else {
      setLoading(false);
    }
  }, [fetchUser]);

  const login = useCallback((data) => {
    if (!data) return;
    localStorage.setItem("access", data.access);
    localStorage.setItem("refresh", data.refresh);
    setUser(data.user || null);
    setLoading(false);
    setMessage(null); // clear messages after login
  }, []);

  const logout = useCallback(() => {
    localStorage.removeItem("access");
    localStorage.removeItem("refresh");
    setUser(null);
    setLoading(false);
  }, []);

  return (
    <AuthContext.Provider value={{ user, login, logout, fetchUser, loading }}>
      <AuthMessageContext.Provider value={{ message, setMessage }}>
        {children}
      </AuthMessageContext.Provider>
    </AuthContext.Provider>
  );
};
